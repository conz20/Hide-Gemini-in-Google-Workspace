"use strict";

(function installHideGeminiStorage(root) {
  function supports(area) {
    return Boolean(area &&
      typeof area.get === "function" &&
      typeof area.set === "function");
  }

  function getStorageArea(browserApi) {
    const storage = browserApi && browserApi.storage;
    if (!storage) return null;

    if (supports(storage.sync)) return { area: storage.sync, name: "sync" };
    if (supports(storage.local)) return { area: storage.local, name: "local" };
    return null;
  }

  function isRecord(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function mergeSettings(saved, defaults) {
    const base = isRecord(defaults) ? defaults : {};
    const stored = isRecord(saved) ? saved : {};
    return Object.assign({}, base, stored, {
      features: Object.assign({}, isRecord(base.features) ? base.features : {}, isRecord(stored.features) ? stored.features : {}),
      services: Object.assign({}, isRecord(base.services) ? base.services : {}, isRecord(stored.services) ? stored.services : {})
    });
  }

  const api = Object.freeze({ getStorageArea, mergeSettings });
  root.HideGeminiStorage = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(globalThis);
