# Hide Gemini in Google Workspace

Hide Gemini in Google Workspace is an independent, free browser-extension project for Google Chrome and Mozilla Firefox. It hides Gemini-labelled controls on supported Google Workspace pages so the surrounding Google interface is less distracting.

This repository is separate from every other project. Its source code, version numbers, releases, documentation, testing, and maintenance belong to this repository alone.

## Current version and release status

- **Repository version: `0.1.0`** — this is the version currently declared by both `manifest.json` and `package.json`.
- **Planned specification: `1.4.0`** — the separate 1.4.0 handoff describes a more extensive implementation with individual feature switches, an options page, Google Search support, and additional targeted hiding rules. Those features are not yet present in the current repository implementation.
- The README deliberately reports the version that the checked-in application actually uses. Do not describe this repository as version 1.4.0 until the implementation, manifest, package metadata, tests, and release files have all been brought into agreement.

The current code is an early development build. It is **not yet verified as ready for public Chrome Web Store or Firefox Add-ons publication**. Automated tests are available, but current browser-interface coverage still needs manual verification.

## What the current implementation does

The content script checks interactive page controls for the word “Gemini” in their accessible labels, titles, tooltips, or visible text. Matching controls are hidden with a dedicated CSS attribute.

The content script also watches page changes so matching controls added or updated after the initial scan can be detected.

### Current supported websites

The current `manifest.json` grants page access to these Google hosts:

| Google service | Host |
|---|---|
| Gmail | `mail.google.com` |
| Google Drive | `drive.google.com` |
| Google Docs, Sheets and Slides | `docs.google.com` |
| Google Calendar | `calendar.google.com` |
| Google Meet | `meet.google.com` |
| Google Chat | `chat.google.com` |
| Google Keep | `keep.google.com` |
| Google Sites | `sites.google.com` |
| Google Forms | `forms.google.com` |

The current implementation uses broad Gemini-label matching on these hosts. It does not yet provide the 12 individually configurable switches or the dedicated CSS selectors described in the 1.4.0 handoff.

### Planned coverage — not yet implemented

The 1.4.0 handoff also identifies Google Search and the following additional Google product areas for consideration:

- Google Search
- YouTube
- YouTube Studio
- Google Analytics
- Google Ads
- Google Cloud Console
- Google Developers

These are not claimed as supported by the current manifest. Each site must be assessed and deliberately added with appropriately limited host permissions and tested selectors before it is advertised as supported.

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
4. Choose this repository's `manifest.json` file.

A temporary Firefox add-on is removed when Firefox restarts. Public Firefox distribution requires a signed add-on.

## Privacy and permissions

The current manifest does not request additional browser API permissions. The extension has no background worker and does not use storage, account access, analytics, telemetry, advertising, crash reporting, remote AI, external network requests, or remotely hosted code.

Page access is limited to the Google host patterns listed in `manifest.json`. The extension examines interface-control labels and text in the current page to identify matching controls. It does not need or intentionally collect the contents of emails, documents, chats, calendars, or files.

See [PRIVACY.md](PRIVACY.md) for the full privacy explanation.

## Tests and development

No third-party npm packages are required. Use Node.js 20 or newer.

Run the automated test suite:

```sh
npm test
```

Additional manual browser checks are documented in [TESTING.md](TESTING.md). Contribution requirements are in [CONTRIBUTING.md](CONTRIBUTING.md), and vulnerability reporting guidance is in [SECURITY.md](SECURITY.md).

## Known limitations

- Google can change its interface, labels, tooltips, and page structure at any time.
- A Gemini control that does not expose a matching label or text may not be detected.
- Broad text matching can hide a control whose label contains “Gemini” even if that particular control is not an AI action; selectors and behaviour need ongoing review.
- The current implementation does not provide per-feature settings, an options page, instant user-controlled toggles, or the dedicated Google Search hiding rules described in the 1.4.0 handoff.
- Automated tests cannot prove that every current Google interface variant is correctly handled. Chrome and Firefox manual testing is required.
- Hiding a page control does not disable Gemini in a Google account, change Google's services, or alter data stored by Google.

## Preparing for public release

Before submitting to the Chrome Web Store or Firefox Add-ons, the project needs:

1. The intended feature set implemented and reflected consistently in the source code and manifest.
2. The version in `manifest.json`, `package.json`, documentation, and release notes aligned.
3. Automated checks passing and current Chrome and Firefox manual testing recorded.
4. Store-ready extension icons, screenshots, descriptions, support details, and a privacy disclosure that matches the actual code.
5. A review of every requested host permission and every supported Google product.
6. A clean, reproducible release package containing only the files required by the extension.

The aim is to publish the extension as a free browser add-on. Store approval and availability are determined by the relevant store review process; publication is not claimed until it has actually been approved.

## Project independence

This is a standalone repository: [conz20/Hide-Gemini-in-Google-Workspace](https://github.com/conz20/Hide-Gemini-in-Google-Workspace). Its code, issues, pull requests, version history, releases, validation, documentation, and maintenance stay here. See [PROJECT_BOUNDARIES.md](PROJECT_BOUNDARIES.md).
