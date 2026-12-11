"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

test("package verification checks a saved archive listing without grep -q pipelines", () => {
  const script = fs.readFileSync(path.join(__dirname, "..", "scripts", "package.sh"), "utf8");
  assert.match(script, /unzip -Z1 "\$ARCHIVE" > "\$ARCHIVE_CONTENTS_FILE"/);
  assert.match(script, /grep -Fx "\$required" "\$ARCHIVE_CONTENTS_FILE" >\/dev\/null/);
  assert.match(script, /grep -E ".*" "\$ARCHIVE_CONTENTS_FILE" >\/dev\/null/);
  assert.doesNotMatch(script, /unzip -Z1 "\$ARCHIVE"\s*\|/);
});
