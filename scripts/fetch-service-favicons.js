"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { spawn, spawnSync } = require("node:child_process");

const root = path.join(__dirname, "..");
const configPath = path.join(root, "assets", "service-icons", "favicons.json");
const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
const destination = process.argv[2];

if (!destination) {
  throw new Error("Usage: node scripts/fetch-service-favicons.js <output-directory>");
}

const serviceSources = Object.entries(config.serviceFavicons || {});
if (serviceSources.length !== 19) {
  throw new Error("Expected 19 service favicon mappings; found " + serviceSources.length + ".");
}

const hosts = [...new Set(serviceSources.map(([, hostname]) => hostname))];
if (hosts.length !== 10) {
  throw new Error("Expected 10 distinct Google service hostnames; found " + hosts.length + ".");
}

const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
fs.mkdirSync(destination, { recursive: true });

function filenameForHost(hostname) {
  return hostname.replace(/\./g, "-") + ".png";
}

function validatePng(filePath, hostname) {
  const bytes = fs.readFileSync(filePath);
  if (bytes.length < 128 || !bytes.subarray(0, 8).equals(pngSignature)) {
    throw new Error("The icon returned for " + hostname + " is not a valid PNG.");
  }

  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width !== height || width < 16 || height < 16 || width > 1024 || height > 1024) {
    throw new Error(
      "The image for " + hostname + " must be square and between 16px and 1024px; received " + width + "x" + height + "."
    );
  }

  return { bytes: bytes.length, width, height };
}

function download(url, outputPath) {
  return new Promise((resolve) => {
    fs.rmSync(outputPath, { force: true });
    const args = [
      "--fail",
      "--location",
      "--silent",
      "--show-error",
      "--retry", "1",
      "--retry-delay", "1",
      "--max-time", "15",
      "--max-redirs", "5",
      url,
      "--output", outputPath
    ];

    const child = spawn("curl", args, { stdio: ["ignore", "ignore", "pipe"] });
    let errorOutput = "";

    child.stderr.setEncoding("utf8");
    child.stderr.on("data", (chunk) => { errorOutput += chunk; });
    child.on("error", (error) => {
      fs.rmSync(outputPath, { force: true });
      resolve({ ok: false, error: error.message });
    });
    child.on("close", (code, signal) => {
      if (code === 0 && fs.existsSync(outputPath)) {
        resolve({ ok: true });
        return;
      }
      fs.rmSync(outputPath, { force: true });
      resolve({
        ok: false,
        error: "curl exited " + (code === null ? signal : code) + ". " + errorOutput.trim()
      });
    });
  });
}

function convertToPng(sourcePath, outputPath) {
  const attempts = [
    ["rsvg-convert", ["--width", "128", "--height", "128", "--output", outputPath, sourcePath]],
    ["magick", [sourcePath, "-background", "none", "-resize", "128x128", outputPath]],
    ["convert", ["-background", "none", sourcePath, "-resize", "128x128", outputPath]]
  ];

  for (const [command, args] of attempts) {
    const result = spawnSync(command, args, { encoding: "utf8" });
    if (!result.error && result.status === 0 && fs.existsSync(outputPath)) {
      try {
        validatePng(outputPath, "converted site favicon");
        return { ok: true, command };
      } catch {
        fs.rmSync(outputPath, { force: true });
      }
    } else {
      fs.rmSync(outputPath, { force: true });
    }
  }
  return { ok: false, error: "neither ImageMagick command could convert the site's icon to PNG" };
}

async function fetchOne(hostname) {
  if (!/^[a-z0-9.-]+$/.test(hostname)) {
    throw new Error("Invalid hostname in favicon map: " + hostname);
  }

  const outputPath = path.join(destination, filenameForHost(hostname));
  const sourcePath = outputPath + ".source";
  const convertedPath = outputPath + ".converted.png";
  const candidates = [
    {
      label: "Google's S2 favicon service",
      url: (() => {
        const url = new URL("https://www.google.com/s2/favicons");
        url.searchParams.set("domain_url", "https://" + hostname + "/");
        url.searchParams.set("alt", "404");
        url.searchParams.set("sz", "128");
        return url.toString();
      })()
    },
    ...(hostname === "flow.google" ? [{
      label: "Google Flow Beta app icon from Apple TestFlight",
      url: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/cc/83/72/cc8372f7-fc0b-dba6-69bd-bcc7a1346d07/AppIcon-0-0-1x_U007emarketing-0-0-0-8-0-0-0-0-85-220.png/512x512bb.png"
    }] : []),
    { label: "the site's favicon.ico", url: "https://" + hostname + "/favicon.ico" },
    { label: "the site's favicon.png", url: "https://" + hostname + "/favicon.png" },
    { label: "the site's apple-touch-icon.png", url: "https://" + hostname + "/apple-touch-icon.png" },
    { label: "the site's favicon.svg", url: "https://" + hostname + "/favicon.svg" }
  ];
  const errors = [];

  for (const candidate of candidates) {
    const result = await download(candidate.url, sourcePath);
    if (!result.ok) {
      errors.push(candidate.label + ": " + result.error);
      continue;
    }

    try {
      const info = validatePng(sourcePath, hostname);
      fs.renameSync(sourcePath, outputPath);
      process.stdout.write(
        "Fetched favicon for " + hostname + " from " + candidate.label +
        " (" + info.width + "x" + info.height + ", " + info.bytes + " bytes).\n"
      );
      return outputPath;
    } catch {
      const converted = convertToPng(sourcePath, convertedPath);
      if (converted.ok) {
        const info = validatePng(convertedPath, hostname);
        fs.renameSync(convertedPath, outputPath);
        fs.rmSync(sourcePath, { force: true });
        process.stdout.write(
          "Fetched and converted favicon for " + hostname + " from " + candidate.label +
          " (" + info.width + "x" + info.height + ", " + info.bytes + " bytes).\n"
        );
        return outputPath;
      }
      errors.push(candidate.label + ": response was not PNG and " + converted.error);
    }
  }

  fs.rmSync(sourcePath, { force: true });
  fs.rmSync(convertedPath, { force: true });
  throw new Error(
    "Could not retrieve a usable favicon for " + hostname + ":\n" +
    errors.map((error) => "- " + error).join("\n")
  );
}

async function run() {
  const failures = [];
  let nextIndex = 0;
  const workerCount = Math.min(4, hosts.length);

  async function worker() {
    while (nextIndex < hosts.length) {
      const index = nextIndex++;
      try {
        await fetchOne(hosts[index]);
      } catch (error) {
        failures.push(error);
      }
    }
  }

  await Promise.all(Array.from({ length: workerCount }, () => worker()));

  if (failures.length) {
    throw new Error(
      "Could not prepare all 10 Google site favicons:\n" +
      failures.map((error) => "- " + error.message).join("\n")
    );
  }

  const pngFiles = fs.readdirSync(destination).filter((name) => name.endsWith(".png"));
  if (pngFiles.length !== hosts.length) {
    throw new Error("Expected 10 unique PNG favicons; found " + pngFiles.length + ".");
  }
  process.stdout.write("Prepared all " + pngFiles.length + " unique Google site favicons.\n");
}

run().catch((error) => {
  process.stderr.write(error.stack + "\n");
  process.exitCode = 1;
});
