"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const popupScript = fs.readFileSync(path.join(root, "popup.js"), "utf8");

function getIconMappings() {
  const start = popupScript.indexOf("const SERVICE_ICON_FILES = {");
  const end = popupScript.indexOf("\n};", start);
  assert.ok(start >= 0 && end > start, "Popup must define local service icon mappings.");
  return [...popupScript.slice(start, end).matchAll(/^\s*([A-Za-z][A-Za-z0-9]*):\s*"([^"]+)",?$/gm)]
    .map((match) => ({ id: match[1], file: match[2] }));
}

test("all bundled SVG service artwork uses explicit colours, never black or currentColor", () => {
  const iconDirectory = path.join(__dirname, "..", "assets", "service-icons");
  const svgFiles = fs.readdirSync(iconDirectory).filter((file) => file.endsWith(".svg"));
  assert.ok(svgFiles.length > 0, "expected bundled SVG service artwork");

  for (const file of svgFiles) {
    const svg = fs.readFileSync(path.join(iconDirectory, file), "utf8");
    assert.doesNotMatch(svg, /fill\s*=\s*["']currentColor["']/i, file + " must not inherit currentColor");
    assert.doesNotMatch(svg, /fill\s*=\s*["'](?:#000(?:000)?|black)["']/i, file + " must not render as black");
  }
});

test("all mapped Google product icons are bundled locally and have safe SVG content", () => {
  const mappings = getIconMappings();
  assert.ok(mappings.length >= 25, "Include the verified product logos available for the service list.");
  assert.equal(new Set(mappings.map((entry) => entry.id)).size, mappings.length,
    "Each service can map to only one icon.");

  for (const entry of mappings) {
    assert.match(entry.file, /^[a-z0-9-]+\.svg$/,
      "Icons must use safe, simple local filenames.");
    const iconPath = path.join(root, "assets", "service-icons", entry.file);
    assert.ok(fs.existsSync(iconPath), "Missing local icon for " + entry.id + ": " + entry.file);
    const svg = fs.readFileSync(iconPath, "utf8");
    assert.match(svg, /^\s*(?:<\?xml[^>]*>\s*)?<svg\b/i, "Icon must be an SVG document: " + entry.file);
    assert.doesNotMatch(svg, /<script\b|<foreignObject\b|<iframe\b/i,
      "Bundled service icons must not execute embedded code: " + entry.file);
    assert.doesNotMatch(svg, /(?:href|xlink:href)\s*=\s*["']https?:\/\//i,
      "Bundled service icons must not load remote resources: " + entry.file);
  }
});

test("each service row uses its matching local product image or an explicit neutral fallback", () => {
  assert.match(popupScript, /function makeServiceIcon\(id\)/);
  assert.match(popupScript, /SERVICE_ICON_FILES\[id\]/);
  assert.match(popupScript, /icon\.src = "assets\/service-icons\/" \+ file/);
  assert.match(popupScript, /service-icon-fallback/);
  assert.match(popupScript, /copy\.append\(makeServiceIcon\(id\)\)/);
  assert.doesNotMatch(popupScript, /SERVICE_MONOGRAMS|makeServiceMonogram/);
});

test("the extension documents the source and licence for bundled product artwork", () => {
  const notices = path.join(root, "THIRD_PARTY_NOTICES", "THESVG-MIT-LICENSE.txt");
  const cc0Notice = path.join(root, "THIRD_PARTY_NOTICES", "GILBARBARA-LOGOS-CC0.txt");
  const sourceNotes = path.join(root, "assets", "service-icons", "README.md");
  assert.ok(fs.existsSync(notices), "Include the upstream MIT licence text.");
  assert.ok(fs.existsSync(cc0Notice), "Include the CC0 source licence.");
  assert.ok(fs.existsSync(sourceNotes), "Document icon sources, scope and ownership.");
  const noticeText = fs.readFileSync(notices, "utf8");
  const sourceText = fs.readFileSync(sourceNotes, "utf8");
  assert.match(noticeText, /MIT License/);
  assert.match(noticeText, /Copyright \(c\) 2025 thesvg\.org/);
  assert.match(sourceText, /glincker\/thesvg/);
  assert.match(sourceText, /Google LLC/);
});
