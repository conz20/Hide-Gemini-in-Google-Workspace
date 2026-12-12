#!/usr/bin/env node
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

function main() {
  const [archivePath, checksumPath] = process.argv.slice(2);
  if (!archivePath || !checksumPath) {
    process.stderr.write("Usage: node scripts/write-checksum.js <archive> <output>\n");
    process.exitCode = 2;
    return;
  }

  let archiveBytes;
  try {
    const stats = fs.statSync(archivePath);
    if (!stats.isFile() || stats.size === 0) {
      throw new Error("Archive must be a non-empty regular file.");
    }
    archiveBytes = fs.readFileSync(archivePath);
  } catch (error) {
    process.stderr.write("Could not read release archive: " + error.message + "\n");
    process.exitCode = 1;
    return;
  }

  const digest = crypto.createHash("sha256").update(archiveBytes).digest("hex");
  const output = digest + "  " + path.basename(archivePath) + "\n";
  try {
    fs.writeFileSync(checksumPath, output, { encoding: "utf8" });
  } catch (error) {
    process.stderr.write("Could not write checksum file: " + error.message + "\n");
    process.exitCode = 1;
  }
}

main();
