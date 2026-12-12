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
test("deduplicates ancestor IDs and resolves matching ARIA references in one lookup", () => {
  const vm = require("node:vm");
  let queryCount = 0;
  let receivedSelector = "";
  const escapedIds = [];
  const labelledCandidate = { kind: "labelled" };
  const describedCandidate = { kind: "described" };
  const sandbox = {
    Node: { ELEMENT_NODE: 1 },
    CSS: {
      escape(value) {
        const escaped = String(value).replace(/[^a-zA-Z0-9_-]/g, (character) => "\\" + character);
        escapedIds.push(escaped);
        return escaped;
      }
    },
    document: {
      querySelectorAll(selector) {
        queryCount += 1;
        receivedSelector = selector;
        return [labelledCandidate, describedCandidate];
      }
    }
  };
  const addLabelledCandidates = vm.runInNewContext(
    labelledCandidateLookup + "\\naddLabelledCandidates",
    sandbox
  );
  const parent = { id: "outer:wrapper", parentElement: null };
  const label = { nodeType: 1, id: "target-label", parentElement: parent };
  const roots = new Set();

  addLabelledCandidates(label, roots);

  const expectedSelector = escapedIds.flatMap((id) => [
    `[aria-labelledby~=${id}]`,
    `[aria-describedby~=${id}]`
  ]).join(", ");
  assert.deepEqual(escapedIds, ["target-label", "outer\\:wrapper"]);
  assert.equal(queryCount, 1);
  assert.equal(receivedSelector, expectedSelector);
  assert.deepEqual(Array.from(roots), [labelledCandidate, describedCandidate]);
});
