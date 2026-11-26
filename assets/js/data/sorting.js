/* =========================================================
   食养知味 · Harvest sorting
   A tap-based classification game. The categories follow the
   edible part of each ingredient and do not make health claims.
   ========================================================= */

window.AppData = window.AppData || {};

AppData.sorting = {
  categories: [
    { id: "fruit", mark: "果", nameKey: "sorting.fruit", hintKey: "sorting.fruitHint" },
    { id: "root", mark: "根", nameKey: "sorting.root", hintKey: "sorting.rootHint" },
    { id: "seed", mark: "种", nameKey: "sorting.seed", hintKey: "sorting.seedHint" },
    { id: "bulb", mark: "瓣", nameKey: "sorting.bulb", hintKey: "sorting.bulbHint" }
  ],
  items: [
    { id: "goji", category: "fruit" },
    { id: "jujube", category: "fruit" },
    { id: "yam", category: "root" },
    { id: "lotus", category: "seed" },
    { id: "lily", category: "bulb" },
    { id: "ginger", category: "root" }
  ]
};

window.Sorting = (function () {
  "use strict";

  var data = AppData.sorting;
  var itemMap = {};
  data.items.forEach(function (item) {
    itemMap[item.id] = item;
  });

  function categoryById(id) {
    for (var i = 0; i < data.categories.length; i += 1) {
      if (data.categories[i].id === id) return data.categories[i];
    }
    return null;
  }

  function itemById(id) {
    return itemMap[id] || null;
  }

  function ingredient(id) {
    var all = (window.AppData && AppData.ingredients) || [];
    for (var i = 0; i < all.length; i += 1) {
      if (all[i].id === id) return all[i];
    }
    return null;
  }

  function placedIds(state) {
    var sorting = state && state.progress && state.progress.sorting;
    var placed = (sorting && sorting.placed) || {};
    return data.items
      .map(function (item) {
        return item.id;
      })
      .filter(function (id) {
        return !!placed[id];
      });
  }

  function isComplete(state) {
    return placedIds(state).length === data.items.length;
  }

  function remaining(state) {
    var sorting = state && state.progress && state.progress.sorting;
    var placed = (sorting && sorting.placed) || {};
    return data.items.filter(function (item) {
      return !placed[item.id];
    });
  }

  function reset(state) {
    if (!state || !state.progress || !state.progress.sorting) return false;
    state.progress.sorting.placed = {};
    state.progress.sorting.completed = false;
    return true;
  }

  return {
    categories: data.categories,
    items: data.items,
    categoryById: categoryById,
    itemById: itemById,
    ingredient: ingredient,
    placedIds: placedIds,
    remaining: remaining,
    isComplete: isComplete,
    reset: reset
  };
})();
