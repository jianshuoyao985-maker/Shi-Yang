/* =========================================================
   食养知味 · Original SVG artwork
   Every illustration, icon, badge and map decoration here is
   drawn from scratch for this project. No external images.
   ========================================================= */

window.Art = (function () {
  "use strict";

  let uid = 0;
  const next = () => `art${++uid}`;

  function svg(viewBox, inner, extraClass) {
    return (
      `<svg class="art-svg ${extraClass || ""}" viewBox="${viewBox}" ` +
      `xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet">` +
      inner +
      `</svg>`
    );
  }

  const leaf = (x, y, r, fill, opacity) =>
    `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.48}" fill="${fill}" opacity="${opacity || 1}" transform="rotate(-32 ${x} ${y})"/>`;

  const berries = (cx, cy, colors) => {
    const pts = [
      [-18, 4, 6.4],
      [-7, -8, 6],
      [7, 2, 6.8],
      [16, -10, 5.6],
      [1, 14, 5.4],
      [18, 12, 5]
    ];
    return pts
      .map((p, i) => {
        const x = cx + p[0];
        const y = cy + p[1];
        return (
          `<circle cx="${x}" cy="${y}" r="${p[2]}" fill="${colors[i % colors.length]}"/>` +
          `<circle cx="${x - p[2] * 0.28}" cy="${y - p[2] * 0.3}" r="${p[2] * 0.24}" fill="#fff" opacity=".5"/>`
        );
      })
      .join("");
  };

  function sparkle(x, y, size, color) {
    return `<path d="M${x} ${y - size} Q${x + size * 0.16} ${y - size * 0.16} ${x + size} ${y} Q${x + size * 0.16} ${y + size * 0.16} ${x} ${y + size} Q${x - size * 0.16} ${y + size * 0.16} ${x - size} ${y} Q${x - size * 0.16} ${y - size * 0.16} ${x} ${y - size}Z" fill="${color}"/>`;
  }

  /* ---------------------------------------------------------
     Hero illustration — moon gate, seasonal branch, table bowl
     --------------------------------------------------------- */
  function hero() {
    const paper = next();
    const sun = next();
    const jade = next();
    const ink = next();
    const grain = next();
    return svg(
      "0 0 560 640",
      `<defs>
        <linearGradient id="${paper}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fbf8ef"/>
          <stop offset="1" stop-color="#ede3d0"/>
        </linearGradient>
        <radialGradient id="${sun}" cx=".5" cy=".45" r=".55">
          <stop offset="0" stop-color="#e8cd91" stop-opacity=".95"/>
          <stop offset="1" stop-color="#c4a66a" stop-opacity=".18"/>
        </radialGradient>
        <linearGradient id="${jade}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#6f9488"/>
          <stop offset="1" stop-color="#3f645a"/>
        </linearGradient>
        <radialGradient id="${ink}" cx=".3" cy=".2" r=".9">
          <stop offset="0" stop-color="#fff" stop-opacity=".4"/>
          <stop offset="1" stop-color="#263c35" stop-opacity="0"/>
        </radialGradient>
        <filter id="${grain}">
          <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" stitchTiles="stitch"/>
          <feColorMatrix type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".055"/></feComponentTransfer>
        </filter>
      </defs>
      <rect width="560" height="640" rx="30" fill="url(#${paper})"/>
      <rect width="560" height="640" rx="30" fill="url(#${grain})"/>
      <circle cx="280" cy="303" r="250" fill="#fffaf0" opacity=".52"/>
      <circle cx="280" cy="303" r="238" fill="none" stroke="#c4a66a" stroke-opacity=".36" stroke-width="1.2"/>
      <circle cx="280" cy="303" r="224" fill="none" stroke="#c4a66a" stroke-opacity=".18" stroke-dasharray="2 9"/>

      <g clip-path="none">
        <path d="M92 536V278a188 188 0 0 1 376 0v258Z" fill="#f8f2e3" stroke="#d6c3a0" stroke-width="1.2"/>
        <path d="M116 536V283a164 164 0 0 1 328 0v253Z" fill="none" stroke="#cbb58c" stroke-opacity=".55"/>
        <circle cx="280" cy="238" r="86" fill="url(#${sun})"/>
        <circle cx="280" cy="238" r="48" fill="#e2c07c" opacity=".55"/>
        <path d="M124 440c50-58 81-62 115-27 19 20 33 22 55 1 31-30 67-33 98 3 17 19 31 20 52 7v112H124Z" fill="#9eb2a1" opacity=".52"/>
        <path d="M116 473c59-41 97-40 143-7 24 17 44 16 73-5 39-29 74-28 112 4v71H116Z" fill="#6f8b7d" opacity=".55"/>
        <path d="M116 501c64-26 120-24 167 1 35 18 70 14 111-9 19-10 39-9 50-2v45H116Z" fill="#476b60" opacity=".55"/>
        <path d="M165 374c13-15 29-15 42 0M354 354c12-13 26-13 38 0" stroke="#536d61" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        <path d="M180 318c8-7 17-7 25 0M325 306c7-6 15-6 22 0" stroke="#6d8377" stroke-width="1.6" fill="none" stroke-linecap="round"/>
        <path d="M198 392c20-28 39-26 60-2 9 10 17 12 31 2M292 373c22-20 41-16 58 9" stroke="#f8f2e3" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".8"/>

        <g transform="translate(408 170)">
          <path d="M4 96C-7 57 4 18 31-16C40-1 45 24 36 55C30 78 21 94 4 96Z" fill="#6e7f58"/>
          <path d="M33-6C48-18 64-20 78-9C64 8 51 14 35 9Z" fill="#7e9065"/>
          <path d="M29 33C47 26 63 31 71 46C53 53 39 51 27 43Z" fill="#94a178"/>
          ${leaf(68, 5, 12, "#8da075")}
          ${leaf(58, 68, 10, "#7a8d64")}
          ${berries(38, 82, ["#b94b40", "#c9584b", "#a94137"])}
          <path d="M31 20C34 34 30 50 23 65" stroke="#526348" stroke-width="1.7" fill="none"/>
        </g>

        <g transform="translate(116 210) rotate(12)">
          <path d="M0 0C27 2 47 19 58 44" stroke="#6a7460" stroke-width="2.6" fill="none"/>
          <path d="M17 8c-13-14-29-17-40-8 8 15 22 21 38 15Z" fill="#8c9b76"/>
          <path d="M38 23c-4-18 3-31 17-38 7 16 2 30-11 41Z" fill="#7d8f6b"/>
          <path d="M51 36c16-7 29-3 38 9-13 10-27 9-39-1Z" fill="#95a37d"/>
          ${sparkle(-33, 21, 5, "#c4a66a")}
        </g>

        <ellipse cx="280" cy="520" rx="186" ry="18" fill="#a88554" opacity=".14"/>
        <path d="M76 530c68-16 340-16 408 0-58 34-350 34-408 0Z" fill="#d7c3a2"/>
        <path d="M76 530c68-9 340-9 408 0" stroke="#f7efdf" stroke-width="2" fill="none"/>
      </g>

      <g>
        <path d="M178 468c4-12 11-20 22-23M382 468c-4-12-11-20-22-23" stroke="#b9a37c" stroke-width="1.4" fill="none" stroke-linecap="round"/>
        <ellipse cx="280" cy="503" rx="92" ry="18" fill="#36544b" opacity=".2"/>
        <path d="M197 449c8 37 22 55 83 55s75-18 83-55c-45-9-121-9-166 0Z" fill="url(#${jade})"/>
        <ellipse cx="280" cy="449" rx="83" ry="16" fill="#e8e1cc"/>
        <ellipse cx="280" cy="448" rx="70" ry="11" fill="#c9d8c4"/>
        <path d="M213 462c43 8 91 8 134 0" stroke="#f4eddd" stroke-width="2" fill="none" opacity=".55"/>
        <path d="M228 478c13 7 27 10 42 10M290 488c13 0 24-3 35-9" stroke="#c9d7c9" stroke-width="1.5" fill="none" opacity=".45" stroke-linecap="round"/>
        <path d="M243 436c-12-19 11-23 0-43M280 433c-12-21 12-26 0-50M316 436c-11-18 10-24 0-42" stroke="#f6efe0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
        <path d="M207 420c3 10 9 17 18 20M351 420c-2 9-8 15-17 19" stroke="#b9a37c" stroke-width="1.3" fill="none"/>
      </g>

      <g transform="translate(112 513)">
        <ellipse cx="48" cy="27" rx="50" ry="12" fill="#efe4d0"/>
        <path d="M0 20c10 14 87 14 97 0-19 21-78 21-97 0Z" fill="#d8c7ab" opacity=".8"/>
        ${berries(36, 16, ["#b94b40", "#aa4138"])}
        <ellipse cx="68" cy="16" rx="10" ry="7" fill="#9c3f36"/>
        <ellipse cx="68" cy="14" rx="6" ry="3" fill="#c7695c" opacity=".6"/>
      </g>

      <g transform="translate(365 508)">
        <ellipse cx="46" cy="25" rx="48" ry="12" fill="#efe4d0"/>
        <path d="M19 15c7-8 21-10 31-3 8 6 17 6 24 0 1 12-9 18-27 18S16 27 19 15Z" fill="#d8c58d"/>
        <path d="M30 13c8 5 20 5 29 0" stroke="#b49a62" stroke-width="1.3" fill="none"/>
        <circle cx="37" cy="9" r="2" fill="#b49a62"/>
        <circle cx="49" cy="7" r="1.7" fill="#b49a62"/>
      </g>

      <g transform="translate(398 560)">
        <rect width="66" height="52" rx="7" fill="#b94b40"/>
        <rect x="4" y="4" width="58" height="44" rx="4" fill="none" stroke="#f3e3cf" stroke-opacity=".45"/>
        <text x="33" y="25" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#fbf4e6">食养</text>
        <text x="33" y="39" text-anchor="middle" font-family="Arial, sans-serif" font-size="5.4" letter-spacing="1.2" fill="#f3e3cf">TASTE</text>
      </g>

      <g opacity=".55" stroke="#7c8d72" fill="none" stroke-linecap="round">
        <path d="M101 174c15-14 30-14 44 0" stroke-width="1.6"/>
        <path d="M421 245c10-10 20-10 30 0" stroke-width="1.3"/>
        <path d="M76 330c8-8 17-8 25 0" stroke-width="1.2"/>
      </g>
      ${sparkle(473, 204, 6, "#c4a66a")}
      ${sparkle(89, 366, 4, "#c4a66a")}
    </svg>`
    );
  }

  /* ---------------------------------------------------------
     Ingredient illustrations
     --------------------------------------------------------- */
  function ingredient(item) {
    const bg = next();
    const glow = next();
    const palette = item.palette || ["#efe6d4", "#52796f", "#b94b40"];
    const id = item.id;
    let scene = "";

    if (id === "goji") {
      scene = `
        <g transform="translate(195 94)">
          <path d="M22 118C5 80 11 38 44 4" stroke="#65744f" stroke-width="3" fill="none" stroke-linecap="round"/>
          <path d="M44 4c3 25-3 44-20 61" stroke="#65744f" stroke-width="1.6" fill="none"/>
          ${leaf(9, 61, 18, "#788b60")}
          ${leaf(45, 75, 20, "#8a9b70")}
          ${leaf(30, 33, 16, "#95a57a")}
          ${leaf(67, 42, 15, "#73885c")}
          ${berries(30, 54, ["#b94b40", "#c95b4d", "#a94138"])}
          ${berries(64, 96, ["#b94b40", "#cf6656", "#a53f35"])}
          <circle cx="44" cy="4" r="4" fill="#b94b40"/>
        </g>
        <g transform="translate(96 188)">
          <ellipse cx="72" cy="46" rx="70" ry="22" fill="#d7c3a1" opacity=".5"/>
          <path d="M12 28c13 37 107 37 120 0-9 39-111 39-120 0Z" fill="#e6d9c2"/>
          <path d="M22 29c20 8 80 8 100 0" stroke="#f7efe0" stroke-width="2" fill="none"/>
          ${berries(56, 22, ["#b94b40", "#ca5a4b", "#a73e34"])}
          ${berries(91, 26, ["#bb4c40", "#d06a59"])}
          ${leaf(38, 32, 12, "#65744f")}
        </g>`;
    } else if (id === "jujube") {
      scene = `
        <path d="M80 126c60-48 132-54 211-14" stroke="#6c6647" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        ${leaf(132, 104, 19, "#728a5a")}
        ${leaf(204, 103, 17, "#7f9564")}
        ${leaf(273, 119, 21, "#6d8455")}
        <g transform="translate(135 142) rotate(-12)">
          <ellipse cx="0" cy="0" rx="24" ry="38" fill="#a73f36"/>
          <ellipse cx="-7" cy="-9" rx="7" ry="13" fill="#c3665a" opacity=".7"/>
          <path d="M0-38c1-12 8-19 19-21" stroke="#5f7049" stroke-width="2.2" fill="none"/>
          ${leaf(18, -56, 13, "#6e8454")}
        </g>
        <g transform="translate(224 168) rotate(15)">
          <ellipse cx="0" cy="0" rx="25" ry="40" fill="#b94b40"/>
          <ellipse cx="-7" cy="-10" rx="7" ry="14" fill="#d17a6c" opacity=".62"/>
          <path d="M0-40c1-12 9-20 21-22" stroke="#5f7049" stroke-width="2.2" fill="none"/>
          ${leaf(20, -59, 13, "#7a8f5c")}
        </g>
        <g transform="translate(184 203)">
          <ellipse cx="0" cy="0" rx="50" ry="22" fill="#d8c7a8"/>
          <path d="M-31-5c7-19 19-28 34-28 13 0 24 8 30 22-16 21-47 24-64 6Z" fill="#a94338"/>
          <path d="M-19-12c13-7 38-7 51 0" stroke="#e2ba9d" stroke-width="2" fill="none" opacity=".7"/>
          <ellipse cx="3" cy="-14" rx="9" ry="4" fill="#6f5238"/>
        </g>
        <g transform="translate(282 84)">
          <path d="M0 16C2 2 12-8 30-10" stroke="#6c6647" stroke-width="1.6" fill="none"/>
          ${leaf(34, -12, 12, "#7d9260")}
        </g>`;
    } else if (id === "yam") {
      scene = `
        <g transform="translate(78 74) rotate(-18)">
          <path d="M43 0C78 21 96 72 88 142c-4 32-21 47-41 39-22-9-28-36-22-73C31 67 23 26 10 7 19-2 32-4 43 0Z" fill="#8a7554"/>
          <path d="M43 13C66 37 73 84 65 139c-3 21-13 29-23 25-12-5-17-25-13-54C34 73 28 41 17 22c8-7 17-10 26-9Z" fill="#efe5cd"/>
          <path d="M33 32c17 4 27 21 28 46M31 99c13 3 23 13 27 29" stroke="#c9b893" stroke-width="2.4" fill="none" opacity=".8"/>
          <g fill="#9b8762">
            <circle cx="28" cy="17" r="1.4"/><circle cx="51" cy="51" r="1.2"/>
            <circle cx="44" cy="112" r="1.2"/><circle cx="56" cy="142" r="1.1"/>
          </g>
        </g>
        <g transform="translate(193 158)">
          <rect x="-42" y="-30" width="158" height="108" rx="14" fill="#d7bd91" transform="rotate(-4)"/>
          <g transform="rotate(-4)">
            <ellipse cx="10" cy="14" rx="27" ry="18" fill="#f3ead6"/>
            <ellipse cx="10" cy="12" rx="19" ry="12" fill="#fffaf0"/>
            <ellipse cx="49" cy="30" rx="24" ry="16" fill="#ebdfc5"/>
            <ellipse cx="49" cy="29" rx="16" ry="10" fill="#f9f2e4"/>
            <ellipse cx="86" cy="12" rx="22" ry="15" fill="#f0e5d0"/>
            <path d="M-1 10c8 4 17 4 25 0M39 27c7 3 14 3 21 0" stroke="#cbb894" stroke-width="1.4" fill="none"/>
          </g>
        </g>
        <g transform="translate(302 248)">
          ${leaf(0, 0, 16, "#7d9167")}
          ${leaf(17, 16, 13, "#91a37a")}
        </g>`;
    } else if (id === "lotus") {
      scene = `
        <g transform="translate(198 96)">
          <path d="M0 0C-10 57 4 107 36 152" stroke="#6d8865" stroke-width="3.2" fill="none"/>
          <path d="M4 24c-24 2-43-8-52-28 24-4 44 4 55 22M2 51c28 1 48-10 58-33-27-4-48 5-59 24" stroke="#6d8865" stroke-width="2" fill="none"/>
          <path d="M-30 26c-4-25 3-42 20-54 8 20 1 39-20 54ZM39 19c10-21 26-30 45-24-3 20-19 31-45 24Z" fill="#8fa37a"/>
          <path d="M-28 104c15-28 37-36 64-17-9 27-32 36-64 17Z" fill="#9caf87" opacity=".8"/>
        </g>
        <g transform="translate(174 133)">
          <path d="M0 38c12-36 46-58 82-58-7 28-28 51-57 61l55 27c-23 23-53 22-80-3Z" fill="#7f9a6d"/>
          <path d="M30 33c8-24 26-39 49-43" stroke="#aec09a" stroke-width="2" fill="none" opacity=".7"/>
          <g fill="#667f55">
            <circle cx="29" cy="45" r="7"/><circle cx="46" cy="37" r="7"/>
            <circle cx="63" cy="38" r="7"/><circle cx="52" cy="53" r="7"/>
            <circle cx="35" cy="59" r="7"/>
          </g>
          <g fill="#d9d2a9">
            <circle cx="29" cy="44" r="2.2"/><circle cx="46" cy="36" r="2.2"/>
            <circle cx="63" cy="37" r="2.2"/><circle cx="52" cy="52" r="2.2"/>
            <circle cx="35" cy="58" r="2.2"/>
          </g>
        </g>
        <g transform="translate(273 174)">
          <g fill="#f3e7d0" stroke="#dfcdb0" stroke-width="1.2">
            <path d="M0 0c20-40 45-48 62-24-7 25-28 38-62 24Z"/>
            <path d="M11 12c27-29 52-29 65-2-14 23-38 30-65 2Z"/>
            <path d="M-3 20c11 7 19 20 22 38-21 8-35 1-41-20Z"/>
          </g>
          <path d="M8 4c18-19 38-21 51-9" stroke="#c5a77a" stroke-width="1.2" fill="none"/>
        </g>
        <g transform="translate(95 218)">
          <ellipse cx="53" cy="39" rx="56" ry="16" fill="#eadfc9"/>
          <circle cx="30" cy="30" r="12" fill="#f2ead8" stroke="#d9c9ad"/>
          <circle cx="54" cy="26" r="12" fill="#ece2ce" stroke="#d9c9ad"/>
          <circle cx="77" cy="32" r="11" fill="#f3ebda" stroke="#d9c9ad"/>
          <path d="M30 30c6 2 8 8 4 13M54 26c6 3 7 9 2 13M77 32c4 3 4 8 1 11" stroke="#b6a17e" stroke-width="1.1" fill="none"/>
        </g>`;
    } else if (id === "lily") {
      scene = `
        <g transform="translate(217 104)">
          <path d="M0 0c-12 50-2 94 27 132" stroke="#788e63" stroke-width="2.4" fill="none"/>
          <path d="M-5 26c-28 0-47-11-55-33 25-3 46 5 57 23ZM-2 52c25 0 46-11 55-32-25-3-47 4-58 22Z" stroke="#788e63" stroke-width="1.8" fill="none"/>
          <path d="M-31 13c-4-17 3-29 17-36 3 16-2 28-17 36ZM36 19c9-15 22-21 37-16-3 15-17 23-37 16Z" fill="#8fa575"/>
        </g>
        <g transform="translate(137 161)">
          <path d="M50 0c30 0 52 23 47 51-3 17-16 27-29 21-9-4-10-14-3-21 7-8 18-4 19-12 1-12-17-22-34-22-20 0-34 10-34 23 0 9 9 12 14 6 5-6 1-13 8-18 11-7 25 6 23 20-2 17-21 30-44 30C2 78-18 58-18 36-18 14 8 0 50 0Z" fill="#f6f0df" stroke="#dfd2b6" stroke-width="1.3"/>
          <path d="M16 35c8-11 21-17 34-17M17 55c12 9 29 12 45 8" stroke="#d3c3a3" stroke-width="1.4" fill="none"/>
          <path d="M67 74c8 7 10 17 6 29" stroke="#b9a27b" stroke-width="1.5" fill="none"/>
        </g>
        <g transform="translate(250 141)">
          <path d="M0 116c-9-38 2-72 30-96 25 27 33 62 21 99-17 11-34 10-51-3Z" fill="#f2ead8" stroke="#dbcbb0" stroke-width="1.3"/>
          <path d="M25 17c3 29 6 63 8 96M15 35c-4 27-2 55 8 80M38 31c8 24 9 51 2 82" stroke="#dfd1b7" stroke-width="1.4" fill="none"/>
          <path d="M25 16c-6-23 1-43 15-59 10 21 6 41-10 61Z" fill="#e9dcc3"/>
        </g>
        <g transform="translate(87 236)">
          ${leaf(0, 0, 15, "#7e9467")}
          ${leaf(22, 10, 12, "#93a679")}
          <path d="M-18 23c28-11 55-7 77 10" stroke="#7e9467" stroke-width="1.5" fill="none"/>
        </g>`;
    } else {
      scene = `
        <g transform="translate(176 86)">
          <path d="M29 0c22 7 31 26 44 37 15 13 28 11 35 27 7 17-4 31-17 34-15 3-19-9-28-10-11-1-15 13-31 16-18 3-31-10-32-25-1-17 13-26 12-41-1-14-7-22 1-31 5-5 10-7 16-7Z" fill="#c9a45f"/>
          <path d="M35 24c15 5 24 17 27 36 3 21-2 36-12 44-9-4-13-15-11-33 2-16-2-29-13-39Z" fill="#ead7ab" opacity=".75"/>
          <path d="M45 33c10 3 16 12 17 25M29 47c8-4 14-2 19 5" stroke="#aa8441" stroke-width="1.5" fill="none" opacity=".7"/>
          <g transform="translate(82 91) rotate(27)">
            <ellipse cx="0" cy="0" rx="36" ry="25" fill="#d3b173"/>
            <ellipse cx="0" cy="0" rx="24" ry="16" fill="#f0dfb8"/>
            <ellipse cx="0" cy="0" rx="13" ry="8" fill="#e4c78c"/>
            <path d="M-20 0h40M0-12v24" stroke="#c2a05d" stroke-width="1.2"/>
          </g>
          <path d="M98 119c19-6 34 1 45 18" stroke="#a98345" stroke-width="2" fill="none"/>
          ${leaf(108, 140, 16, "#7c8d60")}
        </g>
        <g transform="translate(81 219)">
          <ellipse cx="48" cy="26" rx="52" ry="13" fill="#e9dfcc"/>
          <path d="M0 14c12 23 84 23 96 0-14 30-81 30-96 0Z" fill="#d8c6a5"/>
          <path d="M17 12c8-8 18-12 30-12 13 0 24 5 31 13" stroke="#bca276" stroke-width="1.6" fill="none"/>
        </g>
        <g transform="translate(287 214)">
          <circle cx="0" cy="0" r="10" fill="#d2ae67" opacity=".7"/>
          <circle cx="17" cy="7" r="8" fill="#c39d53" opacity=".6"/>
          <path d="M-8 2c7 4 14 3 20-2" stroke="#f2e4c5" stroke-width="1.3" fill="none"/>
        </g>`;
    }

    return svg(
      "0 0 400 320",
      `<defs>
        <linearGradient id="${bg}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${palette[0]}"/>
          <stop offset="1" stop-color="#faf6ec"/>
        </linearGradient>
        <radialGradient id="${glow}" cx=".5" cy=".42" r=".55">
          <stop offset="0" stop-color="#fff" stop-opacity=".82"/>
          <stop offset="1" stop-color="#fff" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="400" height="320" fill="url(#${bg})"/>
      <circle cx="200" cy="156" r="132" fill="url(#${glow})"/>
      <circle cx="200" cy="156" r="112" fill="none" stroke="${palette[1]}" stroke-opacity=".16" stroke-width="1"/>
      <circle cx="200" cy="156" r="100" fill="none" stroke="${palette[2]}" stroke-opacity=".1" stroke-dasharray="2 8"/>
      <path d="M24 292c46-20 70-20 108-3 43 19 87 19 130-1 38-18 66-18 114 0" fill="none" stroke="#b49b74" stroke-opacity=".23" stroke-width="1.3"/>
      ${scene}
      <path d="M26 30h30M26 30v30M374 30h-30M374 30v30M26 290h30M26 290v-30M374 290h-30M374 290v-30" stroke="${palette[2]}" stroke-opacity=".28" stroke-width="1.1"/>
      ${sparkle(352, 62, 5, palette[2])}
      ${sparkle(56, 96, 3.4, "#c4a66a")}
    </svg>`
    );
  }

  /* ---------------------------------------------------------
     Season illustrations
     --------------------------------------------------------- */
  function season(seasonId) {
    const bg = next();
    const scenes = {
      spring: `
        <circle cx="330" cy="70" r="42" fill="#e5c98d" opacity=".44"/>
        <path d="M0 218c47-43 88-43 132-7 39 32 87 31 126-6 35-33 82-35 142-2v57H0Z" fill="#9db294"/>
        <path d="M0 240c64-29 117-27 163 1 40 24 80 23 119-2 41-26 79-25 118 0v21H0Z" fill="#6f8d7a"/>
        <g transform="translate(96 58)">
          <path d="M0 122C20 85 45 63 75 57M19 115c8-42 26-72 54-91" stroke="#665f49" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          ${leaf(33, 89, 15, "#7c8e5c")}
          ${leaf(59, 83, 13, "#8d9d6e")}
          ${leaf(61, 54, 12, "#748754")}
          <g fill="#c77372">
            <circle cx="30" cy="106" r="7"/><circle cx="44" cy="96" r="6"/>
            <circle cx="52" cy="111" r="5.5"/><circle cx="18" cy="90" r="4.6"/>
          </g>
          <g fill="#f4e9d5">
            <circle cx="30" cy="106" r="2"/><circle cx="44" cy="96" r="1.8"/><circle cx="52" cy="111" r="1.6"/>
          </g>
        </g>
        <g transform="translate(248 153)">
          <ellipse cx="58" cy="52" rx="62" ry="17" fill="#ebe0cb"/>
          <path d="M12 43c10 27 81 27 92 0-8 31-83 31-92 0Z" fill="#78977f"/>
          <ellipse cx="58" cy="43" rx="46" ry="9" fill="#f0e6cf"/>
          <path d="M28 32c-5-13 4-18 0-29M54 30c-5-14 5-19 0-32M78 33c-4-11 3-16 0-25" stroke="#fbf4e5" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        </g>
        <g stroke="#5d6f55" fill="none" stroke-linecap="round">
          <path d="M312 92c11-12 26-12 38-2" stroke-width="1.6"/>
          <path d="M322 97c11-3 19 2 22 11" stroke-width="1.4"/>
        </g>
        ${sparkle(269, 72, 6, "#c4a66a")}`,
      summer: `
        <circle cx="318" cy="72" r="51" fill="#e3bf76" opacity=".55"/>
        <path d="M0 192c56-20 104-18 148 6 40 22 84 20 128-5 49-27 91-24 124 8v79H0Z" fill="#8ea995"/>
        <path d="M0 225c54-13 99-7 141 17 40 22 81 21 125-2 52-27 93-24 134 0v30H0Z" fill="#4f7368"/>
        <g transform="translate(65 173)">
          <ellipse cx="88" cy="64" rx="91" ry="18" fill="#c5d5c4"/>
          <path d="M26 45c15-17 33-17 48 0M74 35c13-14 29-14 42 0M72 61c16-16 34-16 49 0" stroke="#678b71" stroke-width="2" fill="none"/>
          <path d="M31 66c18-8 35-6 46 7 8 10 1 18-11 15-10-3-16-11-27-10-16 2-24-6-8-12Z" fill="#6f9274"/>
        </g>
        <g transform="translate(214 119)">
          <path d="M0 77c8-30 27-48 58-58" stroke="#627b58" stroke-width="2.6" fill="none"/>
          <path d="M46 14c30-10 46-3 54 19-27 12-46 5-54-19Z" fill="#8fa477"/>
          <path d="M24 42c-23-2-38-13-44-33 25-2 41 8 44 33Z" fill="#7e9668"/>
          <g transform="translate(62 4)">
            <ellipse cx="0" cy="0" rx="7" ry="12" fill="#d7e4e8" transform="rotate(32)"/>
            <ellipse cx="14" cy="7" rx="7" ry="12" fill="#e5edef" transform="rotate(28)"/>
            <path d="M-4 6c3 6 2 13-2 18M12 14c4 5 4 11 1 16" stroke="#8ba0a4" stroke-width="1" fill="none"/>
          </g>
        </g>
        <g transform="translate(270 212)">
          <ellipse cx="46" cy="23" rx="50" ry="13" fill="#e8dcc5"/>
          <path d="M6 17c8 20 74 20 82 0-8 24-74 24-82 0Z" fill="#b94b40"/>
          <path d="M16 15c19 5 42 5 60 0" stroke="#dfa08c" stroke-width="1.6" fill="none"/>
        </g>
        ${sparkle(52, 83, 4, "#c4a66a")}`,
      autumn: `
        <circle cx="306" cy="77" r="44" fill="#e9d5a5" opacity=".75"/>
        <path d="M0 207c49-31 92-31 135-2 36 24 76 23 116-3 47-31 85-29 149 5v60H0Z" fill="#b3a17e" opacity=".7"/>
        <path d="M0 232c58-23 106-19 150 9 37 24 73 22 111-4 44-30 85-29 139 1v29H0Z" fill="#7e795e"/>
        <g transform="translate(83 48)">
          <path d="M0 132C22 90 50 64 86 56M30 119c5-40 20-66 46-81" stroke="#6d6047" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <g fill="#bb6b47">
            <path d="M26 84c-20-16-22-37-5-55 18 13 23 32 5 55Z"/>
            <path d="M48 70c4-26 21-41 44-42-2 24-17 39-44 42Z"/>
            <path d="M61 99c23-8 40 0 49 20-22 10-39 3-49-20Z"/>
            <path d="M16 57c-20 3-34-5-41-23 20-4 35 3 41 23Z" fill="#a65a3b"/>
          </g>
          <path d="M31 77c9 4 15 10 20 19M59 80c6 6 10 13 12 21M42 104c7 2 13 5 18 10" stroke="#7e5639" stroke-width="1.1" fill="none"/>
        </g>
        <g transform="translate(231 173)">
          <ellipse cx="64" cy="55" rx="66" ry="17" fill="#ded0b4"/>
          <path d="M20 42c10-17 25-25 44-25 20 0 36 8 46 26-8 19-24 28-45 28-22 0-38-10-45-29Z" fill="#d3ae71"/>
          <path d="M32 39c8-9 19-13 32-13 14 0 26 5 34 14" stroke="#b0884f" stroke-width="2" fill="none"/>
          <ellipse cx="64" cy="54" rx="24" ry="8" fill="#b98f55" opacity=".45"/>
          <path d="M21 33c11-15 27-22 47-21" stroke="#f2e2c3" stroke-width="1.2" fill="none"/>
        </g>
        <g stroke="#8b6c4b" stroke-width="1.3" fill="none" opacity=".8">
          <path d="M313 142c15 3 26 11 32 24M330 137c4 11 1 21-8 30"/>
        </g>
        ${sparkle(252, 111, 5, "#c4a66a")}
        ${sparkle(72, 199, 3.6, "#c4a66a")}`,
      winter: `
        <circle cx="306" cy="77" r="46" fill="#f5efdf" opacity=".82"/>
        <path d="M0 201l70-77 47 42 38-31 59 58 39-44 63 58 38-42 46 41v61H0Z" fill="#b4c0b6" opacity=".65"/>
        <path d="M0 230l85-58 49 35 44-22 59 48 40-29 54 40 45-27 24 20v37H0Z" fill="#7e9189" opacity=".7"/>
        <path d="M0 252c57-13 108-7 151 18 42 24 83 23 126-3 52-30 94-30 149 1v23H0Z" fill="#f4f0e5"/>
        <g transform="translate(80 55)">
          <path d="M0 133C20 91 53 66 98 56M40 109c-3-31 4-55 22-72" stroke="#5e594a" stroke-width="2.8" fill="none" stroke-linecap="round"/>
          <g fill="#cb8276">
            <circle cx="39" cy="55" r="6.5"/><circle cx="52" cy="42" r="5.5"/>
            <circle cx="31" cy="40" r="5"/><circle cx="19" cy="53" r="4.5"/>
            <circle cx="53" cy="66" r="4.4"/><circle cx="64" cy="54" r="3.8"/>
          </g>
          <g fill="#f3e7d2">
            <circle cx="39" cy="55" r="1.8"/><circle cx="52" cy="42" r="1.5"/><circle cx="31" cy="40" r="1.4"/>
          </g>
          <g fill="#e8e3d5" opacity=".9">
            <circle cx="76" cy="86" r="2"/><circle cx="21" cy="92" r="1.7"/><circle cx="62" cy="108" r="1.6"/>
            <circle cx="106" cy="32" r="1.5"/><circle cx="90" cy="69" r="1.4"/>
          </g>
        </g>
        <g transform="translate(224 185)">
          <ellipse cx="61" cy="49" rx="65" ry="16" fill="#cdd7cf" opacity=".8"/>
          <path d="M16 37c10-14 25-21 45-21 21 0 37 7 47 22-8 23-24 33-47 33-23 0-38-11-45-34Z" fill="#f2ece0"/>
          <path d="M30 33c8-7 18-10 31-10 13 0 24 3 32 10" stroke="#cdbfa5" stroke-width="1.4" fill="none"/>
          <ellipse cx="61" cy="45" rx="22" ry="7" fill="#e2d7c4"/>
          <path d="M27 25c-4-13 4-19 0-32M61 22c-4-14 5-20 0-34M90 26c-4-11 3-16 0-27" stroke="#fffaf0" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".9"/>
        </g>
        ${sparkle(120, 184, 5, "#c4a66a")}
        ${sparkle(281, 125, 4, "#f8f3e5")}`
    };

    const content = scenes[seasonId] || scenes.spring;
    return svg(
      "0 0 420 270",
      `<defs>
        <linearGradient id="${bg}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#f8f2e5"/>
          <stop offset="1" stop-color="#eee3cf"/>
        </linearGradient>
      </defs>
      <rect width="420" height="270" fill="url(#${bg})"/>
      <circle cx="210" cy="139" r="126" fill="none" stroke="#c4a66a" stroke-opacity=".16"/>
      ${content}
      <path d="M22 22h26M22 22v26M398 22h-26M398 22v26M22 248h26M22 248v-26M398 248h-26M398 248v-26" stroke="#8f7c5d" stroke-opacity=".3"/>`
    );
  }

  /* ---------------------------------------------------------
     Theme and journey cover art
     --------------------------------------------------------- */
  function theme(themeId) {
    const g = next();
    if (themeId === "seasons") {
      return svg(
        "0 0 640 420",
        `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#e7efe7"/><stop offset="1" stop-color="#f7efdf"/>
        </linearGradient></defs>
        <rect width="640" height="420" fill="url(#${g})"/>
        <path d="M50 366c88-54 172-53 252 3 69 48 147 47 288-5v56H50Z" fill="#5b7c6d" opacity=".18"/>
        <g transform="translate(60 64)">
          ${[
            ["春", "#e4cd96", "#7e9a74", 0],
            ["夏", "#e2b76e", "#5d816e", 150],
            ["秋", "#d8b184", "#a96b4e", 300],
            ["冬", "#e8e2d2", "#8b9c94", 450]
          ]
            .map(
              (s) => `<g transform="translate(${s[3]} 0)">
                <rect width="120" height="260" rx="60" fill="#fffaf0" opacity=".66" stroke="#c4a66a" stroke-opacity=".3"/>
                <circle cx="60" cy="73" r="31" fill="${s[1]}" opacity=".7"/>
                <path d="M22 156c25-33 50-33 76 0" stroke="${s[2]}" stroke-width="2" fill="none"/>
                <path d="M22 178c25-22 50-22 76 0" stroke="${s[2]}" stroke-width="1.4" fill="none" opacity=".6"/>
                <text x="60" y="225" text-anchor="middle" font-family="Georgia, serif" font-size="25" fill="#52685f">${s[0]}</text>
              </g>`
            )
            .join("")}
        </g>
        <circle cx="539" cy="310" r="43" fill="#b94b40" opacity=".86"/>
        <text x="539" y="306" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#fff7e8">TASTE</text>
        <text x="539" y="324" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#fff7e8">WISDOM</text>
        ${sparkle(560, 84, 6, "#c4a66a")}`
      );
    }
    if (themeId === "ingredients") {
      return svg(
        "0 0 640 420",
        `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f1e7d6"/><stop offset="1" stop-color="#e2eadf"/>
        </linearGradient></defs>
        <rect width="640" height="420" fill="url(#${g})"/>
        <ellipse cx="320" cy="314" rx="238" ry="53" fill="#cfbc9b" opacity=".38"/>
        <circle cx="320" cy="236" r="138" fill="#faf5e9" stroke="#d9c7a8"/>
        <g transform="translate(252 140)">
          <path d="M0 147c17-55 50-92 99-110" stroke="#6b7b58" stroke-width="2.6" fill="none"/>
          ${leaf(31, 105, 16, "#819069")}
          ${leaf(61, 91, 15, "#92a177")}
          ${berries(25, 74, ["#b94b40", "#cb5d4f", "#a84036"])}
          <g transform="translate(95 34)">
            <ellipse cx="0" cy="0" rx="18" ry="29" fill="#a94338" transform="rotate(14)"/>
            <path d="M0-29c1-11 8-17 18-19" stroke="#61704e" stroke-width="1.8" fill="none"/>
          </g>
        </g>
        <g transform="translate(95 305)">
          <ellipse cx="42" cy="20" rx="45" ry="11" fill="#e7dcc7"/>
          <path d="M2 14c9 18 72 18 80 0-8 23-72 23-80 0Z" fill="#d3b481"/>
          <circle cx="26" cy="9" r="6" fill="#f4ebd9" stroke="#d4c2a0"/>
          <circle cx="45" cy="6" r="6" fill="#ede2cc" stroke="#d4c2a0"/>
        </g>
        <g transform="translate(433 270)">
          <path d="M0 55c7-38 20-60 39-67 15 19 20 43 13 71-15 11-33 9-52-4Z" fill="#f1e7d2" stroke="#d7c6a9"/>
          <path d="M19 5c4 24 4 43 2 56M10 18c-2 18 0 32 5 43" stroke="#ddcdb1" stroke-width="1.2" fill="none"/>
        </g>
        <g transform="translate(510 103)">
          <circle cx="0" cy="0" r="12" fill="#c4a66a" opacity=".7"/>
          <circle cx="30" cy="16" r="8" fill="#b94b40" opacity=".7"/>
        </g>
        ${sparkle(118, 84, 5, "#c4a66a")}
        ${sparkle(552, 210, 4, "#c4a66a")}`
      );
    }
    if (themeId === "homology") {
      return svg(
        "0 0 640 420",
        `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#e9e2d0"/><stop offset="1" stop-color="#dfe8df"/>
        </linearGradient></defs>
        <rect width="640" height="420" fill="url(#${g})"/>
        <circle cx="320" cy="210" r="154" fill="#f8f2e4" opacity=".75"/>
        <g transform="translate(205 106)">
          <path d="M44 87c-43 9-72 37-74 83 49 3 86-23 101-76" fill="#788c66"/>
          <path d="M83 64c-12-38 4-67 45-86 15 38-2 70-45 86Z" fill="#8c9d74"/>
          <path d="M101 87c34-15 62-7 84 23-30 24-61 17-84-23Z" fill="#6f8560"/>
          <path d="M43 92c22 34 51 52 89 55" stroke="#536b4e" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        </g>
        <g transform="translate(298 192)">
          <path d="M12 28c8-16 20-25 40-27 20 2 32 11 40 27-3 33-17 51-40 54-23-3-37-21-40-54Z" fill="#b77d53"/>
          <ellipse cx="52" cy="29" rx="40" ry="11" fill="#d8b892"/>
          <path d="M31 58c15 8 30 8 43 0" stroke="#8f5f3f" stroke-width="2" fill="none"/>
          <g transform="translate(52 2)">
            <ellipse cx="0" cy="0" rx="6" ry="13" fill="#e6d5b7" transform="rotate(22)"/>
            <ellipse cx="18" cy="3" rx="5" ry="11" fill="#dccaa9" transform="rotate(30)"/>
            <path d="M2 13c2 6 1 12-3 17M18 14c3 5 3 10 0 15" stroke="#8d7956" stroke-width="1" fill="none"/>
          </g>
        </g>
        <path d="M430 300c30-52 61-73 98-72 34 2 54 24 59 52" stroke="#8f7d5d" stroke-width="1.4" fill="none"/>
        ${sparkle(507, 142, 6, "#c4a66a")}
        ${sparkle(129, 301, 4, "#c4a66a")}`
      );
    }
    return svg(
      "0 0 640 420",
      `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#efe5d5"/><stop offset="1" stop-color="#e5eae2"/>
      </linearGradient></defs>
      <rect width="640" height="420" fill="url(#${g})"/>
      <g transform="translate(128 53) rotate(-4)">
        <rect width="302" height="284" rx="5" fill="#faf3e3" stroke="#d4c2a4"/>
        <path d="M22 30h180M22 48h254M22 66h226M22 84h244" stroke="#c9b693" stroke-width="1.2" opacity=".6"/>
        <path d="M36 241c49-27 91-24 126 8 30 27 63 29 104 7" stroke="#93a084" stroke-width="1.5" fill="none"/>
        <g transform="translate(184 122)">
          <path d="M0 61c12-31 36-47 73-48 36 1 59 17 71 48-17 17-40 25-71 25-31 0-55-8-73-25Z" fill="#6f8e7d"/>
          <path d="M-15 55h178" stroke="#536f62" stroke-width="3" stroke-linecap="round"/>
          <path d="M43 26c-5-21 8-31 4-48M78 22c-5-22 9-32 4-49M112 26c-4-18 6-26 4-40" stroke="#e9e2d2" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".85"/>
        </g>
        <g transform="translate(66 26) rotate(-18)">
          <path d="M0 0C44 3 71 24 84 57" stroke="#6e7a58" stroke-width="2" fill="none"/>
          <g fill="#b76355">
            <circle cx="24" cy="17" r="5"/><circle cx="36" cy="30" r="4.4"/><circle cx="51" cy="40" r="4"/>
            <circle cx="18" cy="34" r="3.6"/>
          </g>
          ${leaf(58, 33, 11, "#84936c")}
        </g>
      </g>
      <g transform="translate(432 271)">
        <path d="M0 35c13 20 45 20 58 0" stroke="#8f7454" stroke-width="2" fill="none"/>
        <path d="M-6 30h70l-8 31H2Z" fill="#d4c3a5"/>
        <path d="M56 34c13-2 19 7 13 17-4 7-11 8-18 5" fill="none" stroke="#8f7454" stroke-width="2"/>
      </g>
      ${sparkle(118, 366, 5, "#c4a66a")}
      ${sparkle(512, 83, 4, "#c4a66a")}`
    );
  }

  function journeyCover() {
    const bg = next();
    const sun = next();
    return svg(
      "0 0 520 640",
      `<defs>
        <linearGradient id="${bg}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#edf0e4"/><stop offset=".52" stop-color="#f5ecdb"/><stop offset="1" stop-color="#ead9c0"/>
        </linearGradient>
        <radialGradient id="${sun}" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#dfc188" stop-opacity=".9"/><stop offset="1" stop-color="#dfc188" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="520" height="640" rx="26" fill="url(#${bg})"/>
      <circle cx="265" cy="232" r="152" fill="url(#${sun})"/>
      <circle cx="265" cy="232" r="88" fill="#e4c88e" opacity=".55"/>
      <path d="M48 438c57-73 105-78 158-34 38 31 72 30 111-7 46-44 91-47 155 7v161H48Z" fill="#95aa96" opacity=".6"/>
      <path d="M48 474c65-48 116-48 165-5 37 32 77 32 120-4 46-38 88-38 139 2v94H48Z" fill="#5f8272" opacity=".64"/>
      <path d="M48 511c67-32 123-27 168 11 30 25 68 25 110-2 45-29 88-30 146 2v59H48Z" fill="#3f6156" opacity=".65"/>
      <g stroke="#f5ecdb" stroke-opacity=".6" fill="none" stroke-linecap="round">
        <path d="M104 405c25-19 48-18 70 2" stroke-width="2.4"/>
        <path d="M356 388c21-15 41-14 58 2" stroke-width="1.8"/>
      </g>
      <g transform="translate(70 101)">
        <path d="M0 226C43 149 104 107 184 95M85 199c-8-60 9-108 50-144" stroke="#5f5745" stroke-width="3.4" fill="none" stroke-linecap="round"/>
        <g transform="translate(130 42)">
          ${leaf(0, 0, 27, "#7f9168")}
          ${leaf(37, 21, 23, "#94a37a")}
          ${leaf(-24, 42, 22, "#71865c")}
          ${berries(8, 55, ["#b94b40", "#c95b4b", "#a73e35"])}
          ${berries(62, 90, ["#b94b40", "#c85e50"])}
        </g>
      </g>
      <g transform="translate(76 470)">
        <ellipse cx="185" cy="82" rx="190" ry="24" fill="#d3bfa0"/>
        <path d="M90 67c24 9 50 14 77 14 34 0 66-6 94-18" stroke="#f7efdf" stroke-width="2" fill="none"/>
        <path d="M73 42c15 44 32 63 76 63 45 0 64-19 79-63-48-9-107-9-155 0Z" fill="#f3eddf"/>
        <ellipse cx="148" cy="43" rx="75" ry="14" fill="#c9d8c7"/>
        <path d="M105 44c27 6 55 6 82 0" stroke="#f4eddd" stroke-width="2" fill="none"/>
        <path d="M121 34c-6-22 13-26 3-48M152 31c-6-24 14-29 3-53M183 35c-5-20 11-26 2-43" stroke="#faf4e7" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".85"/>
        <g transform="translate(41 44)">
          ${berries(0, 0, ["#b94b40", "#c65b4e"])}
        </g>
        <g transform="translate(250 53)">
          <ellipse cx="0" cy="0" rx="31" ry="9" fill="#eadfc9"/>
          <path d="M-18-2c4-12 13-18 27-16 9 2 14 8 15 16-8 11-31 11-42 0Z" fill="#d2ae6b"/>
        </g>
      </g>
      <g transform="translate(51 56)">
        <circle cx="22" cy="22" r="22" fill="none" stroke="#b94b40" stroke-opacity=".5"/>
        <path d="M11 22h22M22 11v22" stroke="#b94b40" stroke-opacity=".55"/>
      </g>
      <g transform="translate(405 51)">
        <text x="33" y="17" text-anchor="middle" font-family="Georgia, serif" font-size="8.5" letter-spacing="2.4" fill="#6e7d69">TASTE</text>
        <text x="33" y="31" text-anchor="middle" font-family="Georgia, serif" font-size="8.5" letter-spacing="2.4" fill="#6e7d69">THE WISDOM</text>
        <path d="M0 41h66" stroke="#c4a66a" stroke-opacity=".55"/>
      </g>
      <g transform="translate(394 545)">
        <rect width="72" height="58" rx="7" fill="#b94b40"/>
        <rect x="4" y="4" width="64" height="50" rx="5" fill="none" stroke="#f4e7d3" stroke-opacity=".5"/>
        <text x="36" y="28" text-anchor="middle" font-family="Georgia, serif" font-size="17" fill="#fbf4e6">食养</text>
        <text x="36" y="44" text-anchor="middle" font-family="Arial, sans-serif" font-size="6" letter-spacing="1.5" fill="#f3e3cf">知味</text>
      </g>
      ${sparkle(430, 346, 5, "#c4a66a")}
      ${sparkle(89, 396, 4, "#c4a66a")}
    </svg>`
    );
  }

  /* ---------------------------------------------------------
     Offline experience illustrations
     --------------------------------------------------------- */
  function experience(id) {
    const bg = next();
    let scene = "";
    if (id === "observe") {
      scene = `
        <g transform="translate(88 90)">
          <ellipse cx="200" cy="150" rx="180" ry="31" fill="#cdbb9d" opacity=".45"/>
          <rect x="22" y="117" width="356" height="43" rx="21" fill="#d8c7aa"/>
          <g transform="translate(61 73)">
            <ellipse cx="30" cy="60" rx="31" ry="8" fill="#e6dcc8"/>
            <path d="M3 52c6 12 48 12 54 0-5 16-49 16-54 0Z" fill="#d0b98f"/>
            ${berries(22, 46, ["#b94b40", "#c75a4d"])}
          </g>
          <g transform="translate(166 45)">
            <ellipse cx="0" cy="0" rx="28" ry="18" fill="#a94338" transform="rotate(-8)"/>
            <ellipse cx="-8" cy="-4" rx="7" ry="5" fill="#c97161" opacity=".6"/>
          </g>
          <g transform="translate(257 65)">
            <path d="M0 36c8-22 22-34 42-36 9 15 11 32 4 50-18 8-33 3-46-14Z" fill="#f1e8d5" stroke="#d8c7a8"/>
          </g>
          <g transform="translate(318 43)">
            <circle cx="22" cy="22" r="22" fill="#eef0e5" stroke="#b49d75" stroke-width="2.4"/>
            <circle cx="22" cy="22" r="15" fill="#dfe8de"/>
            <path d="M46 44l31 31" stroke="#9b7f54" stroke-width="5" stroke-linecap="round"/>
            <circle cx="22" cy="22" r="9" fill="#b94b40" opacity=".55"/>
          </g>
          <g transform="translate(50 21)" fill="none" stroke="#71836a" stroke-width="1.3">
            <path d="M0 30c16-12 32-12 48 0"/><path d="M12 15c13-8 26-8 38 0"/>
          </g>
        </g>`;
    } else if (id === "tea") {
      scene = `
        <g transform="translate(30 40)">
          <circle cx="300" cy="92" r="90" fill="#e4cf9e" opacity=".35"/>
          <g transform="translate(196 74)">
            <path d="M0 68c22 30 99 30 121 0-8 54-112 54-121 0Z" fill="#7c9a8b"/>
            <ellipse cx="60" cy="67" rx="61" ry="16" fill="#6c897b"/>
            <path d="M58 10c5-18-7-25-2-41" stroke="#fbf5e7" stroke-width="2.4" fill="none" stroke-linecap="round"/>
            <path d="M108 75c34 0 43 21 28 39-10 12-24 12-34 8" fill="none" stroke="#5c7a6d" stroke-width="4"/>
            <path d="M15 74c-27 1-35 20-23 36 8 11 23 11 33 5" fill="none" stroke="#5c7a6d" stroke-width="4"/>
            <path d="M38 38c45-10 93-10 125 0" stroke="#a8bdad" stroke-width="1.5" fill="none" opacity=".6"/>
          </g>
          <g transform="translate(62 184)">
            <ellipse cx="30" cy="15" rx="29" ry="7" fill="#d6c4a7"/>
            <path d="M4 9c4 16 48 16 52 0-6 26-46 26-52 0Z" fill="#f2ece0"/>
            <ellipse cx="30" cy="9" rx="22" ry="5" fill="#c6d3bc"/>
          </g>
          <g transform="translate(132 197)">
            <ellipse cx="30" cy="15" rx="29" ry="7" fill="#d6c4a7"/>
            <path d="M4 9c4 16 48 16 52 0-6 26-46 26-52 0Z" fill="#f2ece0"/>
            <ellipse cx="30" cy="9" rx="22" ry="5" fill="#c6d3bc"/>
          </g>
          <g transform="translate(43 40) rotate(-10)">
            <path d="M0 0h122" stroke="#a98f68" stroke-width="4" stroke-linecap="round"/>
            <path d="M93 2c18 12 28 24 30 36" stroke="#a98f68" stroke-width="2" fill="none"/>
            <ellipse cx="92" cy="39" rx="16" ry="8" fill="#d3bc95"/>
          </g>
          ${sparkle(351, 196, 5, "#c4a66a")}
        </g>`;
    } else {
      scene = `
        <g transform="translate(53 60)">
          <circle cx="280" cy="110" r="122" fill="#f4ecdb" opacity=".8"/>
          <ellipse cx="265" cy="250" rx="250" ry="35" fill="#ccb897" opacity=".4"/>
          <g transform="translate(89 104)">
            <ellipse cx="70" cy="106" rx="88" ry="18" fill="#d4c2a2"/>
            <path d="M6 57c13 41 33 56 64 56 33 0 53-16 65-56-49-8-87-8-129 0Z" fill="#6e8c7d"/>
            <ellipse cx="70" cy="56" rx="65" ry="13" fill="#f0e7d5"/>
            <ellipse cx="70" cy="55" rx="53" ry="8" fill="#d4dfcd"/>
            <path d="M31 51c-5-17 7-22 2-38M70 48c-5-19 8-25 2-44M108 51c-4-15 6-20 2-34" stroke="#faf4e6" stroke-width="2.3" fill="none" stroke-linecap="round" opacity=".9"/>
          </g>
          <g transform="translate(250 168)">
            <ellipse cx="58" cy="50" rx="63" ry="15" fill="#d3c2a5"/>
            <path d="M8 16c9 35 94 35 103 0-17 45-87 45-103 0Z" fill="#f0e7d7"/>
            <ellipse cx="59" cy="16" rx="47" ry="10" fill="#8ca289"/>
            <path d="M39 10c-5-16 6-22 2-37M57 7c-4-17 7-23 2-40M76 11c-4-14 5-19 2-31" stroke="#fbf5e9" stroke-width="2" fill="none" stroke-linecap="round"/>
          </g>
          <g transform="translate(301 55)">
            <path d="M0 52c19-29 48-43 87-42" stroke="#6e7d5a" stroke-width="2" fill="none"/>
            <g fill="#c4a66a"><circle cx="28" cy="27" r="3"/><circle cx="51" cy="15" r="2.8"/><circle cx="72" cy="13" r="2.5"/></g>
            ${leaf(39, 35, 12, "#84946b")}
            ${leaf(69, 26, 10, "#97a47a")}
          </g>
          <g transform="translate(33 35)">
            <path d="M0 30h70M2 40h66M8 50h54" stroke="#b9a27a" stroke-width="1.2"/>
            <path d="M14 30c10-15 32-15 42 0" fill="none" stroke="#b9a27a" stroke-width="1.2"/>
          </g>
          ${sparkle(435, 220, 5, "#c4a66a")}
        </g>`;
    }
    return svg(
      "0 0 640 360",
      `<defs><linearGradient id="${bg}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f5efe2"/><stop offset="1" stop-color="#e3ebe2"/>
      </linearGradient></defs>
      <rect width="640" height="360" fill="url(#${bg})"/>
      <path d="M0 288c94-35 167-33 232 5 74 43 156 41 257-2 51-21 100-22 151-5v74H0Z" fill="#7f9780" opacity=".16"/>
      <circle cx="566" cy="78" r="54" fill="#c4a66a" opacity=".15"/>
      <path d="M24 30h34M24 30v34M616 30h-34M616 30v34M24 330h34M24 330v-34M616 330h-34M616 330v-34" stroke="#8c7b5e" stroke-opacity=".28"/>
      ${scene}`
    );
  }

  /* ---------------------------------------------------------
     Badges — layered original medal design
     --------------------------------------------------------- */
  function badge(id) {
    const g1 = next();
    const g2 = next();
    const motifs = {
      ingredient: `
        <g transform="translate(80 84)">
          <path d="M-28 27c8-23 25-36 52-37 24 0 43 11 53 32-12 19-31 28-55 28-23 0-40-8-50-23Z" fill="#f6eedc" opacity=".95"/>
          <path d="M-19 35c5-14 18-22 38-24 18-1 33 6 41 20" stroke="#7e9985" stroke-width="2.4" fill="none"/>
          <path d="M3 24c-2-22 8-38 30-48 10 20 4 38-18 52Z" fill="#7c987d"/>
          <path d="M28 22c13-25 33-35 59-29-4 25-23 39-55 38Z" fill="#98ad89"/>
          <g fill="#b94b40">
            <circle cx="-9" cy="42" r="6"/><circle cx="10" cy="48" r="5.4"/><circle cx="28" cy="42" r="5"/>
          </g>
          <path d="M31 52c20 1 35 9 43 25" stroke="#6f886f" stroke-width="1.8" fill="none"/>
        </g>`,
      solar: `
        <g transform="translate(80 80)">
          <circle cx="0" cy="0" r="42" fill="none" stroke="#e9cf98" stroke-width="1.2"/>
          <circle cx="0" cy="0" r="30" fill="#e4c27f" opacity=".92"/>
          <g stroke="#f8efd8" stroke-width="1.6" stroke-linecap="round">
            <path d="M0-54v10M0 44v10M-54 0h10M44 0h10M-39-39l7 7M32 32l7 7M-39 39l7-7M32-32l7-7"/>
          </g>
          <path d="M-58 37c24-17 44-17 64-2 12 9 26 8 44-3" fill="none" stroke="#f6ecd7" stroke-width="2"/>
          <path d="M-42 49c19-10 38-9 55 2 11 7 24 6 38-2" fill="none" stroke="#f6ecd7" stroke-width="1.4" opacity=".65"/>
        </g>`,
      culture: `
        <g transform="translate(80 80)">
          <path d="M-51-25C-29-34-8-29 0-18c8-11 29-16 51-7v52C31 18 10 14 0 25-10 14-31 18-51 20Z" fill="#f8f0dd" stroke="#cbb182" stroke-width="1.3"/>
          <path d="M0-18v43" stroke="#cbb182" stroke-width="1.3"/>
          <path d="M-38-12c14-3 25 0 32 6M-38 0c14-3 25 0 32 6M-38 12c10-2 19 0 27 4" stroke="#97866a" stroke-width="1" fill="none"/>
          <g transform="translate(0 7)">
            <path d="M-17 19c7 11 27 11 34 0-4 16-30 16-34 0Z" fill="#6e8e7d"/>
            <ellipse cx="0" cy="19" rx="17" ry="4.5" fill="#b6c7b2"/>
            <path d="M-6 13c-3-12 4-16 1-28M6 13c-2-10 3-14 1-24" stroke="#f8f1e3" stroke-width="2" fill="none" stroke-linecap="round"/>
          </g>
        </g>`
    };
    return svg(
      "0 0 160 160",
      `<defs>
        <radialGradient id="${g1}" cx=".38" cy=".28" r=".8">
          <stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#eadcc1"/>
        </radialGradient>
        <linearGradient id="${g2}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#d8bd83"/><stop offset="1" stop-color="#a98245"/>
        </linearGradient>
      </defs>
      <circle cx="80" cy="80" r="77" fill="none" stroke="url(#${g2})" stroke-width="1.4" stroke-dasharray="1 5"/>
      <circle cx="80" cy="80" r="70" fill="#c4a66a" opacity=".18"/>
      <circle cx="80" cy="80" r="65" fill="url(#${g1})" stroke="url(#${g2})" stroke-width="2.6"/>
      <circle cx="80" cy="80" r="58" fill="none" stroke="#b7975f" stroke-width=".9"/>
      <g stroke="#b99b64" stroke-width="1" opacity=".7">
        <path d="M80 15v7M80 138v7M15 80h7M138 80h7M34 34l5 5M121 121l5 5M126 34l-5 5M39 121l-5 5"/>
      </g>
      <circle cx="80" cy="80" r="3" fill="#b94b40" opacity=".75"/>
      ${motifs[id] || motifs.culture}
      <path d="M46 142c19 9 49 9 68 0" stroke="#c4a66a" stroke-width="1" fill="none" opacity=".7"/>
    </svg>`
    );
  }

  /* ---------------------------------------------------------
     Map scenery + decorative illustrations
     --------------------------------------------------------- */
  function mapScenery() {
    const g = next();
    return svg(
      "0 0 900 620",
      `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#e8efe5"/><stop offset="1" stop-color="#f6eddd"/>
      </linearGradient></defs>
      <rect width="900" height="620" fill="url(#${g})"/>
      <circle cx="725" cy="118" r="88" fill="#dfc692" opacity=".2"/>
      <path d="M0 512c102-91 186-120 272-80 72 34 136 31 208-31 94-82 181-88 294-14 48 33 90 43 126 31v202H0Z" fill="#9aaf99" opacity=".18"/>
      <path d="M0 558c150-75 258-76 357-12 91 58 180 55 283-9 90-56 176-52 260 9v74H0Z" fill="#6f8b78" opacity=".14"/>
      <g fill="none" stroke="#8b9b82" stroke-opacity=".25">
        <path d="M94 156c35-27 70-27 104 0 21 17 42 17 65-2" stroke-width="1.5"/>
        <path d="M630 320c29-22 58-21 87 2 15 13 32 13 50 2" stroke-width="1.2"/>
        <path d="M412 74c19-14 38-14 57 0" stroke-width="1"/>
      </g>
      <g fill="#71876d" opacity=".2">
        <path d="M702 480c21-60 66-91 134-93-20 65-64 96-134 93Z"/>
        <path d="M129 342c11-41 37-64 80-69-8 43-35 67-80 69Z"/>
      </g>
      <g stroke="#b49c75" stroke-dasharray="2 9" stroke-opacity=".45" fill="none">
        <path d="M120 580c137-89 263-176 391-248 116-65 215-93 310-90"/>
      </g>
      ${sparkle(806, 208, 6, "#c4a66a")}
      ${sparkle(191, 466, 4.5, "#c4a66a")}
      ${sparkle(511, 120, 3.6, "#c4a66a")}`
    );
  }

  function sealMark(size) {
    return svg(
      "0 0 64 64",
      `<rect x="3" y="3" width="58" height="58" rx="10" fill="#b94b40"/>
      <rect x="7" y="7" width="50" height="50" rx="7" fill="none" stroke="#f5e7d3" stroke-opacity=".45"/>
      <path d="M19 23h26M24 23v18M40 23v18M20 41h24" stroke="#f8edda" stroke-width="2" stroke-linecap="round" opacity=".85"/>
      <circle cx="32" cy="32" r="4.5" fill="#f8edda" opacity=".9"/>`
    );
  }

  /* ---------------------------------------------------------
     Icon set — hand-drawn line paths
     --------------------------------------------------------- */
  const iconPaths = {
    home: '<path d="M4 10.5 12 4l8 6.5V20H4z"/><path d="M9.5 20v-5.4h5V20"/>',
    explore: '<circle cx="12" cy="12" r="8.5"/><path d="m14.8 9.2-1.5 4.1-4.1 1.5 1.5-4.1z"/>',
    map: '<path d="m3.5 6.5 5-2 7 2 5-2v13l-5 2-7-2-5 2z"/><path d="M8.5 4.5v13M15.5 6.5v13"/>',
    tea: '<path d="M5 8.5h12v4.2a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z"/><path d="M17 10h1.6a2.2 2.2 0 0 1 0 4.4H17M8 5.5c0-1.3 1.2-1.6 1.2-3M12 5.5c0-1.3 1.2-1.6 1.2-3"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.8 20c.6-4 3.4-6 7.2-6s6.6 2 7.2 6"/>',
    arrowRight: '<path d="M4.5 12h15M13.5 6l6 6-6 6"/>',
    arrowLeft: '<path d="M19.5 12h-15M10.5 6l-6 6 6 6"/>',
    chevronDown: '<path d="m6 9.5 6 6 6-6"/>',
    chevronRight: '<path d="m9.5 6 6 6-6 6"/>',
    check: '<path d="m4.5 12.5 5 5 10-11"/>',
    lock: '<rect x="5" y="10" width="14" height="10" rx="2.5"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10"/><circle cx="12" cy="15" r="1.2"/>',
    heart: '<path d="M12 20s-7.5-4.4-7.5-10A4.5 4.5 0 0 1 12 7.2 4.5 4.5 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    leaf: '<path d="M20 4C9 4 4 9 4 16c0 2 .5 3.5 1 4 7 0 15-4 15-16Z"/><path d="M5 20C8 14 12 10 17 7"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/>',
    bowl: '<path d="M3.5 11h17c-.6 5-4.2 8-8.5 8s-7.9-3-8.5-8Z"/><path d="M8 8c0-1.5 1.5-2 1.5-4M12.5 8c0-1.5 1.5-2 1.5-4M3 11h18"/>',
    spark: '<path d="M12 3c.6 5.5 3.5 8.4 9 9-5.5.6-8.4 3.5-9 9-.6-5.5-3.5-8.4-9-9 5.5-.6 8.4-3.5 9-9Z"/>',
    book: '<path d="M4 5.5C7.5 4.4 10 5 12 7v13c-2-2-4.5-2.6-8-1.5zM20 5.5C16.5 4.4 14 5 12 7v13c2-2 4.5-2.6 8-1.5z"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5.4l3.4 2"/>',
    trophy: '<path d="M8 4h8v4.5a4 4 0 0 1-8 0z"/><path d="M8 5H5v2a3 3 0 0 0 3 3M16 5h3v2a3 3 0 0 1-3 3M12 12.5V16M8.5 20h7M10 16h4v4h-4z"/>',
    pin: '<path d="M12 21s6-5.3 6-10a6 6 0 1 0-12 0c0 4.7 6 10 6 10Z"/><circle cx="12" cy="11" r="2.2"/>',
    reset: '<path d="M4.5 10a8 8 0 1 1 1.4 6.2"/><path d="M4 4v6h6"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.3 3.8 5.1 3.8 8.5S14.5 18.2 12 20.5c-2.5-2.3-3.8-5.1-3.8-8.5S9.5 5.8 12 3.5Z"/>',
    knife: '<path d="M5 19.2 18.7 4.5c.5-.5 1.3-.5 1.8 0s.5 1.3 0 1.8L6.8 20c-.5.5-1.3.5-1.8 0s-.5-.3 0-.8Z"/><path d="m13.3 10.4 2 2"/>',
    phone: '<path d="M7 4.5 9.5 8 7.8 9.8a13.4 13.4 0 0 0 6.4 6.4l1.8-1.7 3.5 2.5c.4.3.5.8.3 1.2-1 2-2.7 2.8-4.8 2.3C9.4 19.1 4.9 14.6 3.5 8.8c-.5-2 .4-3.7 2.3-4.7.4-.2.9-.1 1.2.4Z"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8v.5"/>',
    question: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.9.6c0 1.8-2.5 2-2.5 3.8M12 17v.4"/>',
    quote: '<path d="M5 11h4v6H4v-3c0-1.2.3-2.2 1-3ZM15 11h4v6h-5v-3c0-1.2.3-2.2 1-3Z"/>',
    calendar: '<rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M8 3v5M16 3v5M4 10h16"/>',
    play: '<path d="M8 5.5 18 12 8 18.5z"/>',
    dumpling: '<path d="M4 15c0-5 3.6-8 8-8s8 3 8 8c0 2-3.6 3.5-8 3.5S4 17 4 15Z"/><path d="M7 9.5c.5 1.5 2 2 3 1M12 7.5c.6 1.4 2 1.8 3 .8M16 10c.4 1.2 1.4 1.6 2.3 1"/>',
    scroll: '<path d="M6 4h12v16H6z"/><path d="M9 8h6M9 11.5h6M9 15h4M4 6h2M4 18h2"/>',
    share: '<circle cx="6" cy="12" r="2.3"/><circle cx="18" cy="6" r="2.3"/><circle cx="18" cy="18" r="2.3"/><path d="m8.1 10.9 7.8-3.8M8.1 13.1l7.8 3.8"/>'
  };

  function icon(name, extra) {
    const p = iconPaths[name] || iconPaths.spark;
    return `<svg class="icon ${extra || ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${p}</svg>`;
  }

  /* ---------------------------------------------------------
     Xiao He — the journey's apprentice guide. Drawn for this
     project as a friendly, contemporary illustration, not a
     mascot copied from anywhere.
     --------------------------------------------------------- */
  function guide(mood) {
    const eyes =
      mood === "think"
        ? '<path d="M60 85c3-2 6-2 9 0" stroke="#263C35" stroke-width="2.4" stroke-linecap="round"/><path d="M89 85c3-2 6-2 9 0" stroke="#263C35" stroke-width="2.4" stroke-linecap="round"/>'
        : '<path d="M60 84c3.2 4 7.5 4 10.7 0" stroke="#263C35" stroke-width="2.6" stroke-linecap="round"/><path d="M87.3 84c3.2 4 7.5 4 10.7 0" stroke="#263C35" stroke-width="2.6" stroke-linecap="round"/>';
    const mouth =
      mood === "proud"
        ? '<path d="M71 102c6 7 14 7 20 0" stroke="#8E4037" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
        : mood === "think"
          ? '<path d="M74 104c4 1.8 8 1.8 12 0" stroke="#8E4037" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
          : '<path d="M72 102c5 5 12 5 17 0" stroke="#8E4037" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
    return svg(
      "0 0 170 180",
      '<circle cx="86" cy="91" r="72" fill="#F2E8D6"/>' +
        '<circle cx="86" cy="91" r="61" fill="none" stroke="#C4A66A" stroke-width="1" stroke-dasharray="2 7" opacity=".7"/>' +
        '<path d="M18 139c15-11 31-11 46 0 12 9 25 12 40 8" fill="none" stroke="#D7C7AA" stroke-width="1.4" opacity=".8"/>' +
        '<path d="M137 37c9-6 18-3 22 5-9 5-17 4-22-5Z" fill="#8FA898"/>' +
        '<path d="M137 37c6 1 11 4 15 9" fill="none" stroke="#52796F" stroke-width="1.2"/>' +
        '<path d="M30 149c0-25 18-42 42-47l14-2 15 2c24 6 41 22 41 47v15H30Z" fill="#52796F"/>' +
        '<path d="M60 105c8 14 44 14 52 0l-7-11H67Z" fill="#F7F5EF"/>' +
        '<path d="M68 109c5 16 6 30 3 47M102 109c-5 15-6 29-3 46" fill="none" stroke="#3D5B52" stroke-width="2"/>' +
        '<path d="M62 147c12 8 34 8 47 0l5 17H57Z" fill="#E8D9BE" opacity=".9"/>' +
        '<path d="M55 122c-12 12-16 27-15 42M118 122c12 12 16 27 15 42" fill="none" stroke="#263C35" stroke-width="1.4" opacity=".22"/>' +
        '<circle cx="85" cy="77" r="35" fill="#EBC6A3"/>' +
        '<path d="M50 75c2-26 17-38 36-38 20 0 35 13 36 37-12-7-17-16-20-26-8 10-23 17-52 27Z" fill="#263C35"/>' +
        '<circle cx="87" cy="35" r="13" fill="#263C35"/>' +
        '<circle cx="94" cy="30" r="8" fill="#35554C"/>' +
        '<path d="M97 23c8-3 15 1 18 8" fill="none" stroke="#C4A66A" stroke-width="2.4" stroke-linecap="round"/>' +
        '<circle cx="50" cy="86" r="6" fill="#EBC6A3"/>' +
        '<path d="M46 98c2 14 10 24 22 30" fill="none" stroke="#D6A984" stroke-width="1.2" opacity=".5"/>' +
        eyes +
        '<circle cx="60" cy="95" r="4.6" fill="#E7A38F" opacity=".55"/>' +
        '<circle cx="111" cy="95" r="4.6" fill="#E7A38F" opacity=".55"/>' +
        '<path d="M85 88c-1.2 3-2 5 1 6" fill="none" stroke="#C58E6A" stroke-width="1.8" stroke-linecap="round"/>' +
        mouth +
        '<path d="M53 112c6 2 12 2 18-1M99 111c6 3 12 3 18 1" fill="none" stroke="#D6A984" stroke-width="1.1" opacity=".55"/>' +
        '<path d="M66 126c2-4 6-5 9-3 4 2 4 7 1 10-4 4-10 2-11-3" fill="#E7B78F" opacity=".85"/>' +
        '<path d="M105 138c5-3 10-1 11 4 1 5-4 8-8 6-4-1-6-6-3-10Z" fill="#E7B78F" opacity=".85"/>' +
        '<path d="M105 136c1-1 2-3 1-4M110 136c1-2 2-3 4-4" stroke="#C58E6A" stroke-width="1.5" stroke-linecap="round"/>' +
        '<path d="M112 118c7 4 11 9 12 16" fill="none" stroke="#C4A66A" stroke-width="2" stroke-linecap="round"/>' +
        '<circle cx="125" cy="135" r="3" fill="#B94B40"/>' +
        '<path d="M140 82c6-6 12-6 18-1M143 92c7-3 12-1 15 4" fill="none" stroke="#B7C8BC" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>',
      "guide-art"
    );
  }

  /* ---------------------------------------------------------
     Live bowl for the seasonal kitchen. Ingredients are drawn
     from their real shapes so the bowl changes as you choose.
     --------------------------------------------------------- */
  function bowlIngredient(id, x, y, scale) {
    const s = scale || 1;
    const g = (inner) =>
      '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
      inner +
      "</g>";
    switch (id) {
      case "goji":
        return g(
          '<g fill="#B94B40"><ellipse cx="-8" cy="2" rx="9" ry="5.5" transform="rotate(-18 -8 2)"/><ellipse cx="5" cy="-3" rx="8" ry="5" transform="rotate(12 5 -3)"/><ellipse cx="14" cy="4" rx="7" ry="4.5" transform="rotate(-8 14 4)"/></g>' +
            '<path d="M-6-4c-3-5-1-8 2-9M7-7c2-4 5-5 7-3" fill="none" stroke="#52796F" stroke-width="1.4" stroke-linecap="round"/>' +
            '<circle cx="-11" cy="-1" r="1.2" fill="#F7E8DC" opacity=".7"/>'
        );
      case "jujube":
        return g(
          '<ellipse cx="0" cy="0" rx="15" ry="9.5" fill="#8E3B35" transform="rotate(-10)"/>' +
            '<ellipse cx="-4" cy="-2" rx="9" ry="4.2" fill="#B94B40" opacity=".6" transform="rotate(-10)"/>' +
            '<path d="M-12-7c2-3 5-3 7-1M11 3c2 1 3 3 2 5" fill="none" stroke="#6F2E2B" stroke-width="1.2" stroke-linecap="round"/>' +
            '<ellipse cx="-6" cy="-4" rx="2.2" ry="1" fill="#E7C8A8" opacity=".5"/>'
        );
      case "yam":
        return g(
          '<path d="M-17 4c-2-9 5-15 14-14 10 1 16 4 16 10 0 7-9 11-18 10-6-.5-11-2-12-6Z" fill="#E7D3B0"/>' +
            '<path d="M-10-5c3-4 13-4 18-1" fill="none" stroke="#C4A66A" stroke-width="1.3" opacity=".8"/>' +
            '<ellipse cx="-4" cy="5" rx="4" ry="2.6" fill="#F7EEDC" opacity=".8"/>'
        );
      case "lotus":
        return g(
          '<circle cx="0" cy="0" r="13" fill="#E8D7B9"/><circle cx="0" cy="0" r="9" fill="#F4E8D3"/>' +
            '<circle cx="-3.5" cy="-3" r="2.1" fill="#BFA97F"/><circle cx="3.5" cy="-3" r="2.1" fill="#BFA97F"/><circle cx="-3.5" cy="3" r="2.1" fill="#BFA97F"/><circle cx="3.5" cy="3" r="2.1" fill="#BFA97F"/>' +
            '<circle cx="0" cy="0" r="1.4" fill="#BFA97F"/>'
        );
      case "lily":
        return g(
          '<path d="M0 9C-12 5-15-3-9-10-1-7 2-4 0 9Z" fill="#F4EBDD"/><path d="M0 9C12 5 15-3 9-10 1-7-2-4 0 9Z" fill="#EADFCB"/>' +
            '<path d="M0 10C-5 2-3-5 0-9 3-5 5 2 0 10Z" fill="#FFF9EE"/>' +
            '<path d="M0 8v5" stroke="#C4A66A" stroke-width="1.2"/>'
        );
      case "ginger":
        return g(
          '<path d="M-13-3c-3-8 4-13 10-9 4 3 6 1 8-2 4-4 10 1 9 6-1 4-4 5-5 8 2 4-2 8-7 6-3-1-4-3-7-2-5 1-7-3-8-7Z" fill="#C9A56B"/>' +
            '<path d="M-8-5c2-3 5-3 8 0M4 6c2-1 4-1 5 1" fill="none" stroke="#A9834E" stroke-width="1.2" stroke-linecap="round"/>' +
            '<ellipse cx="-4" cy="-4" rx="3.4" ry="1.5" fill="#E7D0A4" opacity=".7"/>'
        );
      default:
        return "";
    }
  }

  function kitchenBowl(options) {
    const opts = options || {};
    const ingredientIds = Array.isArray(opts.ingredients) ? opts.ingredients : [];
    const method = opts.method || "congee";
    const season = opts.season || "spring";
    const tints = {
      spring: ["#EAF0E6", "#C9D8C6", "#8FA898"],
      summer: ["#F2EEDC", "#E3D2A6", "#C4A66A"],
      autumn: ["#F4E9DB", "#E0C6A5", "#B98A5D"],
      winter: ["#E9EFEB", "#C8D5CD", "#52796F"]
    };
    const tint = tints[season] || tints.spring;
    const steam =
      '<g class="kitchen-steam" fill="none" stroke="#C4A66A" stroke-width="2" stroke-linecap="round" opacity=".55">' +
      '<path d="M145 86c-8-10 8-13 0-24"/><path d="M174 80c-8-10 8-13 0-24"/><path d="M203 86c-8-10 8-13 0-24"/>' +
      "</g>";
    const cup =
      '<path d="M126 125h108c-4 38-25 58-54 58s-50-20-54-58Z" fill="#FFFFFF" stroke="#52796F" stroke-width="2.4"/>' +
      '<ellipse cx="180" cy="125" rx="54" ry="15" fill="#F4EBDD" stroke="#52796F" stroke-width="2.4"/>' +
      '<ellipse cx="180" cy="125" rx="45" ry="10" fill="' +
      (method === "tea" ? "#C98B55" : method === "soup" ? "#D8B57B" : "#EFE2C6") +
      '"/>' +
      '<path d="M126 158c22 10 86 10 108 0" fill="none" stroke="#C4A66A" stroke-width="1.2" opacity=".6"/>' +
      '<path d="M238 135c19-2 28 7 22 20-4 10-14 12-24 6" fill="none" stroke="#52796F" stroke-width="5" stroke-linecap="round"/>';
    const surface =
      method === "tea"
        ? '<ellipse cx="180" cy="125" rx="45" ry="10" fill="#C98B55" opacity=".92"/><ellipse cx="180" cy="122" rx="34" ry="5" fill="#E2B57B" opacity=".55"/>'
        : "";
    const placements = [
      [158, 116, 0.95],
      [185, 112, 1],
      [211, 121, 1.05],
      [177, 130, 0.85]
    ];
    const toppings = ingredientIds
      .slice(0, 4)
      .map((id, i) => bowlIngredient(id, placements[i][0], placements[i][1], placements[i][2]))
      .join("");
    return svg(
      "0 0 360 260",
      '<rect width="360" height="260" rx="28" fill="' +
        tint[0] +
        '"/>' +
        '<circle cx="180" cy="112" r="96" fill="#FFFFFF" opacity=".34"/>' +
        '<circle cx="180" cy="112" r="74" fill="none" stroke="' +
        tint[1] +
        '" stroke-width="1" stroke-dasharray="2 8"/>' +
        '<path d="M29 203c58-17 117-15 169-2 47 12 86 8 133-4" fill="none" stroke="' +
        tint[2] +
        '" stroke-width="1.4" opacity=".5"/>' +
        '<path d="M60 225c72-13 147-13 240 0" fill="none" stroke="#D8C8AE" stroke-width="10" stroke-linecap="round"/>' +
        steam +
        cup +
        surface +
        toppings +
        '<g opacity=".9"><path d="M58 63c8-14 22-14 29 0" fill="none" stroke="' +
        tint[2] +
        '" stroke-width="1.4"/><path d="M276 55c9-11 20-10 26 2" fill="none" stroke="' +
        tint[2] +
        '" stroke-width="1.4"/></g>' +
        (ingredientIds.length
          ? '<g transform="translate(270 202)"><rect x="-16" y="-16" width="32" height="32" rx="5" fill="#B94B40"/><text x="0" y="6" text-anchor="middle" font-family="serif" font-size="18" fill="#F7F5EF">味</text></g>'
          : ""),
      "kitchen-bowl-art"
    );
  }

  return {
    hero,
    ingredient,
    season,
    theme,
    journeyCover,
    experience,
    badge,
    mapScenery,
    sealMark,
    guide,
    kitchenBowl,
    icon,
    sparkle
  };
})();
