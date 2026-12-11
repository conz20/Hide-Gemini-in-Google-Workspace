#!/usr/bin/env node
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

async function main() {
  const { chromium } = require("playwright");
  const root = path.resolve(__dirname, "..");
  const source = path.join(root, "store-assets", "promo.svg");
  const outputDir = path.join(root, "dist", "store-assets");
  const output = path.join(outputDir, "chrome-web-store-small-promo-440x280.png");
  const svg = fs.readFileSync(source, "utf8");

  assert.match(svg, /<svg[^>]*width="440"[^>]*height="280"[^>]*viewBox="0 0 440 280"/,
    "The Chrome Web Store artwork source must declare a 440×280 viewBox.");
  assert.doesNotMatch(svg, /<(?:script|image|foreignObject)\b|\shref=/i,
    "The promotional artwork must remain self-contained and must not load remote content.");

  fs.mkdirSync(outputDir, { recursive: true });
  const browser = await chromium.launch({
    ...(process.env.BROWSER_EXECUTABLE_PATH ? { executablePath: process.env.BROWSER_EXECUTABLE_PATH } : {}),
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"]
  });

  try {
    const context = await browser.newContext({
      viewport: { width: 440, height: 280 },
      deviceScaleFactor: 1
    });
    const page = await context.newPage();
    await page.setContent(svg, { waitUntil: "load" });
    await page.locator("svg").waitFor({ state: "visible" });
    const bytes = await page.screenshot({ path: output, type: "png", fullPage: false });
    assert.equal(bytes.toString("hex", 0, 8), "89504e470d0a1a0a", "Promotional image must be a PNG.");
    assert.equal(bytes.readUInt32BE(16), 440, "Promotional image width must be 440 pixels.");
    assert.equal(bytes.readUInt32BE(20), 280, "Promotional image height must be 280 pixels.");
    assert.ok(bytes.length > 5000, "Promotional image must contain the finished artwork.");
    await context.close();
    process.stdout.write("Created and verified Chrome Web Store promo image: " + output + "\n");
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
