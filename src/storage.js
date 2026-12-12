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
    const defaultFeatures = isRecord(base.features) ? base.features : {};
    const savedFeatures = isRecord(stored.features) ? stored.features : {};
    const features = Object.assign({}, defaultFeatures, savedFeatures);
    // The former shoppingTryOn switch also controlled Search. Preserve an existing
    // user's choice when introducing the new independent Search control.
    if (Object.prototype.hasOwnProperty.call(defaultFeatures, "searchTryOn") &&
        !Object.prototype.hasOwnProperty.call(savedFeatures, "searchTryOn") &&
        Object.prototype.hasOwnProperty.call(savedFeatures, "shoppingTryOn")) {
      features.searchTryOn = savedFeatures.shoppingTryOn !== false;
    }
    return Object.assign({}, base, stored, {
      features,
      services: Object.assign({}, isRecord(base.services) ? base.services : {}, isRecord(stored.services) ? stored.services : {})
    });
  }

  const api = Object.freeze({ getStorageArea, mergeSettings });
  root.HideGeminiStorage = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(globalThis);
