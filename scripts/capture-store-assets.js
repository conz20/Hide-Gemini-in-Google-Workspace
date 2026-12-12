#!/usr/bin/env node
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

function inlineServiceIcons(template, iconDirectory) {
  const placeholder = /<g data-service-icon="([^"]+)" data-x="(\d+)" data-y="(\d+)" data-size="(\d+)"><\/g>/g;
  let count = 0;
  const rendered = template.replace(placeholder, (_match, file, x, y, size) => {
    const iconPath = path.join(iconDirectory, file);
    const source = fs.readFileSync(iconPath, "utf8").trim();
    assert.doesNotMatch(source, /<(?:script|image|foreignObject)\b|\shref=/i,
      "Product icon " + file + " must be a local, self-contained SVG.");

    const rootMatch = source.match(/^<svg\b([^>]*)>([\s\S]*)<\/svg>\s*$/);
    assert.ok(rootMatch, "Product icon " + file + " must have a valid SVG root.");
    const attributes = rootMatch[1];
    const viewBox = attributes.match(/\bviewBox="([^"]+)"/);
    const fill = attributes.match(/\bfill="([^"]+)"/);
    const preserve = attributes.match(/\bpreserveAspectRatio="([^"]+)"/);
    assert.ok(viewBox, "Product icon " + file + " must declare a viewBox.");

    const prefix = path.basename(file, path.extname(file)).replace(/[^a-z0-9_-]/gi, "-");
    const namespacedInner = rootMatch[2]
      .replace(/\bid="([^"]+)"/g, (_idMatch, id) => 'id="' + prefix + "-" + id + '"')
      .replace(/url\(#([^)]+)\)/g, (_urlMatch, id) => "url(#" + prefix + "-" + id + ")");
    count += 1;

    return '<svg x="' + x + '" y="' + y + '" width="' + size + '" height="' + size +
      '" viewBox="' + viewBox[1] + '"' +
      (fill ? ' fill="' + fill[1] + '"' : "") +
      (preserve ? ' preserveAspectRatio="' + preserve[1] + '"' : "") +
      ">" + namespacedInner + "</svg>";
  });

  assert.equal(count, 6, "The store artwork must include all six selected product icons.");
  assert.doesNotMatch(rendered, /data-service-icon=/,
    "All product icon placeholders must be replaced before rendering.");
  return rendered;
}

async function main() {
  const { chromium } = require("playwright");
  const root = path.resolve(__dirname, "..");
  const source = path.join(root, "store-assets", "promo.svg");
  const outputDir = path.join(root, "dist", "store-assets");
  const output = path.join(outputDir, "chrome-web-store-small-promo-440x280.png");
  const template = fs.readFileSync(source, "utf8");
  const svg = inlineServiceIcons(template, path.join(root, "assets", "service-icons"));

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
    await page.locator('svg[viewBox="0 0 440 280"]').waitFor({ state: "visible" });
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

module.exports = { inlineServiceIcons };

if (require.main === module) {
  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
