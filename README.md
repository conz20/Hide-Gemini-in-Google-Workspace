# Hide Gemini in Google Workspace

Hide Gemini in Google Workspace is an independent, free desktop browser-extension project for Chromium-based browsers that support Chrome extensions and Mozilla Firefox. It hides Gemini-labelled controls on supported Google Workspace pages so the surrounding Google interface is less distracting.

This repository is separate from every other project. Its source code, version numbers, releases, documentation, testing, and maintenance belong to this repository alone.

## Current version and release status

- **Repository version: `0.1.0`** in both `manifest.json` and `package.json`. This is an unreleased development version, not a published store release.
- The `main` branch contains the current service-specific content-script implementation. It does not yet include the toolbar popup or individually configurable switches.
- **Draft work is separate:** [pull request #5](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/pull/5) now proposes development version `1.4.0`, combining the toolbar popup with a full-size settings page, 48 service/app switches and 87 individual AI feature switches. It remains a draft and has not been merged into `main`; none of those new settings are part of the current `main` build.
- The original `1.4.0` handoff called for a dedicated settings page and 12 configurable features. The draft branch now includes the full settings page and expands the feature catalogue to 87 controls. This work is still under review; no `1.4.0` public release has been made.
- The latest recorded GitHub Actions validation for the current `main` documentation and code was [run #48795349799](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/actions/runs/48795349799) on 11 December 2026. JavaScript syntax checks passed and all 25 automated tests passed (0 failures). The underlying implementation was last changed in commit [`7dc44f5`](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/commit/7dc44f5e466e6fd0c409b783d72ae34b25970228); the later commits updated documentation only.
- Manual testing in current Chrome and Firefox has not yet been completed. The project is not being described as approved or published by either browser's extension store.

## What the current implementation does

The content script checks accessible labels, titles, tooltips and interactive control text. Matching is **service-specific**: the same word can be hidden on one Google product and left alone on another. It also hides selected, clearly labelled AI panels when a semantic section, region, dialog or sidebar starts with a recognised AI feature heading. The content script watches page changes so controls and panels added or updated after the initial scan can be detected.

### AI features covered

| Google service | AI controls and panels targeted |
|---|---|
| Google Search | AI Mode, AI Overviews, labelled AI answer/response panels, AI tools, model picker, Google Labs link, and clearly labelled AI promotions |
| Gmail | Gemini controls, email/conversation/search summaries, Help me write, Proofread and AI editing, Suggested replies, AI Inbox, Automate/Studio, and clear upgrade offers |
| YouTube | Ask AI, Ask YouTube, video summaries and AI discovery |
| Google Drive | AI Overviews, file/folder summaries, catch-up suggestions, Audio Overviews, AI search and prompt suggestions, and upgrade offers |
| Google Docs | Gemini controls/sidebar, Help me write, Proofread/editing, AI summaries, image and table/column generation, floating prompts, AI search suggestions, and Listen to this tab |
| Google Sheets | Gemini controls/sidebar, AI tables/columns, analysis suggestions, Canvas, writing/editing, summaries, floating prompts and AI search suggestions |
| Google Slides | Gemini controls/sidebar, slide/image generation, writing/editing, summaries, Turn into video, floating prompts, AI search suggestions and Listen to this tab |
| Google Meet | Take notes for me, in-person AI notes, meeting summaries and Summary so far |
| Google Chat | Gemini-labelled controls, including Ask Gemini |
| YouTube Studio | Ask Studio, channel assistant, catch-ups, inspiration/brainstorming and AI thumbnails |
| Google Analytics | Gemini controls and Ask Advisor/Ask Adviser |
| Google Ads | Gemini/Advisor controls, AI asset generation and the AI ad-creation assistant |
| Google Cloud Console | Gemini controls and Code Assist |
| Google Developers | AI summaries, Gemini controls, AI code help, Side Panel Chat, Code Explain and Search Summaries |

Google Ads is **not** hidden as a whole website. The extension targets the AI tools and panels so the normal advertising account and campaign interface remains available. Google Calendar is also not given Gmail's AI-specific matching rules; ordinary invitations and RSVP actions are intended to stay visible.

The matcher avoids broad words such as “AI”, “Ask”, “Search”, “Write”, “Reply” or “Create” by themselves. Some labels such as a standalone “Upgrade” are only targeted on the relevant product pages, not across Google generally.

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

## Desktop browser support

The extension is intended for desktop browsers that support Chromium/Chrome extensions, plus Firefox as a separate browser family. The operating-system matrix below records where each browser is available; it does **not** mean that every browser has already passed manual testing.

| Browser | Extension family / Chrome Web Store | macOS | Windows | Linux |
|---|---|:---:|:---:|:---:|
| Google Chrome | Chromium; Chrome Web Store | Yes | Yes | Yes |
| Microsoft Edge | Chromium; Chrome Web Store (allow installation from other stores if prompted) | Yes | Yes | Yes |
| Brave | Chromium; Chrome Web Store | Yes | Yes | Yes |
| Vivaldi | Chromium; Chrome Web Store | Yes | Yes | Yes |
| Opera One | Chromium; Chrome Web Store via the Opera “Install Chrome Extensions” add-on | Yes | Yes | Yes |
| Opera GX | Chromium; Chrome Web Store via the Opera “Install Chrome Extensions” add-on | Yes | Yes | Yes |
| Arc | Chromium; Chrome extensions / Chrome Web Store | Yes | Yes | No |
| Chromium | Chromium; Chrome Web Store availability depends on the build and distribution | Yes* | Yes* | Yes* |
| Mozilla Firefox | Firefox Add-ons; not the Chrome Web Store | Yes | Yes | Yes |

`Yes` means the browser has a desktop version for that operating system. `Yes*` for Chromium means community or distribution builds are available; packaging, updates and Chrome Web Store integration can differ between builds. Arc is included as a compatibility target where it remains available, but it has no Linux version. Browser availability and store behaviour can change, so this matrix must be reviewed when the supported browser versions are updated.

**Chrome Web Store browsers:** Chrome, Edge, Brave, Vivaldi, Opera One, Opera GX and Arc are the named Chrome-extension compatibility targets. Chromium builds are an additional compatibility target, not a guarantee that every Chromium package exposes the Web Store. Opera-based browsers may require Opera's official “Install Chrome Extensions” add-on before Chrome Web Store items can be installed.

**Firefox:** Firefox remains supported separately using the Firefox extension format and Firefox Add-ons distribution. Chrome Web Store packages are not installed directly in Firefox.

**Mobile browsers are outside this project's support target.** The extension is for desktop browser installations on macOS, Windows and Linux.

### Browser testing status

- The current automated tests validate the extension code; they do not prove compatibility with every browser.
- Chrome and Firefox manual testing has not yet been completed.
- Edge, Brave, Vivaldi, Opera One, Opera GX, Arc and Chromium still require browser-specific manual checks.
- A browser is not considered verified merely because it is Chromium-based or can install Chrome Web Store extensions.
- Record the browser name, exact version, operating system, installation method and test result when each manual check is completed.

## Install for local testing

### Chromium-based browsers

For Chrome, Edge, Brave, Vivaldi, Opera/Opera GX, Arc and Chromium builds that support unpacked extensions:

1. Download or clone this repository.
2. Open the browser's extensions management page. This is usually `chrome://extensions`; Edge uses `edge://extensions`.
3. Turn on **Developer mode**.
4. Select **Load unpacked**.
5. Choose the repository folder containing `manifest.json`.

For Opera and Opera GX, Chrome Web Store installation may require the official **Install Chrome Extensions** add-on from Opera's add-ons store. Local unpacked installation uses the browser's extensions management page.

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

The current `main` manifest requests no additional browser API permissions and declares no separate `host_permissions` list. Page access is limited to the explicit Google host and route patterns in the content-script matches in `manifest.json`. The extension has no background worker and does not use extension storage, account access, analytics, telemetry, advertising, crash reporting, remote AI, external network requests, or remotely hosted code.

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
- A control whose accessible label, tooltip, title, or interactive text does not include a recognised feature name may not be detected. AI panels are hidden only when their semantic container or accessible name exposes a supported heading; unlabelled or differently structured AI answer panels may remain visible.
- Broad text matching can hide a control whose label contains “Gemini” even if that particular control is not an AI action; selectors and behaviour need ongoing review.
- The current implementation does not provide per-feature settings, an options page, or instant user-controlled toggles. Those remain separate from this host-coverage expansion.
- Automated tests cannot prove that every current Google interface variant is correctly handled. Manual testing is required in each supported browser.
- Hiding a page control does not disable Gemini in a Google account, change Google's services, or alter data stored by Google.

## Preparing for public release

Before submitting to the Chrome Web Store or Firefox Add-ons, the project needs:

1. The intended feature set implemented and reflected consistently in the source code and manifest.
2. The version in `manifest.json`, `package.json`, documentation, and release notes aligned.
3. Automated checks passing and current manual testing recorded for each browser in the supported browser matrix.
4. Store-ready extension icons, screenshots, descriptions, support details, and a privacy disclosure that matches the actual code.
5. A review of every requested host permission and every supported Google product.
6. A clean, reproducible release package containing only the files required by the extension.

The aim is to publish the extension as a free browser add-on. Store approval and availability are determined by the relevant store review process; publication is not claimed until it has actually been approved.

## Project independence

This is a standalone repository: [conz20/Hide-Gemini-in-Google-Workspace](https://github.com/conz20/Hide-Gemini-in-Google-Workspace). Its code, issues, pull requests, version history, releases, validation, documentation, and maintenance stay here. See [PROJECT_BOUNDARIES.md](PROJECT_BOUNDARIES.md).
