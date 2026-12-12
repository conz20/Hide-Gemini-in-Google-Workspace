"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");

test("README does not restore the removed More navigation dropdown", () => {
  const readme = read("README.md");
  assert.doesNotMatch(readme, /<div align="right">\\s*<details>\\s*<summary>More<\\/summary>/);
  assert.doesNotMatch(readme, /<summary>More<\\/summary>/);
});

test("README does not repeat core document links in a More dropdown list", () => {
  const readme = read("README.md");
  for (const label of ["Contributing", "Security", "Licensing", "Code of Conduct"]) {
    assert.doesNotMatch(readme, new RegExp("^- \\[" + label + "\\]\\(", "m"));
  }
});

test("linked contributor, security, licensing and conduct documents exist", () => {
  for (const name of ["CONTRIBUTING.md", "SECURITY.md", "LICENSING.md", "CODE_OF_CONDUCT.md"]) {
    assert.ok(fs.statSync(path.join(root, name)).isFile(), name + " must exist at the repository root.");
  }
});

test("licensing status does not claim an open-source licence exists", () => {
  const licensing = read("LICENSING.md");
  assert.match(licensing, /No software licence has been selected/);
  assert.match(licensing, /it is a notice, not a software licence/i);
  assert.match(read("README.md"), /has not been assigned an open-source software licence/i);
});

test("contributor guidance links the code of conduct and licensing status", () => {
  const contributing = read("CONTRIBUTING.md");
  assert.match(contributing, /\[Code of Conduct\]\(CODE_OF_CONDUCT\.md\)/);
  assert.match(contributing, /\[licensing status\]\(LICENSING\.md\)/);
});
