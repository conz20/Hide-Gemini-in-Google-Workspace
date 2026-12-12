"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { inlineServiceIcons } = require("../scripts/capture-store-assets");

test("Chrome Web Store promotional artwork uses the real local product images", () => {
  const root = path.join(__dirname, "..");
  const source = fs.readFileSync(path.join(root, "store-assets", "promo.svg"), "utf8");
  const iconDirectory = path.join(root, "assets", "service-icons");
  const products = [
    ["gmail-2026.svg", "Gmail"],
    ["drive-2026.svg", "Google Drive"],
    ["docs-2026.svg", "Google Docs"],
    ["sheets-2026.svg", "Google Sheets"],
    ["meet-2026.svg", "Google Meet"],
    ["youtube.svg", "YouTube"]
  ];

  assert.match(source, /<svg[^>]*width="440"[^>]*height="280"[^>]*viewBox="0 0 440 280"/);
  for (const [file, product] of products) {
    assert.ok(source.includes('data-service-icon="' + file + '"'),
      "Promotional artwork must request the real " + product + " image.");
    assert.ok(fs.existsSync(path.join(iconDirectory, file)),
      "The local " + product + " SVG must exist.");
    assert.ok(source.includes(">" + product + "</text>"),
      "Promotional artwork must show the " + product + " name.");
  }

  const rendered = inlineServiceIcons(source, iconDirectory);
  const embeddedIcons = rendered.match(/<svg x="\d+" y="\d+" width="24" height="24"/g) || [];
  assert.equal(embeddedIcons.length, 6, "All six product icons must be embedded in the promo.");
  assert.doesNotMatch(rendered, /data-service-icon=|>(?:GM|DR|DC|SH|MT|YT)<\/text>/,
    "The final promo must not contain placeholders or old monogram badges.");

  for (const [file, product] of products) {
    const icon = fs.readFileSync(path.join(iconDirectory, file), "utf8");
    const firstPath = icon.match(/<path\b[^>]*\sd="([^"]+)"/);
    assert.ok(firstPath, product + " source must contain actual vector artwork.");
    assert.ok(rendered.includes('d="' + firstPath[1] + '"'),
      "The final promo must embed the actual " + product + " vector path.");
  }

  const ids = [...rendered.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(ids.length, new Set(ids).size, "Embedded product SVG IDs must be unique.");
  assert.match(rendered, /fill="#176b5b"/, "The promo should retain the extension's teal switches.");
  assert.match(rendered, /fill="#f7f6f2"/, "The promo should retain the extension's warm-neutral background.");
  assert.doesNotMatch(rendered, /<(?:script|image|foreignObject)\b|\shref=/i,
    "The final promo must remain self-contained and must not load remote content.");
});
