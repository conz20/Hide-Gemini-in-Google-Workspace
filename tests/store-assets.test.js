"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

test("Chrome Web Store promotional artwork is self-contained and correctly sized", () => {
  const source = fs.readFileSync(path.join(__dirname, "..", "store-assets", "promo.svg"), "utf8");
  assert.match(source, /<svg[^>]*width="440"[^>]*height="280"[^>]*viewBox="0 0 440 280"/);
  assert.match(source, /id="shield"/);
  assert.match(source, /id="shieldFace"/);
  assert.match(source, /stroke="#ffffff"/);
  assert.doesNotMatch(source, /<(?:script|image|foreignObject)\b|\shref=/i);
});
