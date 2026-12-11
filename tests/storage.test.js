"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { getStorageArea } = require("../src/storage");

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
