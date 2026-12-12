"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const script = fs.readFileSync(path.join(root, "popup.js"), "utf8");
const popup = fs.readFileSync(path.join(root, "popup.html"), "utf8");
const options = fs.readFileSync(path.join(root, "options.html"), "utf8");
const popupStyles = fs.readFileSync(path.join(root, "popup.css"), "utf8");
const optionsStyles = fs.readFileSync(path.join(root, "options.css"), "utf8");

test("service artwork is bundled locally and disclosed as interim community artwork", () => {
  assert.match(script, /const SERVICE_ICONS = \{/);
  assert.match(script, /Interim community-sourced Simple Icons artwork; not Google-approved 2026 Workspace product assets/);
  const attribution = fs.readFileSync(path.join(root, "assets", "service-icons", "ATTRIBUTION.md"), "utf8");
  assert.match(attribution, /certified or approved copies of Google's refreshed May 2026 Google Workspace product icons/);
  assert.match(script, /function makeServiceIcon\(id\)/);
  assert.match(script, /assets\/service-icons\//);
  assert.match(script, /copy\.append\(makeServiceIcon\(id === "shared" \? "search" : id\)\)/);
  assert.match(script, /notebooklmApp:\s*"notebooklm"/);
  assert.match(script, /julesApp:\s*"googlejules"/);
  assert.match(script, /firebaseStudioApp:\s*"firebase"/);
  assert.match(popupStyles, /\.service-icon/);
  assert.doesNotMatch(script, /(?:image|icon)\.src\s*=\s*["']https?:/i);
});

test("toolbar popup stays compact and vertically scrollable", () => {
  assert.match(popupStyles, /width:\s*360px/);
  assert.match(popupStyles, /height:\s*600px/);
  assert.match(popupStyles, /\.settings-scroll[^}]*overflow-y:\s*auto/s);
  assert.match(popupStyles, /\.settings-scroll[^}]*min-height:\s*0/s);
  assert.match(popup, /class="settings-scroll"/);
  assert.doesNotMatch(popupStyles, /grid-template-columns/);
  assert.match(popupStyles, /\.product-options-content\[hidden\]/);
});

test("each product has a visible Hide all label and an accessible individual-options dropdown", () => {
  assert.match(script, /function renderProductGroup\(/);
  assert.match(script, /masterLabel\.textContent = "Hide all"/);
  assert.match(script, /className = "product-options-toggle"/);
  assert.match(script, /dropdown\.setAttribute\("aria-expanded"/);
  assert.match(script, /dropdown\.setAttribute\("aria-controls"/);
  assert.match(script, /content\.setAttribute\("role", "group"\)/);
  assert.match(script, /content\.setAttribute\("aria-labelledby", dropdown\.id\)/);
  assert.match(script, /renderFeatureRows\(content, featureIdsForProduct, isShared \? null : id\)/);
  assert.match(script, /dropdown\.addEventListener\("click"/);
  assert.match(popupStyles, /\.product-options-toggle\[aria-expanded="true"\]/);
  assert.match(popupStyles, /\.product-options-content\[hidden\]/);
});

test("Search and Shopping have separate virtual try-on toggles; Gmail and Drive retain their own controls", () => {
  assert.match(script, /search: \["overview", "aimode", "searchPersonal", "searchTryOn"\]/);
  assert.match(script, /shopping: \["shoppingTryOn"\]/);
  assert.match(script, /gmail: \["compose", "gmailInbox", "gmailVoice", "gmailSchedule"\]/);
  assert.match(script, /drive: \["drivechip", "drivemenu", "driveOverview", "driveAudio", "driveCatchup", "driveOrganize"\]/);
  assert.match(script, /group\.append\(dropdown, content\)/);
  assert.match(script, /serviceList\.append\(group\)/);
});

test("all 89 existing feature switches are assigned exactly once to a product or shared controls", () => {
  const definitionsStart = script.indexOf("const GROUPS = [");
  const definitionsEnd = script.indexOf("\n\nconst KEY", definitionsStart);
  assert.ok(definitionsStart >= 0 && definitionsEnd > definitionsStart);
  const definitions = script.slice(definitionsStart, definitionsEnd);
  const featureIds = [...definitions.matchAll(/^\s+\["([A-Za-z][A-Za-z0-9]+)",\s*"/gm)].map((match) => match[1]);

  const mappingStart = script.indexOf("const SERVICE_FEATURE_IDS = {");
  const mappingEnd = script.indexOf("\n};", mappingStart);
  assert.ok(mappingStart >= 0 && mappingEnd > mappingStart);
  const mapping = script.slice(mappingStart, mappingEnd);
  const assignedIds = [...mapping.matchAll(/"([A-Za-z][A-Za-z0-9]+)"/g)].map((match) => match[1]);

  assert.equal(featureIds.length, 89);
  assert.equal(assignedIds.length, 89);
  assert.equal(new Set(assignedIds).size, 89, "No individual feature should appear under more than one product.");
  assert.deepEqual([...assignedIds].sort(), [...featureIds].sort());
});

test("retains all 27 feature definitions without losing controls", () => {
  const start = script.indexOf("const GROUPS = [");
  const end = script.indexOf("\n\nconst KEY", start);
  const names = script.slice(start, end).match(/^  \["[^"]+", \[/gm) || [];
  assert.equal(names.length, 27);
});

test("the popup and full settings page share the same product renderer and settings storage", () => {
  assert.match(popup, /href="popup\.css"/);
  assert.match(popup, /src="popup\.js"/);
  assert.match(options, /href="popup\.css"/);
  assert.match(options, /href="options\.css"/);
  assert.match(options, /src="popup\.js"/);
  assert.match(script, /chrome\.storage\.onChanged\.addListener/);
  assert.match(script, /function syncControlsFromSettings\(\)/);
  assert.match(script, /areaName !== storageSelection\.name/);
  assert.ok(popupStyles.includes(".product-options-content[hidden]{display:none}"));
  assert.match(optionsStyles, /main\{[^}]*height:auto;[^}]*display:block;/);
});

test("product dropdowns start expanded and remain keyboard-operable", () => {
  assert.match(script, /const collapsedProducts = new Set\(\)/);
  assert.match(script, /dropdown\.setAttribute\("aria-expanded", String\(!collapsedProducts\.has\(id\)\)\)/);
  assert.match(script, /content\.hidden = collapsedProducts\.has\(id\)/);
  assert.match(script, /dropdown\.addEventListener\("click"/);
});

test("the icon map references only valid local SVG assets", () => {
  const start = script.indexOf("const SERVICE_ICONS = {");
  const end = script.indexOf("\n};", start);
  const slugs = [...new Set([...script.slice(start, end).matchAll(/:\s*"([a-z0-9-]+)"/g)].map((match) => match[1]))];
  assert.ok(slugs.length >= 20);
  for (const slug of slugs) {
    const icon = fs.readFileSync(path.join(root, "assets", "service-icons", slug + ".svg"), "utf8");
    assert.match(icon, /<svg[^>]*viewBox=/, slug + " must be a valid bundled SVG.");
    assert.match(icon, /<title>[^<]+<\/title>/, slug + " must identify its product mark.");
  }
});

test("the master Hide all switch includes every service and every individual feature", () => {
  assert.match(script, /for \(const id of featureIds\) settings\.features\[id\] = master\.checked/);
  assert.match(script, /settings\.services\[id\] = \(SERVICE_FEATURE_IDS\[id\] \|\| \[\]\)\.length \? true : master\.checked/);
  assert.match(script, /masterLabel\.textContent = "Hide all"/);
});

// Regression guard for the full-settings layout visible in the actual store screenshot.
test("individual feature labels and descriptions stack as separate readable lines", () => {
  const featureCopyRule = popupStyles.match(/\.product-options-content \.feature-copy\{([^}]*)\}/);
  assert.ok(featureCopyRule, "Feature rows need a dedicated layout rule.");
  assert.match(featureCopyRule[1], /display:\s*flex/);
  assert.match(featureCopyRule[1], /flex-direction:\s*column/, "Feature label and description must not sit side by side.");
  assert.match(featureCopyRule[1], /align-items:\s*flex-start/);
  assert.match(featureCopyRule[1], /gap:\s*[1-9]\d*px/, "A visible gap must separate the feature label and description.");
  assert.match(popupStyles, /\.product-options-content \.feature-copy small\{[^}]*line-height:/);
});

test("the extension uses its own accent palette instead of Google's brand blue", () => {
  const styles = popupStyles + "\n" + optionsStyles;
  assert.doesNotMatch(styles, /#(?:1a73e8|174ea6|f8fafd|eef3fb)\\b/i,
    "Do not reuse Google's familiar blue accents or blue-tinted surface pairing.");
  assert.match(popupStyles, /:root\\{[^}]*--accent:\\s*#[0-9a-f]{6};[^}]*--accent-deep:\\s*#[0-9a-f]{6};/i,
    "The popup stylesheet must define the extension's own documented accent colours.");
  assert.match(popupStyles, /background:\\s*var\\(--accent\\)/,
    "The switch state must use the extension accent token.");
  assert.match(popupStyles, /color:\\s*var\\(--accent-deep\\)/,
    "Links and focus states must use the extension's darker accent token.");
});
