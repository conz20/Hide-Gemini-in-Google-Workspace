"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");

const manifest = JSON.parse(readFileSync(join(__dirname, "..", "manifest.json"), "utf8"));

test("uses Manifest V3 and the expected extension identity", () => {
  assert.equal(manifest.manifest_version, 3);
  assert.equal(manifest.name, "Hide Gemini in Google Workspace");
  assert.equal(manifest.version, "0.1.0");
});

test("runs only on the explicitly listed Google service sites", () => {
  const [contentScript] = manifest.content_scripts;
  assert.deepEqual(contentScript.matches, [
    "https://mail.google.com/*",
    "https://drive.google.com/*",
    "https://docs.google.com/*",
    "https://calendar.google.com/*",
    "https://meet.google.com/*",
    "https://chat.google.com/*",
    "https://keep.google.com/*",
    "https://sites.google.com/*",
    "https://forms.google.com/*",
    "https://www.google.com/",
    "https://www.google.com/search*",
    "https://www.google.com/ai*",
    "https://google.com/",
    "https://google.com/search*",
    "https://google.com/ai*",
    "https://www.google.com.au/",
    "https://www.google.com.au/search*",
    "https://www.google.com.au/ai*",
    "https://google.com.au/",
    "https://google.com.au/search*",
    "https://google.com.au/ai*",
    "https://www.youtube.com/*",
    "https://youtube.com/*",
    "https://m.youtube.com/*",
    "https://studio.youtube.com/*",
    "https://analytics.google.com/*",
    "https://ads.google.com/*",
    "https://console.cloud.google.com/*",
    "https://developers.google.com/*"
  ]);
  assert.equal(contentScript.matches.some((pattern) => pattern.includes("*://*")), false);
  assert.equal(contentScript.matches.includes("https://www.google.com/*"), false);
  assert.equal(contentScript.matches.includes("https://google.com/*"), false);
  assert.equal(contentScript.matches.includes("https://www.google.com.au/*"), false);
  assert.equal(contentScript.matches.includes("https://google.com.au/*"), false);
  assert.equal(contentScript.matches.some((pattern) => pattern.startsWith("http://")), false);
  assert.equal(contentScript.matches.every((pattern) => pattern.startsWith("https://")), true);
  assert.equal(contentScript.matches.some((pattern) => pattern.includes("://*.")), false);
});

test("does not request extra API permissions or unrestricted host access", () => {
  assert.equal(manifest.permissions, undefined);
  assert.equal(manifest.optional_permissions, undefined);
  assert.equal(manifest.host_permissions, undefined);
});

test("uses only local content files with no background worker", () => {
  const [contentScript] = manifest.content_scripts;
  assert.deepEqual(contentScript.js, ["src/gemini-matcher.js", "src/content.js"]);
  assert.deepEqual(contentScript.css, ["src/hide-gemini.css"]);
  assert.equal(contentScript.run_at, "document_idle");
  assert.equal(manifest.background, undefined);
});

test("declares no Firefox data collection", () => {
  assert.deepEqual(manifest.browser_specific_settings.gecko.data_collection_permissions.required, ["none"]);
});
