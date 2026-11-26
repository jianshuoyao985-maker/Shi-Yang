"""Tiny Chrome DevTools Protocol client used only for local QA.

No runtime dependency is imported by the static site itself. This helper
exists so the author can drive a real browser, inspect layout and save
screenshots without installing Selenium/Playwright.
"""

import base64
import json
import os
import socket
import struct
import time
import urllib.request

CDP_HTTP = "http://127.0.0.1:9222"


class CDP:
    def __init__(self, url=None):
        targets = json.load(urllib.request.urlopen(CDP_HTTP + "/json"))
        page = None
        for target in targets:
            if target.get("type") == "page" and target.get("url", "").startswith("about:"):
                page = target
                break
        if page is None:
            for target in targets:
                if target.get("type") == "page":
                    page = target
                    break
        if page is None:
            raise RuntimeError("No page target")
        if url:
            page = next(t for t in targets if t.get("url", "").startswith(url))
        self.ws = socket.create_connection(("127.0.0.1", 9222), timeout=15)
        path = page["webSocketDebuggerUrl"].split("9222", 1)[1]
        key = base64.b64encode(os.urandom(16)).decode()
        request = (
            "GET " + path + " HTTP/1.1\r\n"
            "Host: 127.0.0.1:9222\r\n"
            "Upgrade: websocket\r\n"
            "Connection: Upgrade\r\n"
            "Sec-WebSocket-Key: " + key + "\r\n"
            "Sec-WebSocket-Version: 13\r\n\r\n"
        )
        self.ws.sendall(request.encode())
        self.buf = b""
        header = self._until(b"\r\n\r\n")
        if b"101" not in header.split(b"\r\n")[0]:
            raise RuntimeError("WebSocket upgrade failed: " + header.decode("latin1"))
        self.next_id = 1
        self.events = []
        self.console = []
        self.exceptions = []
        self.send("Page.enable")
        self.send("Runtime.enable")
        self.send("Log.enable")
        # QA must always see the current CSS/JS, never a cached earlier build.
        self.send("Network.enable")
        self.send("Network.clearBrowserCache")
        self.send("Network.setCacheDisabled", {"cacheDisabled": True})

    def _until(self, marker):
        while marker not in self.buf:
            chunk = self.ws.recv(65536)
            if not chunk:
                raise RuntimeError("Socket closed")
            self.buf += chunk
        head, self.buf = self.buf.split(marker, 1)
        return head

    def _recv_exact(self, count):
        while len(self.buf) < count:
            chunk = self.ws.recv(65536)
            if not chunk:
                raise RuntimeError("Socket closed")
            self.buf += chunk
        out, self.buf = self.buf[:count], self.buf[count:]
        return out

    def _frame(self):
        first, second = self._recv_exact(2)
        opcode = first & 0x0F
        length = second & 0x7F
        if length == 126:
            length = struct.unpack("!H", self._recv_exact(2))[0]
        elif length == 127:
            length = struct.unpack("!Q", self._recv_exact(8))[0]
        masked = bool(second & 0x80)
        mask = self._recv_exact(4) if masked else None
        payload = self._recv_exact(length)
        if masked:
            payload = bytes(b ^ mask[i % 4] for i, b in enumerate(payload))
        return opcode, payload

    def _send_text(self, text):
        payload = text.encode("utf-8")
        mask = os.urandom(4)
        length = len(payload)
        header = bytearray([0x81])
        if length < 126:
            header.append(0x80 | length)
        elif length < 65536:
            header.append(0x80 | 126)
            header += struct.pack("!H", length)
        else:
            header.append(0x80 | 127)
            header += struct.pack("!Q", length)
        header += mask
        masked = bytes(b ^ mask[i % 4] for i, b in enumerate(payload))
        self.ws.sendall(bytes(header) + masked)

    def _drain(self, timeout=0.05):
        self.ws.settimeout(timeout)
        try:
            while True:
                opcode, payload = self._frame()
                if opcode == 1:
                    self._handle(payload.decode("utf-8", "replace"))
                elif opcode == 8:
                    raise RuntimeError("WebSocket closed")
        except (socket.timeout, TimeoutError):
            pass
        finally:
            self.ws.settimeout(15)

    def _handle(self, text):
        try:
            message = json.loads(text)
        except ValueError:
            return
        if message.get("method"):
            self.events.append(message)
            method = message["method"]
            if method == "Runtime.consoleAPICalled":
                args = message.get("params", {}).get("args", [])
                text = " ".join(str(a.get("value", a.get("description", ""))) for a in args)
                self.console.append((message["params"].get("type"), text))
            elif method == "Runtime.exceptionThrown":
                self.exceptions.append(
                    message["params"].get("exceptionDetails", {}).get("text", "exception")
                )
            elif method == "Log.entryAdded":
                entry = message["params"].get("entry", {})
                if entry.get("level") in ("error", "warning"):
                    self.console.append((entry.get("level"), entry.get("text", "")))

    def send(self, method, params=None):
        ident = self.next_id
        self.next_id += 1
        self._send_text(json.dumps({"id": ident, "method": method, "params": params or {}}))
        while True:
            opcode, payload = self._frame()
            if opcode == 1:
                message = json.loads(payload.decode("utf-8", "replace"))
                if message.get("id") == ident:
                    if "error" in message:
                        raise RuntimeError(method + ": " + json.dumps(message["error"]))
                    return message.get("result", {})
                self._handle(payload.decode("utf-8", "replace"))
            elif opcode == 8:
                raise RuntimeError("WebSocket closed")

    def eval(self, expression):
        result = self.send(
            "Runtime.evaluate",
            {
                "expression": expression,
                "returnByValue": True,
                "awaitPromise": True,
                "userGesture": True,
            },
        )
        if result.get("exceptionDetails"):
            details = result["exceptionDetails"]
            raise RuntimeError(details.get("text") + ": " + str(details.get("exception")))
        return result.get("result", {}).get("value")

    def viewport(self, width, height, mobile=False):
        self.send(
            "Emulation.setDeviceMetricsOverride",
            {
                "width": width,
                "height": height,
                "deviceScaleFactor": 1,
                "mobile": mobile,
                "screenWidth": width,
                "screenHeight": height,
            },
        )

    def go(self, url):
        self.send("Page.navigate", {"url": url})
        deadline = time.time() + 12
        while time.time() < deadline:
            self._drain(0.08)
            try:
                if self.eval("document.readyState") == "complete":
                    break
            except Exception:
                pass
            time.sleep(0.08)
        time.sleep(0.35)
        self._drain(0.05)

    def shot(self, path, full_page=False):
        if full_page:
            metrics = self.send("Page.getLayoutMetrics")
            size = metrics.get("cssContentSize", metrics.get("contentSize", {}))
            width = max(320, min(1400, int(size.get("width", 1280))))
            height = max(320, min(9000, int(size.get("height", 1000))))
            self.viewport(width, height, mobile=False)
            time.sleep(0.15)
        result = self.send(
            "Page.captureScreenshot",
            {"format": "png", "fromSurface": True, "captureBeyondViewport": True},
        )
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "wb") as handle:
            handle.write(base64.b64decode(result["data"]))
        if full_page:
            self.viewport(1280, 1000, mobile=False)
