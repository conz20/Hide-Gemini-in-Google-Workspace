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

test("Google service rows show a self-contained icon beside the service name", () => {
  assert.match(script, /function makeGroupIcon\(label\)/);
  assert.match(script, /label\.split\(\/\\s\+\/\)/, "Icon initials must split names on whitespace.");
  assert.match(script, /document\.createElementNS\(namespace, "svg"\)/);
  assert.match(script, /icon\.classList\.add\("group-icon"\)/);
  assert.match(script, /copy\.append\(makeGroupIcon\(label\), textCopy\)/);
  assert.match(popupStyles, /\.group-icon/);
  assert.doesNotMatch(script, /(?:image|icon)\.src\s*=\s*["\']https?:/i, "Settings icons must not request remote image assets.");
});

test("individual feature groups are accessible collapsible dropdowns with icons and labels", () => {
  assert.match(script, /headingElement = document\.createElement\("h3"\)/);
  assert.match(script, /heading\.type = "button"/);
  assert.match(script, /heading\.className = "feature-group-toggle"/);
  assert.match(script, /heading\.setAttribute\("aria-expanded"/);
  assert.match(script, /heading\.setAttribute\("aria-controls"/);
  assert.match(script, /content\.setAttribute\("role", "group"\)/);
  assert.match(script, /content\.setAttribute\("aria-labelledby", heading\.id\)/);
  assert.match(script, /heading\.append\(makeGroupIcon\(groupName\)\)/);
  assert.match(script, /content\.hidden = collapsedGroups\.has\(groupId\)/);
  assert.match(script, /heading\.addEventListener\("click"/);
  assert.match(script, /content\.hidden = willCollapse/);
  assert.match(script, /content\.append\(row\)/);
  assert.match(script, /collapsedGroups\.add\(groupId\)/);
  assert.match(script, /collapsedGroups\.delete\(groupId\)/);
  assert.match(popupStyles, /\.feature-group-toggle\[aria-expanded="true"\]/);
  assert.match(popupStyles, /\.feature-group-content\[hidden\]/);
});

test("popup and full settings page share the same group renderer and stylesheet", () => {
  assert.match(popup, /href="popup\.css"/);
  assert.match(popup, /src="popup\.js"/);
  assert.match(options, /href="popup\.css"/);
  assert.match(options, /href="options\.css"/);
  assert.match(options, /src="popup\.js"/);
  assert.match(optionsStyles, /#features>\.feature-group\{grid-column:1\/-1\}/);
  assert.match(optionsStyles, /#features \.feature-group-content/);
  assert.match(optionsStyles, /#features \.feature-group-content\[hidden\]\{display:none\}/, "The options grid must honour the collapsed state.");
});

test("feature dropdowns contain their own switches instead of inserting rows at the outer list level", () => {
  const groupStart = script.indexOf("for (const [groupName, items] of GROUPS)");
  const groupEnd = script.indexOf("\n}\nfunction save()", groupStart);
  assert.ok(groupStart >= 0 && groupEnd > groupStart, "Feature group renderer must exist.");
  const renderer = script.slice(groupStart, groupEnd);
  assert.match(renderer, /list\.append\(group\)/);
  assert.match(renderer, /content\.append\(row\)/);
  assert.doesNotMatch(renderer, /list\.append\(row\)/);
});

test("defines exactly 26 expandable feature groups", () => {
  const groupsStart = script.indexOf("const GROUPS = [");
  const groupsEnd = script.indexOf("\n\nconst KEY", groupsStart);
  assert.ok(groupsStart >= 0 && groupsEnd > groupsStart, "Feature groups must be declared.");
  const groupDeclarations = script.slice(groupsStart, groupsEnd).match(/^  \\["[^"]+", \\[/gm) || [];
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
