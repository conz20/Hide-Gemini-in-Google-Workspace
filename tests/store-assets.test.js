"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

test("Chrome Web Store promotional artwork is self-contained and correctly sized", () => {
  const source = fs.readFileSync(path.join(__dirname, "..", "store-assets", "promo.svg"), "utf8");
  assert.match(source, /<svg[^>]*width="440"[^>]*height="280"[^>]*viewBox="0 0 440 280"/);
  for (const [monogram, product] of [["GM", "Gmail"], ["DR", "Google Drive"], ["DC", "Google Docs"], ["SH", "Google Sheets"], ["MT", "Google Meet"], ["YT", "YouTube"]]) {
    assert.ok(source.includes(">" + monogram + "</text>"), "Promotional artwork must show a neutral " + product + " monogram.");
    assert.ok(source.includes(">" + product + "</text>"), "Promotional artwork must show the " + product + " name.");
  }
  assert.match(source, /fill="#176b5b"/, "The promo should use the extension's own teal on-state switch.");
  assert.match(source, /fill="#e8f1ee"/, "The badges should use the extension's warm-neutral palette.");
  assert.doesNotMatch(source, /#1a73e8|#ea4335|#4285f4|#0f9d58|#ff0033|<path\b|<polygon\b|<(?:script|image|foreignObject)\b|\shref=/i,
    "The promo must not contain Google-style product marks, brand colors or remote content.");
});
