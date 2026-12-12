"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawn, execFileSync } = require("node:child_process");
const https = require("node:https");

function extensionIdFromUnpackedPath(extensionPath) {
  const hash = require("node:crypto").createHash("sha256").update(extensionPath).digest("hex").slice(0, 32);
  return hash.replace(/[0-9a-f]/g, (digit) =>
    String.fromCharCode("a".charCodeAt(0) + Number.parseInt(digit, 16))
  );
}

const gmailFixture = `<!doctype html><html lang="en"><head><title>Local Gmail fixture</title></head><body>
  <button id="help-me-write" aria-label="Help me write">Help me write</button>
  <button id="icon-ai" title="Ask Gemini"></button>
  <button id="ordinary-tooltip" title="Gemini">Save</button>
  <span id="ai-feature-name">AI-powered helper</span>
  <button id="aria-labelled-ai" aria-labelledby="ai-feature-name"></button>
  <section id="ai-overview"><h2>AI Overview</h2><p>Generated search answer.</p></section>
  <div id="generic-ai-overview"><div><h2>AI Overview</h2></div><p>Generated answer in a generic container.</p></div>
  <div id="short-ai-overview"><h2>AI Overview</h2><p>Yes.</p></div>
  <div id="ai-inbox-suggestions"><h2>Suggested to-dos</h2><p>Tasks suggested from recent messages.</p></div>
  <section id="gemini-news"><h2>Gemini news</h2><p>Ordinary article content.</p></section>
  <button id="dynamic-control">Save</button>
  <button id="normal-reply">Reply</button>
</body></html>`;

const flowFixture = `<!doctype html><html lang="en"><head><title>Google Flow Music fixture</title></head><body>
  <main id="flow-app"><h1>Google Flow Music</h1><button id="music-generation">Music generation</button>
  <button id="normal-play">Play</button></main>
</body></html>`;

function startFixtureServer(userDataDir) {
  const keyPath = path.join(userDataDir, "fixture-key.pem");
  const certPath = path.join(userDataDir, "fixture-cert.pem");
  execFileSync("openssl", [
    "req", "-x509", "-newkey", "rsa:2048", "-nodes",
    "-keyout", keyPath, "-out", certPath,
    "-subj", "/CN=mail.google.com",
    "-addext", "subjectAltName=DNS:mail.google.com,DNS:flowmusic.app",
    "-days", "1"
  ], { stdio: "ignore" });
  const server = https.createServer({
    key: fs.readFileSync(keyPath),
    cert: fs.readFileSync(certPath)
  }, (request, response) => {
    const host = String(request.headers.host || "").split(":")[0];
    const body = host === "mail.google.com" ? gmailFixture : host === "flowmusic.app" ? flowFixture : "";
    response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    response.end(body);
  });
  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => resolve({ server, port: server.address().port }));
  });
}

function withTimeout(promise, label, milliseconds) {
  let timer;
  return Promise.race([
    promise,
    new Promise((resolve, reject) => {
      timer = setTimeout(() => reject(new Error(label + " timed out after " + milliseconds + "ms")), milliseconds);
    })
  ]).finally(() => clearTimeout(timer));
}

async function waitForHidden(page, selector) {
  await page.waitForFunction((value) => {
    const element = document.querySelector(value);
    return element && element.getAttribute("data-hide-gemini-google-workspace") === "true";
  }, { timeout: 15000 }, selector);
  assert.equal(await page.$eval(selector, (element) => getComputedStyle(element).display), "none", selector);
}

async function installFixture(page, hostname, port) {
  await withTimeout(
    page.goto("https://" + hostname + ":" + port + "/", { waitUntil: "domcontentloaded", timeout: 15000 }),
    "Vivaldi local HTTPS fixture " + hostname,
    20000
  );
}

