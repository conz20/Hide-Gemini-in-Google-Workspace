# Hide Gemini in Google Workspace

Hide Gemini in Google Workspace is an independent, free browser-extension project for Google Chrome and Mozilla Firefox. It hides Gemini-labelled controls on supported Google Workspace pages so the surrounding Google interface is less distracting.

This repository is separate from every other project. Its source code, version numbers, releases, documentation, testing, and maintenance belong to this repository alone.

## Current version and release status

- **Repository version: `0.1.0`** — this is the version currently declared by both `manifest.json` and `package.json`.
- **Planned specification: `1.4.0`** — the separate 1.4.0 handoff describes 12 individually configurable feature switches, an options page, and further per-site controls. This coverage expansion adds several named AI controls, but those settings and the full 1.4.0 specification are not yet implemented.
- The README deliberately reports the version that the checked-in application actually uses. Do not describe this repository as version 1.4.0 until the implementation, manifest, package metadata, tests, and release files have all been brought into agreement.

The current code is an early development build. It is **not yet verified as ready for public Chrome Web Store or Firefox Add-ons publication**. Automated tests are available, but current browser-interface coverage still needs manual verification.

## What the current implementation does

The content script checks page-control accessible labels, titles, tooltips, and interactive text. It hides controls that identify Gemini directly and a small set of documented Gemini-powered controls that use different names: Google Search **AI Mode** and **AI Overviews**; YouTube **Ask YouTube**; YouTube Studio **Ask Studio**; Analytics and Google Ads **Ask Advisor/Ask Adviser**; and Google Developers **Side Panel Chat**, **Code Explain**, and **Search Summaries**. Generic controls such as “AI”, “Ask”, or “Search” are not hidden by themselves. Matching controls are hidden with a dedicated CSS attribute.

The content script also watches page changes so matching controls added or updated after the initial scan can be detected.

### Current supported websites

The current `manifest.json` grants page access to these Google hosts:

| Google service | Host coverage |
|---|---|
| Google Search | Search homepage, `/search` results and `/ai` AI Mode routes on every domain in Google's published supported-domain list (both apex and `www` hosts) |
| Gmail | `mail.google.com` |
| Google Drive | `drive.google.com` |
| Google Docs, Sheets and Slides | `docs.google.com` |
| Google Calendar | `calendar.google.com` |
| Google Meet | `meet.google.com` |
| Google Chat | `chat.google.com` |
| Google Keep | `keep.google.com` |
| Google Sites | `sites.google.com` |
| Google Forms | `forms.google.com` |
| YouTube | `www.youtube.com`, `youtube.com`, `m.youtube.com` |
| YouTube Studio | `studio.youtube.com` |
| Google Analytics | `analytics.google.com` |
| Google Ads | `ads.google.com` |
| Google Cloud Console | `console.cloud.google.com` |
| Google Developers | `developers.google.com` |

The manifest includes every domain currently published by Google at [google.com/supported_domains](https://www.google.com/supported_domains), with both the apex and `www` hostname forms. For each domain, access is restricted to the Search homepage, `/search` routes and `/ai` routes; it does not grant access to every page on those domains. Google has announced that it is redirecting country-code Search domains to `google.com`, but legacy and still-listed regional addresses are included for coverage. This list follows Google's published list and may need updating if Google adds domains. Unrelated websites and Google account sign-in pages are not added.

The 1.4.0 handoff's 12 individually configurable switches and options page are still separate work and are not claimed as implemented here.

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
- A control whose accessible label, tooltip, title, or interactive text does not include one of the recognised feature names may not be detected. Some AI response panels are page content rather than controls and are not removed by this matcher.
- Broad text matching can hide a control whose label contains “Gemini” even if that particular control is not an AI action; selectors and behaviour need ongoing review.
- The current implementation does not provide per-feature settings, an options page, or instant user-controlled toggles. Those remain separate from this host-coverage expansion.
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
