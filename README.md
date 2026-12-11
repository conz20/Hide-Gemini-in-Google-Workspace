# Hide Gemini in Google Workspace

A browser extension for **Google Chrome** and **Mozilla Firefox** that hides Gemini AI controls across selected Google Workspace apps, giving you a cleaner, simpler and less distracting interface.

## What it does

The extension looks for interface controls whose accessible name, tooltip, title or visible button/link text contains the word **Gemini**. It hides matching controls, including controls that appear later as Google Workspace pages update.

It is designed to cover these sites:

- Gmail (`mail.google.com`)
- Google Drive (`drive.google.com`)
- Google Docs, Sheets, Slides and Forms (`docs.google.com`)
- Google Calendar (`calendar.google.com`)
- Google Meet (`meet.google.com`)
- Google Chat (`chat.google.com`)
- Google Keep (`keep.google.com`)
- Google Sites (`sites.google.com`)
- Google Forms (`forms.google.com`)

Google Docs, Sheets, Slides and Forms commonly use `docs.google.com`, so that host is included once.

## Install for local testing

### Google Chrome

1. Download or clone this repository.
2. Open `chrome://extensions`.
3. Turn on **Developer mode**.
4. Select **Load unpacked**.
5. Choose the repository folder containing `manifest.json`.

### Mozilla Firefox

1. Download or clone this repository.
2. Open `about:debugging#/runtime/this-firefox`.
3. Select **Load Temporary Add-on**.
4. Choose the repository's `manifest.json` file.

Firefox temporary add-ons are removed when Firefox restarts. A signed Firefox release is required for normal distribution.

## Privacy and permissions

The extension requests no browser API permissions. It runs only on the site patterns listed in `manifest.json`. It has no background worker, account access, storage, analytics, telemetry, advertising, remote AI, external network requests or remote code.

See [PRIVACY.md](PRIVACY.md) for the full explanation.

## Tests

No third-party packages are needed. With Node.js 20 or newer, run:

```sh
npm test
```

See [TESTING.md](TESTING.md) for browser testing instructions.

## Current limitations

Google Workspace pages change over time. The extension recognises Gemini controls from their accessible names, titles, tooltips or visible labels. If Google changes a control so that it no longer exposes a Gemini label, that control may not be hidden until the extension is updated. The extension does not disable Gemini in your Google account or alter Google's services or stored data.

Version `0.1.0` is an initial development version. Automated tests are included, but current Chrome and Firefox interface testing is still required before a public release can be described as fully verified.

## Project independence

This is a standalone project. Its source, issues, pull requests, releases, validation workflow and maintenance are managed in this repository alone. See [PROJECT_BOUNDARIES.md](PROJECT_BOUNDARIES.md).
