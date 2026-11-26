/* =========================================================
   食养知味 · Traveller identity and Taste Passport
   The visitor is the protagonist. Xiao He is the companion.
   Roles change the storytelling voice, never the score or rules.
   ========================================================= */

window.AppData = window.AppData || {};

AppData.player = {
  defaultRole: "wanderer",
  roles: [
    {
      id: "wanderer",
      mark: "行",
      icon: "leaf",
      nameKey: "player.roleWandererName",
      descKey: "player.roleWandererDesc",
      palette: ["#52796f", "#c4a66a"]
    },
    {
      id: "archivist",
      mark: "记",
      icon: "book",
      nameKey: "player.roleArchivistName",
      descKey: "player.roleArchivistDesc",
      palette: ["#b94b40", "#c4a66a"]
    },
    {
      id: "envoy",
      mark: "译",
      icon: "globe",
      nameKey: "player.roleEnvoyName",
      descKey: "player.roleEnvoyDesc",
      palette: ["#263c35", "#c4a66a"]
    }
  ],
  relics: [
    {
      missionId: "ingredients",
      mark: "谱",
      icon: "leaf",
      nameKey: "relic.ingredients"
    },
    {
      missionId: "solar",
      mark: "候",
      icon: "sun",
      nameKey: "relic.solar"
    },
    {
      missionId: "culture",
      mark: "养",
      icon: "bowl",
      nameKey: "relic.culture"
    },
    {
      missionId: "challenge",
      mark: "宴",
      icon: "trophy",
      nameKey: "relic.challenge"
    }
  ]
};

window.Player = (function () {
  "use strict";

  var data = AppData.player;

  function roleById(id) {
    for (var i = 0; i < data.roles.length; i += 1) {
      if (data.roles[i].id === id) return data.roles[i];
    }
    return null;
  }

  function defaultRole() {
    return roleById(data.defaultRole) || data.roles[0];
  }

  function currentRole(state) {
    var id = state && state.playerRole;
    return roleById(id) || defaultRole();
  }

  function roleName(role) {
    if (!role) return "";
    return window.I18n ? I18n.t(role.nameKey) : role.id;
  }

  function relicById(missionId) {
    for (var i = 0; i < data.relics.length; i += 1) {
      if (data.relics[i].missionId === missionId) return data.relics[i];
    }
    return null;
  }

  function relicStates(state) {
    return data.relics.map(function (relic) {
      var earned = false;
      try {
        earned = !!window.Scoring && Scoring.missionComplete(state, relic.missionId);
      } catch (error) {
        earned = false;
      }
      return {
        data: relic,
        earned: earned,
        name: window.I18n ? I18n.t(relic.nameKey) : relic.mark
      };
    });
  }

  function relicCount(state) {
    return relicStates(state).filter(function (item) {
      return item.earned;
    }).length;
  }

  return {
    roles: data.roles,
    relics: data.relics,
    roleById: roleById,
    defaultRole: defaultRole,
    currentRole: currentRole,
    roleName: roleName,
    relicById: relicById,
    relicStates: relicStates,
    relicCount: relicCount
  };
})();
