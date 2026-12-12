"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

test("Chrome Web Store promotional artwork is self-contained and correctly sized", () => {
  const source = fs.readFileSync(path.join(__dirname, "..", "store-assets", "promo.svg"), "utf8");
  assert.match(source, /<svg[^>]*width="440"[^>]*height="280"[^>]*viewBox="0 0 440 280"/);
  for (const product of ["Gmail", "Google Drive", "Google Docs", "Google Sheets", "Google Meet", "YouTube"]) {
    assert.ok(source.includes(">" + product + "</text>"), "Promotional artwork must show the real " + product + " product mark and name.");
  }
  assert.match(source, /fill="#1a73e8"/, "The promo should show the same simple blue on-state switch as the extension.");
  assert.doesNotMatch(source, /<(?:script|image|foreignObject)\b|\shref=/i);
});