test("loads the packaged extension in Vivaldi and checks its service and feature controls", {
  skip: process.env.RUN_VIVALDI_E2E !== "1",
  timeout: 180000
}, async () => {
  const puppeteer = require("puppeteer-core");
  const extensionPath = path.resolve(process.env.EXTENSION_PATH || path.resolve(__dirname, ".."));
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "hide-gemini-vivaldi-"));
  const executablePath = process.env.BROWSER_EXECUTABLE_PATH;
  assert.ok(executablePath && fs.existsSync(executablePath), "Vivaldi executable path is required.");

  let browserProcess;
  let browser;
  let fixtureServer;
  let fixturePort;
  let stderr = "";

  try {
    const fixture = await startFixtureServer(userDataDir);
    fixtureServer = fixture.server;
    fixturePort = fixture.port;
    browserProcess = spawn(executablePath, [
      "--user-data-dir=" + userDataDir,
      "--no-sandbox",
      "--disable-dev-shm-usage",
      "--no-first-run",
      "--no-default-browser-check",
      "--remote-debugging-port=0",
      "--remote-allow-origins=*",
      "--ignore-certificate-errors",
      "--host-resolver-rules=MAP mail.google.com 127.0.0.1,MAP flowmusic.app 127.0.0.1",
      "--disable-extensions-except=" + extensionPath,
      "--load-extension=" + extensionPath,
      "about:blank"
    ], { stdio: ["ignore", "ignore", "pipe"], env: process.env, detached: true });
    browserProcess.stderr.on("data", (chunk) => {
      if (stderr.length < 5000) stderr += chunk.toString();
    });

    const portFile = path.join(userDataDir, "DevToolsActivePort");
    for (let attempt = 0; attempt < 80 && !fs.existsSync(portFile); attempt += 1) {
      if (browserProcess.exitCode !== null) break;
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
    assert.ok(fs.existsSync(portFile), "Vivaldi did not expose a DevTools port. " + stderr);
    const port = Number(fs.readFileSync(portFile, "utf8").split("\n")[0].trim());
    assert.ok(Number.isInteger(port) && port > 0, "Vivaldi DevTools port must be valid.");

    console.log("[vivaldi-test] connecting to DevTools port " + port);
    browser = await withTimeout(puppeteer.connect({ browserURL: "http://127.0.0.1:" + port, defaultViewport: { width: 1280, height: 800 } }), "Puppeteer connection", 20000);
    console.log("[vivaldi-test] connected " + await withTimeout(browser.version(), "Vivaldi version", 10000));
    const extensionId = extensionIdFromUnpackedPath(extensionPath);

    console.log("[vivaldi-test] opening extension popup");
    const popup = await withTimeout(browser.newPage(), "Vivaldi new popup tab", 15000);
    await withTimeout(popup.goto("chrome-extension://" + extensionId + "/popup.html", { waitUntil: "domcontentloaded", timeout: 15000 }), "Vivaldi popup navigation", 20000);
    await withTimeout(popup.waitForSelector("#master", { timeout: 15000 }), "Vivaldi popup UI", 20000);
    await withTimeout(popup.waitForFunction(() => document.querySelectorAll("#services input[type=checkbox]").length === 48, { timeout: 15000 }), "Vivaldi service switches render", 20000);
    await withTimeout(popup.waitForFunction(() => document.querySelectorAll("#features input[type=checkbox]").length === 88, { timeout: 15000 }), "Vivaldi feature switches render", 20000);
    assert.equal(await popup.$$eval("#services input[type=checkbox]", (items) => items.length), 48);
    assert.equal(await popup.$$eval("#features input[type=checkbox]", (items) => items.length), 88);
    const groupToggles = await popup.$$(".feature-group-toggle");
    assert.equal(groupToggles.length, 26, "Vivaldi should display all 26 feature groups.");
    assert.equal(await popup.$$eval("#services svg.group-icon", (items) => items.length), 48);
    assert.equal(await popup.$$eval(".feature-group-toggle svg.group-icon", (items) => items.length), groupToggles.length);
    const firstPopupGroup = groupToggles[0];
    const firstPopupGroupId = await firstPopupGroup.evaluate((element) => element.id);
    const firstPopupContentId = await firstPopupGroup.evaluate((element) => element.getAttribute("aria-controls"));
    assert.ok(firstPopupGroupId);
    assert.equal(await popup.$eval("#" + firstPopupContentId, (element) => element.getAttribute("role")), "group");
    assert.equal(await popup.$eval("#" + firstPopupContentId, (element) => element.getAttribute("aria-labelledby")), firstPopupGroupId);
    await firstPopupGroup.press("Enter");
    assert.equal(await firstPopupGroup.evaluate((element) => element.getAttribute("aria-expanded")), "false");
    await firstPopupGroup.press("Space");
    assert.equal(await firstPopupGroup.evaluate((element) => element.getAttribute("aria-expanded")), "true");
    await groupToggles[0].click();
    assert.equal(await groupToggles[0].evaluate((element) => element.getAttribute("aria-expanded")), "false");
    await groupToggles[0].click();
    assert.equal(await groupToggles[0].evaluate((element) => element.getAttribute("aria-expanded")), "true");
    console.log("[vivaldi-test] popup ready with 48 services and 88 features");
    assert.equal(await popup.$eval(".privacy-notice", (element) => element.textContent.includes("page address")), true);

    console.log("[vivaldi-test] opening Gmail fixture");
    const gmail = await withTimeout(browser.newPage(), "Vivaldi Gmail tab", 15000);
    await installFixture(gmail, "mail.google.com", fixturePort);
    for (const selector of ["#help-me-write", "#icon-ai", "#aria-labelled-ai", "#ai-overview", "#generic-ai-overview", "#short-ai-overview", "#ai-inbox-suggestions"]) {
      await waitForHidden(gmail, selector);
    }
    assert.equal(await gmail.$eval("#normal-reply", (element) => getComputedStyle(element).display !== "none"), true);
    assert.equal(await gmail.$eval("#ordinary-tooltip", (element) => getComputedStyle(element).display !== "none"), true);
    assert.equal(await gmail.$eval("#gemini-news", (element) => getComputedStyle(element).display !== "none"), true);

    await gmail.$eval("#dynamic-control", (element) => element.setAttribute("aria-label", "Ask Gemini"));
    await waitForHidden(gmail, "#dynamic-control");
    await gmail.$eval("#dynamic-control", (element) => element.setAttribute("aria-label", "Save"));
    await gmail.waitForFunction(() => !document.querySelector("#dynamic-control").hasAttribute("data-hide-gemini-google-workspace"));
    assert.equal(await gmail.$eval("#dynamic-control", (element) => getComputedStyle(element).display !== "none"), true);

    // A changed aria-labelledby target must refresh the referenced control.
    await gmail.evaluate(() => {
      const wrapper = document.createElement("div");
      wrapper.id = "dynamic-label-wrapper";
      const label = document.createElement("span");
      label.id = "dynamic-ai-label";
      label.textContent = "AI-powered writing helper";
      const control = document.createElement("button");
      control.id = "dynamic-labelled-control";
      control.setAttribute("aria-labelledby", label.id);
      wrapper.append(label, control);
      document.body.append(wrapper);
    });
    await waitForHidden(gmail, "#dynamic-labelled-control");
    await gmail.$eval("#dynamic-ai-label", (element) => {
      element.textContent = "Save";
    });
    await gmail.waitForFunction(() => !document.querySelector("#dynamic-labelled-control").hasAttribute("data-hide-gemini-google-workspace"));
    assert.equal(await gmail.$eval("#dynamic-labelled-control", (element) => getComputedStyle(element).display !== "none"), true);

    await popup.click("#feature-compose");
    await gmail.waitForFunction(() => !document.querySelector("#help-me-write").hasAttribute("data-hide-gemini-google-workspace"));
    await popup.click("#feature-compose");
    await waitForHidden(gmail, "#help-me-write");

    console.log("[vivaldi-test] opening Flow Music fixture");
    const flowMusic = await withTimeout(browser.newPage(), "Vivaldi Flow Music tab", 15000);
    await installFixture(flowMusic, "flowmusic.app", fixturePort);
    await flowMusic.waitForFunction(() => document.documentElement.getAttribute("data-hide-google-ai-page") === "true");
    assert.equal(await flowMusic.$eval("#flow-app", (element) => getComputedStyle(element).visibility), "hidden");
    await popup.click("#service-flowMusicApp");
    await flowMusic.waitForFunction(() => !document.documentElement.hasAttribute("data-hide-google-ai-page"));
    assert.equal(await flowMusic.$eval("#flow-app", (element) => getComputedStyle(element).visibility), "visible");
    await popup.click("#service-flowMusicApp");
    await flowMusic.waitForFunction(() => document.documentElement.getAttribute("data-hide-google-ai-page") === "true");

    console.log("[vivaldi-test] opening full settings page");
    const optionsTargetPromise = browser.waitForTarget((target) => target.url().endsWith("/options.html"), { timeout: 15000 });
    await popup.click("#open-options");
    const optionsTarget = await optionsTargetPromise;
    const options = await optionsTarget.page();
    await options.waitForSelector(".privacy-notice", { timeout: 15000 });
    await options.waitForFunction(() => document.querySelectorAll("#services input[type=checkbox]").length === 48, { timeout: 15000 });
    await options.waitForFunction(() => document.querySelectorAll("#features input[type=checkbox]").length === 88, { timeout: 15000 });
    assert.equal(await options.$$eval("#services input[type=checkbox]", (items) => items.length), 48);
    assert.equal(await options.$$eval("#features input[type=checkbox]", (items) => items.length), 88);

    // Verify live two-way settings sync and in-place updates in Vivaldi.
    await options.click("#feature-compose");
    await popup.waitForFunction(() => document.querySelector("#feature-compose")?.checked === false);
    assert.equal(await options.evaluate(() => document.activeElement?.id), "feature-compose");
    await options.click("#feature-compose");
    await popup.waitForFunction(() => document.querySelector("#feature-compose")?.checked === true);

    await popup.click("#service-gmail");
    await options.waitForFunction(() => document.querySelector("#service-gmail")?.checked === false);
    assert.equal(await popup.evaluate(() => document.activeElement?.id), "service-gmail");
    await popup.click("#service-gmail");
    await options.waitForFunction(() => document.querySelector("#service-gmail")?.checked === true);
    assert.equal(await options.$$eval(".feature-group-toggle", (items) => items.length), 26);
    const optionsGroups = await options.$$(".feature-group-toggle");
    assert.equal(optionsGroups.length, 26);
    const firstOptionsContentId = await optionsGroups[0].evaluate((element) => element.getAttribute("aria-controls"));
    await optionsGroups[0].click();
    assert.equal(await optionsGroups[0].evaluate((element) => element.getAttribute("aria-expanded")), "false");
    assert.equal(await options.$eval("#" + firstOptionsContentId, (element) => getComputedStyle(element).display === "none"), true);
    await optionsGroups[0].click();
    assert.equal(await optionsGroups[0].evaluate((element) => element.getAttribute("aria-expanded")), "true");
    assert.equal(await options.$eval("#" + firstOptionsContentId, (element) => getComputedStyle(element).display !== "none"), true);
    assert.equal(await options.$$eval("#services svg.group-icon", (items) => items.length), 48);
    console.log("[vivaldi-test] popup, Gmail, Flow Music and options page checks passed.");
  } finally {
    if (browser) await browser.disconnect().catch(() => {});
    if (browserProcess && browserProcess.pid) {
      try { process.kill(-browserProcess.pid, "SIGTERM"); } catch {}
      await new Promise((resolve) => setTimeout(resolve, 500));
      try { process.kill(-browserProcess.pid, "SIGKILL"); } catch {}
    }
    if (fixtureServer) {
      fixtureServer.closeAllConnections?.();
      await new Promise((resolve) => fixtureServer.close(resolve));
    }
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 });
    } catch (error) {
      console.warn("Could not completely remove the Vivaldi profile:", error.message);
    }
  }
});
