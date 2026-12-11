"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const { spawn } = require("node:child_process");
const http = require("node:http");
const os = require("node:os");
const path = require("node:path");

function extensionIdFromUnpackedPath(extensionPath) {
  const hash = crypto.createHash("sha256").update(extensionPath).digest("hex").slice(0, 32);
  return hash.replace(/[0-9a-f]/g, (digit) =>
    String.fromCharCode("a".charCodeAt(0) + Number.parseInt(digit, 16))
  );
}

async function launchVivaldiWithCdp(chromium, executablePath, userDataDir, extensionPath) {
  fs.mkdirSync(userDataDir, { recursive: true });
  const browserProcess = spawn(executablePath, [
    "--user-data-dir=" + userDataDir,
    "--no-sandbox",
    "--disable-dev-shm-usage",
    "--no-first-run",
    "--no-default-browser-check",
    "--remote-debugging-port=0",
    "--remote-allow-origins=*",
    "--disable-extensions-except=" + extensionPath,
    "--load-extension=" + extensionPath
  ], { stdio: ["ignore", "ignore", "pipe"], env: process.env, detached: true });

  let stderr = "";
  browserProcess.stderr.on("data", (chunk) => {
    if (stderr.length < 5000) stderr += chunk.toString();
  });

  const portFile = path.join(userDataDir, "DevToolsActivePort");
  for (let attempt = 0; attempt < 80 && !fs.existsSync(portFile); attempt += 1) {
    if (browserProcess.exitCode !== null) break;
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  if (!fs.existsSync(portFile)) {
    if (browserProcess.exitCode === null) browserProcess.kill("SIGTERM");
    throw new Error("Vivaldi did not expose a DevTools port. " + stderr);
  }
  const port = Number(fs.readFileSync(portFile, "utf8").split("\n")[0].trim());
  if (!Number.isInteger(port) || port <= 0) {
    if (browserProcess.exitCode === null) browserProcess.kill("SIGTERM");
    throw new Error("Vivaldi DevTools port was invalid: " + port);
  }

  try {
    const browser = await chromium.connectOverCDP("http://127.0.0.1:" + port, { timeout: 30000 });
    const context = browser.contexts()[0];
    assert.ok(context, "Vivaldi must expose its default browser context.");
    return { browser, context, browserProcess, port };
  } catch (error) {
    if (browserProcess.exitCode === null) browserProcess.kill("SIGTERM");
    throw error;
  }
}

async function createVivaldiPage(context, port, url) {
  console.log("[browser-test] vivaldi-opening-target url=" + url);
  const pagePromise = context.waitForEvent("page", { timeout: 15000 }).catch((error) => ({ error }));
  const target = await new Promise((resolve, reject) => {
    const request = http.request({
      hostname: "127.0.0.1",
      port,
      path: "/json/new?" + url,
      method: "PUT"
    }, (response) => {
      let body = "";
      response.setEncoding("utf8");
      response.on("data", (chunk) => { body += chunk; });
      response.on("end", () => {
        if (response.statusCode < 200 || response.statusCode >= 300) {
          reject(new Error("Vivaldi DevTools could not open " + url + " (HTTP " + response.statusCode + "): " + body));
          return;
        }
        try {
          const parsed = JSON.parse(body);
          if (!parsed.id || !parsed.webSocketDebuggerUrl) {
            reject(new Error("Vivaldi DevTools returned an invalid target for " + url + ": " + body));
            return;
          }
          resolve(parsed);
        } catch (error) {
          reject(new Error("Vivaldi DevTools returned invalid JSON for " + url + ": " + body, { cause: error }));
        }
      });
    });
    request.setTimeout(10000, () => request.destroy(new Error("Timed out opening a Vivaldi tab for " + url)));
    request.on("error", reject);
    request.end();
  });

  console.log("[browser-test] vivaldi-target-created id=" + target.id + " url=" + target.url);
  const page = await pagePromise;
  if (page && page.error) {
    throw new Error("Vivaldi target was created but Playwright did not attach to it. id=" + target.id +
      " pages=" + JSON.stringify(context.pages().map((item) => item.url())), { cause: page.error });
  }
  console.log("[browser-test] vivaldi-page-attached url=" + page.url());
  await page.waitForLoadState("domcontentloaded", { timeout: 15000 }).catch(() => {});
  return page;
}

test("derives unpacked extension IDs using Chromium's Linux path-hash algorithm", () => {
  assert.equal(
    extensionIdFromUnpackedPath("/path/to/file.ext"),
    "lnkgfdknojmdambfcanadbhmfjfljobb"
  );
});

test("loads the extension in the selected Chromium-based browser and verifies live feature and service switches", {
  skip: process.env.RUN_BROWSER_E2E !== "1",
  timeout: 120000
}, async () => {
  const { chromium } = require("playwright");
  const extensionPath = path.resolve(process.env.EXTENSION_PATH || path.resolve(__dirname, ".."));
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "hide-gemini-browser-"));
  const executablePath = process.env.BROWSER_EXECUTABLE_PATH || undefined;
  const browserLabel = process.env.BROWSER_LABEL || (executablePath ? path.basename(executablePath) : "Playwright Chromium");
  let context;
  let browser;
  let browserProcess;
  let vivaldiPort;

  try {
    if (process.env.BROWSER_ID === "vivaldi") {
      const launched = await launchVivaldiWithCdp(chromium, executablePath, userDataDir, extensionPath);
      context = launched.context;
      browser = launched.browser;
      browserProcess = launched.browserProcess;
      vivaldiPort = launched.port;
    } else {
      context = await chromium.launchPersistentContext(userDataDir, {
        ...(executablePath ? { executablePath } : { channel: "chromium" }),
        headless: process.env.BROWSER_HEADLESS !== "0",
        ignoreDefaultArgs: ["--disable-extensions"],
        args: [
          "--no-sandbox",
          "--disable-dev-shm-usage",
          "--no-first-run",
          "--no-default-browser-check",
          "--disable-extensions-except=" + extensionPath,
          "--load-extension=" + extensionPath
        ]
      });
      browser = context.browser();
    }
    console.log("[browser-test] " + browserLabel + " " + (browser ? browser.version() : "version unavailable"));

    const extensionId = extensionIdFromUnpackedPath(extensionPath);
    console.log("[browser-test] extension-id=" + extensionId + " path=" + extensionPath);
    console.log("[browser-test] startup-tabs=" + JSON.stringify(context.pages().map((page) => page.url())));

    const popup = process.env.BROWSER_ID === "vivaldi"
      ? await createVivaldiPage(context, vivaldiPort, "chrome-extension://" + extensionId + "/popup.html")
      : await context.newPage();
    assert.ok(popup, "The browser did not provide an extension test tab.");
    console.log("[browser-test] opening-popup url=" + popup.url());
    if (!popup.url().endsWith("/popup.html")) {
      await popup.goto("chrome-extension://" + extensionId + "/popup.html", { waitUntil: "domcontentloaded", timeout: 15000 });
    }
    console.log("[browser-test] popup-loaded url=" + popup.url());
    try {
      await popup.locator("#master").waitFor({ state: "attached", timeout: 15000 });
    } catch (error) {
      const state = await popup.locator("body").innerText().catch(() => "no readable popup body");
      throw new Error("Extension popup did not load. url=" + popup.url() + " body=" + state, { cause: error });
    }
    console.log("[browser-test] popup-ready");
    assert.equal(await popup.evaluate(() => chrome.runtime.id), extensionId);
    assert.equal(await popup.locator("#services input[type=checkbox]").count(), 48);
    const popupFeatureIds = await popup.locator("#features input[type=checkbox]").evaluateAll((elements) =>
      elements.map((element) => element.id)
    );
    assert.equal(
      popupFeatureIds.length,
      88,
      "Unexpected popup feature controls: " + JSON.stringify(popupFeatureIds)
    );

    await context.route("https://mail.google.com/**", (route) => route.fulfill({
      status: 200,
      contentType: "text/html",
      body: "<!doctype html><html lang=\"en\"><head><title>Local Gmail fixture</title></head><body>" +
        "<button id=\"help-me-write\" aria-label=\"Help me write\">Help me write</button>" +
        "<button id=\"icon-ai\" title=\"Ask Gemini\"></button>" +
        "<button id=\"ordinary-tooltip\" title=\"Gemini\">Save</button>" +
        "<span id=\"ai-feature-name\">AI-powered helper</span>" +
        "<button id=\"aria-labelled-ai\" aria-labelledby=\"ai-feature-name\"></button>" +
        "<section id=\"ai-overview\"><h2>AI Overview</h2><p>Generated search answer.</p></section>" +
        "<div id=\"generic-ai-overview\"><div><h2>AI Overview</h2></div><p>Generated answer in a generic container.</p></div>" +
        "<div id=\"short-ai-overview\"><h2>AI Overview</h2><p>Yes.</p></div>" +
        "<div id=\"ai-inbox-suggestions\"><h2>Suggested to-dos</h2><p>Tasks suggested from recent messages.</p></div>" +
        "<section id=\"gemini-news\"><h2>Gemini news</h2><p>Ordinary article content.</p></section>" +
        "<button id=\"dynamic-control\">Save</button>" +
        "<button id=\"normal-reply\">Reply</button></body></html>"
    }));
    const gmail = process.env.BROWSER_ID === "vivaldi"
      ? await createVivaldiPage(context, vivaldiPort, "about:blank")
      : await context.newPage();
    console.log("[browser-test] opening-gmail-fixture");
    await gmail.goto("https://mail.google.com/", { waitUntil: "domcontentloaded", timeout: 15000 });
    const aiControl = gmail.locator("#help-me-write");
    const normalControl = gmail.locator("#normal-reply");

    await gmail.waitForFunction(() => {
      const control = document.querySelector("#help-me-write");
      return control && control.getAttribute("data-hide-gemini-google-workspace") === "true";
    });
    assert.equal(await aiControl.isVisible(), false);
    assert.equal(await normalControl.isVisible(), true);

    const iconAi = gmail.locator("#icon-ai");
    const ariaLabelledAi = gmail.locator("#aria-labelled-ai");
    const aiOverview = gmail.locator("#ai-overview");
    const genericAiOverview = gmail.locator("#generic-ai-overview");
    const shortAiOverview = gmail.locator("#short-ai-overview");
    const aiInboxSuggestions = gmail.locator("#ai-inbox-suggestions");
    const ordinaryTooltip = gmail.locator("#ordinary-tooltip");
    const ordinaryGeminiNews = gmail.locator("#gemini-news");
    const dynamicControl = gmail.locator("#dynamic-control");
    for (const control of [iconAi, ariaLabelledAi, aiOverview, genericAiOverview, shortAiOverview, aiInboxSuggestions]) {
      const selector = await control.evaluate((element) => "#" + element.id);
      try {
        await gmail.waitForFunction((id) => {
          const element = document.querySelector(id);
          return element && element.getAttribute("data-hide-gemini-google-workspace") === "true";
        }, selector, { timeout: 6000 });
      } catch (error) {
        const details = await control.evaluate((element) => ({
          id: element.id,
          tagName: element.tagName,
          textContent: element.textContent,
          attributes: Array.from(element.attributes).map((attribute) => [attribute.name, attribute.value]),
          ancestors: (() => {
            const items = [];
            let current = element;
            while (current && items.length < 5) {
              items.push({
                tagName: current.tagName,
                id: current.id,
                textContent: (current.textContent || "").slice(0, 180),
                hidden: current.getAttribute("data-hide-gemini-google-workspace")
              });
              current = current.parentElement;
            }
            return items;
          })()
        }));
        throw new Error("AI fixture was not hidden for " + selector + ": " + JSON.stringify(details), { cause: error });
      }
      assert.equal(await control.isVisible(), false, selector);
    }
    assert.equal(await ordinaryTooltip.isVisible(), true);
    assert.equal(await ordinaryGeminiNews.isVisible(), true);

    await context.route("https://flowmusic.app/**", (route) => route.fulfill({
      status: 200,
      contentType: "text/html",
      body: "<!doctype html><html lang=\"en\"><head><title>Google Flow Music fixture</title></head><body>" +
        "<main id=\"flow-app\"><h1>Google Flow Music</h1><button id=\"music-generation\">Music generation</button>" +
        "<button id=\"normal-play\">Play</button></main></body></html>"
    }));
    const flowMusic = process.env.BROWSER_ID === "vivaldi"
      ? await createVivaldiPage(context, vivaldiPort, "about:blank")
      : await context.newPage();
    console.log("[browser-test] opening-flowmusic-fixture");
    await flowMusic.goto("https://flowmusic.app/", { waitUntil: "domcontentloaded", timeout: 15000 });
    await flowMusic.waitForFunction(() =>
      document.documentElement.getAttribute("data-hide-google-ai-page") === "true"
    );
    assert.equal(await flowMusic.locator("#flow-app").evaluate((element) => getComputedStyle(element).visibility), "hidden");

    await popup.locator("#service-flowMusicApp").uncheck();
    await flowMusic.waitForFunction(() => !document.documentElement.hasAttribute("data-hide-google-ai-page"));
    assert.equal(await flowMusic.locator("#flow-app").evaluate((element) => getComputedStyle(element).visibility), "visible");
    await popup.locator("#service-flowMusicApp").check();
    await flowMusic.waitForFunction(() =>
      document.documentElement.getAttribute("data-hide-google-ai-page") === "true"
    );

    await dynamicControl.evaluate((element) => element.setAttribute("aria-label", "Ask Gemini"));
    await gmail.waitForFunction(() => {
      const element = document.querySelector("#dynamic-control");
      return element && element.getAttribute("data-hide-gemini-google-workspace") === "true";
    });
    assert.equal(await dynamicControl.isVisible(), false);
    await dynamicControl.evaluate((element) => element.setAttribute("aria-label", "Save"));
    await gmail.waitForFunction(() => {
      const element = document.querySelector("#dynamic-control");
      return element && !element.hasAttribute("data-hide-gemini-google-workspace");
    });
    assert.equal(await dynamicControl.isVisible(), true);

    await popup.locator("#feature-compose").uncheck();
    await gmail.waitForFunction(() => {
      const control = document.querySelector("#help-me-write");
      return control && !control.hasAttribute("data-hide-gemini-google-workspace");
    });
    assert.equal(await aiControl.isVisible(), true);

    await popup.locator("#feature-compose").check();
    await gmail.waitForFunction(() => {
      const control = document.querySelector("#help-me-write");
      return control && control.getAttribute("data-hide-gemini-google-workspace") === "true";
    });
    await popup.locator("#service-gmail").uncheck();
    await gmail.waitForFunction(() => {
      const control = document.querySelector("#help-me-write");
      return control && !control.hasAttribute("data-hide-gemini-google-workspace");
    });
    assert.equal(await aiControl.isVisible(), true);

    await popup.locator("#service-gmail").check();
    await gmail.waitForFunction(() => {
      const control = document.querySelector("#help-me-write");
      return control && control.getAttribute("data-hide-gemini-google-workspace") === "true";
    });

    await context.route("https://chat.google.com/**", (route) => route.fulfill({
      status: 200,
      contentType: "text/html",
      body: "<!doctype html><html lang=\"en\"><head><title>Local Chat fixture</title></head><body>" +
        "<article id=\"meet-recap\"><h2>Meeting recap</h2><p>Key decisions and assigned next steps.</p></article>" +
        "<button id=\"personal-mini\">Personal mini</button>" +
        "<button id=\"ordinary-chat-reply\">Reply</button></body></html>"
    }));
    const chat = await context.newPage();
    await chat.goto("https://chat.google.com/");
    for (const selector of ["#meet-recap", "#personal-mini"]) {
      await chat.waitForFunction((id) => {
        const element = document.querySelector(id);
        return element && element.getAttribute("data-hide-gemini-google-workspace") === "true";
      }, selector);
      assert.equal(await chat.locator(selector).isVisible(), false, selector);
    }
    assert.equal(await chat.locator("#ordinary-chat-reply").isVisible(), true);

    console.log("[browser-test] opening-options");
    const optionsPagePromise = context.waitForEvent("page", { timeout: 10000 }).catch(() => null);
    await popup.locator("#open-options").click();
    let optionsPage = await optionsPagePromise;
    if (!optionsPage) {
      optionsPage = context.pages().find((page) => page.url().endsWith("/options.html")) || null;
    }
    assert.ok(optionsPage, "Open full settings did not open the extension options page.");
    await optionsPage.waitForLoadState("domcontentloaded");
    assert.ok(optionsPage.url().endsWith("/options.html"));
    assert.equal(await optionsPage.locator("#services input[type=checkbox]").count(), 48);
    assert.equal(await optionsPage.locator("#features input[type=checkbox]").count(), 88);
    assert.equal(await optionsPage.locator("#feature-compose").isChecked(), true);
    assert.equal(await optionsPage.locator(".privacy-notice").count(), 1);

    if (process.env.CAPTURE_STORE_SCREENSHOTS === "1") {
      const screenshotDir = process.env.STORE_SCREENSHOT_DIR || path.join(extensionPath, "dist", "store-screenshots");
      fs.mkdirSync(screenshotDir, { recursive: true });
      await optionsPage.setViewportSize({ width: 1280, height: 800 });
      await optionsPage.evaluate(() => window.scrollTo(0, 0));
      await optionsPage.screenshot({
        path: path.join(screenshotDir, "settings-services-1280x800.png"),
        fullPage: false
      });
      await optionsPage.locator("#features").evaluate((element) => element.scrollIntoView({ block: "start" }));
      await optionsPage.screenshot({
        path: path.join(screenshotDir, "settings-features-1280x800.png"),
        fullPage: false
      });
      for (const filename of ["settings-services-1280x800.png", "settings-features-1280x800.png"]) {
        const png = fs.readFileSync(path.join(screenshotDir, filename));
        assert.equal(png.toString("hex", 0, 8), "89504e470d0a1a0a", filename + " must be a PNG");
        assert.equal(png.readUInt32BE(16), 1280, filename + " width");
        assert.equal(png.readUInt32BE(20), 800, filename + " height");
        assert.ok(png.length > 10_000, filename + " must contain the rendered settings UI");
      }
    }
  } finally {
    if (browser) await browser.close().catch(() => {});
    else if (context) await context.close().catch(() => {});
    if (browserProcess && browserProcess.pid) {
      try { process.kill(-browserProcess.pid, "SIGTERM"); } catch {}
      await new Promise((resolve) => setTimeout(resolve, 500));
      try { process.kill(-browserProcess.pid, "SIGKILL"); } catch {}
    }
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 });
    } catch (error) {
      console.warn("Could not completely remove the temporary browser profile:", error.message);
    }
  }
});
