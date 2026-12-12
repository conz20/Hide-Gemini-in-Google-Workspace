"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const crypto = require("node:crypto");
const { spawnSync } = require("node:child_process");

test("package verification checks a saved archive listing without grep -q pipelines", () => {
  const script = fs.readFileSync(path.join(__dirname, "..", "scripts", "package.sh"), "utf8");
  assert.match(script, /unzip -Z1 "\$ARCHIVE" > "\$ARCHIVE_CONTENTS_FILE"/);
  assert.match(script, /grep -Fx "\$required" "\$ARCHIVE_CONTENTS_FILE" >\/dev\/null/);
  assert.match(script, /grep -E ".*" "\$ARCHIVE_CONTENTS_FILE" >\/dev\/null/);
  assert.match(script, /node "\$ROOT_DIR\/scripts\/write-checksum\.js" "\$ARCHIVE" "\$OUTPUT_DIR\/SHA256SUMS\.txt"/);
  assert.doesNotMatch(script, /unzip -Z1 "\$ARCHIVE"\s*\|/);
});


test("writes a SHA-256 sidecar for the exact release archive", () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "hide-gemini-checksum-"));
  const archivePath = path.join(tempDir, "hide-gemini-in-google-workspace-1.4.0.zip");
  const checksumPath = path.join(tempDir, "SHA256SUMS.txt");
  const archiveBytes = Buffer.from("test release archive bytes", "utf8");

  try {
    fs.writeFileSync(archivePath, archiveBytes);
    const result = spawnSync(process.execPath, [
      path.join(__dirname, "..", "scripts", "write-checksum.js"),
      archivePath,
      checksumPath
    ], { encoding: "utf8" });

    assert.equal(result.status, 0, result.stderr);
    const expectedHash = crypto.createHash("sha256").update(archiveBytes).digest("hex");
    assert.equal(
      fs.readFileSync(checksumPath, "utf8"),
      expectedHash + "  " + path.basename(archivePath) + "\n"
    );
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});
