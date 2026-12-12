"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");

test("README ends with a right-aligned More dropdown", () => {
  const readme = read("README.md");
  assert.match(readme, /<div align="right">\s*<details>\s*<summary>More<\/summary>/);
  assert.ok(readme.trimEnd().endsWith("</div>"), "The More dropdown must be the final README element.");
});

test("README lists the core repository documents in the requested order", () => {
  const readme = read("README.md");
  const labels = ["Contributing", "Security", "Licensing", "Code of Conduct"];
  const positions = labels.map((label) => readme.lastIndexOf("- [" + label + "]"));
  assert.ok(positions.every((position) => position >= 0), "Every core document must be linked from the More dropdown.");
  assert.deepEqual([...positions].sort((a, b) => a - b), positions, "The document links must appear in the agreed order.");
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
