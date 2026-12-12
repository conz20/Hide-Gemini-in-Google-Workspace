"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { getStorageArea, mergeSettings } = require("../src/storage");

test("uses sync storage when the browser provides it", () => {
  const sync = { get() {}, set() {} };
  const local = { get() {}, set() {} };
  assert.deepEqual(getStorageArea({ storage: { sync, local } }), {
    area: sync,
    name: "sync"
  });
});

test("falls back to local storage when sync storage is unavailable", () => {
  const local = { get() {}, set() {} };
  assert.deepEqual(getStorageArea({ storage: { local } }), {
    area: local,
    name: "local"
  });
});

test("falls back to local storage when sync storage methods are incomplete", () => {
  const local = { get() {}, set() {} };
  assert.deepEqual(getStorageArea({
    storage: { sync: { get() {} }, local }
  }), {
    area: local,
    name: "local"
  });
});

test("reports unavailable storage safely", () => {
  assert.equal(getStorageArea(undefined), null);
  assert.equal(getStorageArea({ storage: {} }), null);
});

test("merges partial saved settings with defaults without mutating the defaults", () => {
  const defaults = {
    globalGemini: true,
    features: { compose: true, overview: true },
    services: { gmail: true, search: true }
  };
  const result = mergeSettings({
    features: { compose: false },
    services: { gmail: false },
    customPreference: "preserved"
  }, defaults);

  assert.deepEqual(result, {
    globalGemini: true,
    features: { compose: false, overview: true },
    services: { gmail: false, search: true },
    customPreference: "preserved"
  });
  assert.deepEqual(defaults, {
    globalGemini: true,
    features: { compose: true, overview: true },
    services: { gmail: true, search: true }
  });
});

test("recovers safely when saved feature or service maps are null", () => {
  const defaults = {
    globalGemini: true,
    features: { compose: true },
    services: { gmail: true }
  };

  assert.deepEqual(mergeSettings({ features: null, services: null }, defaults), defaults);
});

test("ignores malformed array values for feature and service maps", () => {
  const defaults = {
    features: { compose: true },
    services: { gmail: true }
  };

  assert.deepEqual(mergeSettings({ features: ["compose"], services: ["gmail"] }, defaults), defaults);
});

test("uses defaults when the saved settings value is not a plain object", () => {
  const defaults = {
    globalGemini: true,
    features: { compose: true },
    services: { gmail: true }
  };

  assert.deepEqual(mergeSettings(null, defaults), defaults);
  assert.deepEqual(mergeSettings(["invalid"], defaults), defaults);
});


test("migrates the old Search and Shopping virtual try-on preference into the new Search switch", () => {
  const defaults = { features: { searchTryOn: true, shoppingTryOn: true }, services: {} };
  assert.deepEqual(mergeSettings({ features: { shoppingTryOn: false } }, defaults).features, {
    searchTryOn: false,
    shoppingTryOn: false
  });
  assert.deepEqual(mergeSettings({ features: { shoppingTryOn: true } }, defaults).features, {
    searchTryOn: true,
    shoppingTryOn: true
  });
});

test("keeps Search and Shopping virtual try-on switches independent after migration", () => {
  const result = mergeSettings({
    features: { shoppingTryOn: false, searchTryOn: true }
  }, { features: { searchTryOn: true, shoppingTryOn: true }, services: {} });
  assert.deepEqual(result.features, { searchTryOn: true, shoppingTryOn: false });
});
