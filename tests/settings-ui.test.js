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

test("Google service rows use bundled service artwork with an interim-asset disclosure", () => {
  assert.match(script, /const SERVICE_ICONS = \{/);
  assert.match(script, /Interim community-sourced Simple Icons artwork; not Google-approved 2026 Workspace product assets/);
  const attribution = fs.readFileSync(path.join(root, "assets", "service-icons", "ATTRIBUTION.md"), "utf8");
  assert.match(attribution, /certified or approved copies of Google's refreshed May 2026 Google Workspace product icons/);
  assert.match(script, /function makeServiceIcon\(id\)/);
  assert.match(script, /assets\/service-icons\//);
  assert.match(script, /copy\.append\(makeServiceIcon\(id\), textCopy\)/);
  assert.doesNotMatch(script, /function makeGroupIcon\(label\)/, "Generated letter and symbol tiles are not product logos.");
  assert.match(script, /notebooklmApp:\s*"notebooklm"/, "NotebookLM should use its own product mark.");
  assert.match(script, /julesApp:\s*"googlejules"/, "Jules should use its own product mark.");
  assert.match(script, /firebaseStudioApp:\s*"firebase"/, "Firebase Studio should use the Firebase product mark.");
  assert.match(popupStyles, /\.service-icon/);
  assert.doesNotMatch(script, /(?:image|icon)\.src\s*=\s*["']https?:/i, "Icons must be bundled locally, not loaded from a remote server.");
});

test("the toolbar popup uses a standard compact size and a single vertical scrolling list", () => {
  assert.match(popupStyles, /width:\s*360px/);
  assert.match(popupStyles, /height:\s*600px/);
  assert.match(popupStyles, /\.settings-scroll[^}]*overflow-y:\s*auto/s);
  assert.match(popupStyles, /\.settings-scroll[^}]*min-height:\s*0/s);
  assert.match(popup, /class="settings-scroll"/);
  assert.doesNotMatch(popupStyles, /grid-template-columns/);
  assert.match(popupStyles, /\.feature-group-content\[hidden\]/);
});


test("each Google product has a labelled Hide all switch and its own accessible individual-options dropdown", () => {
  assert.match(script, /function renderProductGroup\(/);
  assert.match(script, /masterLabel\.textContent = "Hide all"/);
  assert.match(script, /className = "product-options-toggle"/);
  assert.match(script, /dropdown\.setAttribute\("aria-expanded"/);
  assert.match(script, /dropdown\.setAttribute\("aria-controls"/);
  assert.match(script, /content\.setAttribute\("role", "group"\)/);
  assert.match(script, /content\.setAttribute\("aria-labelledby", dropdown\.id\)/);
  assert.match(script, /renderFeatureRows\(content, featureIdsForProduct\)/);
  assert.match(script, /dropdown\.addEventListener\("click"/);
  assert.match(popupStyles, /\.product-options-content\[hidden\]/);
  assert.match(popupStyles, /\.product-options-toggle\[aria-expanded="true"\]/);
});

test("popup and full settings page share the same group renderer and stylesheet", () => {
  assert.match(popup, /href="popup\.css"/);
  assert.match(popup, /src="popup\.js"/);
  assert.match(options, /href="popup\.css"/);
  assert.match(options, /href="options\.css"/);
  assert.match(options, /src="popup\.js"/);
  assert.match(optionsStyles, /#services,#features\{[^}]*display:flex[^}]*flex-direction:column/s);
  assert.doesNotMatch(optionsStyles, /grid-template-columns/);
  assert.ok(optionsStyles.includes(".product-options-content[hidden]{display:none}"), "The product options list must honour the collapsed state.");
});

test("product dropdowns contain feature switches directly under their matching service", () => {
  assert.match(script, /const SERVICE_FEATURE_IDS = \{/);
  assert.match(script, /search: \["overview", "aimode", "searchPersonal"\]/);
  assert.match(script, /shopping: \["shoppingTryOn"\]/);
  assert.match(script, /gmail: \["compose", "gmailInbox", "gmailVoice", "gmailSchedule"\]/);
  assert.match(script, /drive: \["drivechip", "drivemenu", "driveOverview", "driveAudio", "driveCatchup", "driveOrganize"\]/);
  assert.match(script, /serviceList\.append\(group\)/);
  assert.match(script, /group\.append\(dropdown, content\)/);
});

test("retains all 26 source groups as feature definitions", () => {
  const groupsStart = script.indexOf("const GROUPS = [");
  const groupsEnd = script.indexOf("\n\nconst KEY", groupsStart);
  assert.ok(groupsStart >= 0 && groupsEnd > groupsStart, "Feature groups must be declared.");
  const groupDeclarations = script.slice(groupsStart, groupsEnd).match(/^  \["[^"]+", \[/gm) || [];
  assert.equal(groupDeclarations.length, 26);
});

test("open popup and settings views keep their switches in sync without rebuilding focused controls", () => {
  assert.match(script, /chrome\.storage\.onChanged\.addListener/);
  assert.match(script, /function syncControlsFromSettings\(\)/);
  assert.match(script, /areaName !== storageSelection\.name/);
  const saveStart = script.indexOf("function save()");
  const saveEnd = script.indexOf("\nmaster.addEventListener", saveStart);
  assert.ok(saveStart >= 0 && saveEnd > saveStart, "Settings save callback must exist.");
  assert.doesNotMatch(script.slice(saveStart, saveEnd), /\brender\(\)/, "Saving a switch must not rebuild the complete settings UI and discard keyboard focus.");
});

test("every interim service icon referenced by the service map is bundled locally", () => {
  const mapStart = script.indexOf("const SERVICE_ICONS = {");
  const mapEnd = script.indexOf("\n};", mapStart);
  assert.ok(mapStart >= 0 && mapEnd > mapStart, "The product icon map must exist.");
  const slugs = [...new Set([...script.slice(mapStart, mapEnd).matchAll(/:\s*"([a-z0-9-]+)"/g)].map((match) => match[1]))];
  assert.ok(slugs.length >= 20, "The interface should use a broad set of real product marks.");
  for (const slug of slugs) {
    const icon = fs.readFileSync(path.join(root, "assets", "service-icons", slug + ".svg"), "utf8");
    assert.match(icon, /<svg[^>]*viewBox=/, slug + " must be a valid bundled SVG icon.");
    assert.match(icon, /<title>[^<]+<\/title>/, slug + " must identify its product mark.");
  }
});

test("all individual product option dropdowns are expanded by default", () => {
  assert.match(script, /const collapsedGroups = new Set\(\)/);
  assert.match(script, /heading\.setAttribute\("aria-expanded", String\(!collapsedGroups\.has\(groupId\)\)\)/);
  assert.match(script, /content\.hidden = collapsedGroups\.has\(groupId\)/);
});


test("all 88 feature switches belong to exactly one product or shared-controls dropdown", () => {
  const definitions = script.slice(script.indexOf("const GROUPS = ["), script.indexOf("\\n\\nconst KEY"));
  const featureIds = [...definitions.matchAll(/^\\s+\\["([A-Za-z][A-Za-z0-9]+)",\\s+"/gm)].map((match) => match[1]);
  const mapping = script.slice(script.indexOf("const SERVICE_FEATURE_IDS = {"), script.indexOf("\\n};", script.indexOf("const SERVICE_FEATURE_IDS = {")));
  const assignedIds = [...mapping.matchAll(/"([A-Za-z][A-Za-z0-9]+)"/g)].map((match) => match[1]);
  assert.equal(featureIds.length, 88);
  assert.equal(assignedIds.length, 88);
  assert.deepEqual([...assignedIds].sort(), [...featureIds].sort());
});

test("full settings page is a normal flowing document, not a fixed-height popup", () => {
  assert.match(optionsStyles, /main\{[^}]*height:auto;[^}]*display:block;/);
});


test("toolbar popup keeps service rows compact while retaining the full descriptions on the settings page", () => {
  assert.match(popup, /<body class="popup-view">/);
  assert.match(popupStyles, /body\.popup-view \.feature-copy small\{display:none\}/);
  assert.match(popupStyles, /\.service\{[^}]*min-height:42px/s);
  assert.match(options, /<body class="options-view">/);
  assert.doesNotMatch(optionsStyles, /body\.options-view \.feature-copy small\{display:none\}/);
});
