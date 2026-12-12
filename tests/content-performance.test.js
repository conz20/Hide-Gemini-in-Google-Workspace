"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");

const contentScript = readFileSync(join(__dirname, "..", "src", "content.js"), "utf8");
const lookupStart = contentScript.indexOf("  function addLabelledCandidates(node, roots) {");
const lookupEnd = contentScript.indexOf("\n  function loadSettings()", lookupStart);
assert.ok(lookupStart >= 0 && lookupEnd > lookupStart, "Labelled-candidate lookup must exist.");
const labelledCandidateLookup = contentScript.slice(lookupStart, lookupEnd);

test("resolves changed label IDs with one targeted, deduplicated selector instead of scanning every labelled element", () => {
  assert.match(labelledCandidateLookup, /const referencedIds = new Set\(\)/);
  assert.match(labelledCandidateLookup, /referencedIds\.add\(current\.id\)/);
  assert.match(labelledCandidateLookup, /CSS\.escape\(id\)/);
  assert.match(labelledCandidateLookup, /\[aria-labelledby~=\$\{escapedId\}\]/);
  assert.match(labelledCandidateLookup, /\[aria-describedby~=\$\{escapedId\}\]/);
  assert.match(labelledCandidateLookup, /document\.querySelectorAll\(selectors\.join\(", "\)\)/);
  assert.equal((labelledCandidateLookup.match(/document\.querySelectorAll\(/g) || []).length, 1);
  assert.doesNotMatch(labelledCandidateLookup, /document\.querySelectorAll\("\[aria-labelledby\], \[aria-describedby\]"\)/);
});
