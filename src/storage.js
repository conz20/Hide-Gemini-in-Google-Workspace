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

  const api = Object.freeze({ getStorageArea });
  root.HideGeminiStorage = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(globalThis);
