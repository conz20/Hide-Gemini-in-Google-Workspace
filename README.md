# Hide Gemini in Google Workspace

Hide Gemini in Google Workspace is an independent, free desktop browser-extension project. The current 0.1.0 main-branch build includes Chromium and Firefox installation instructions; the planned 1.4.0 development branch targets Google Chrome, Microsoft Edge, Brave, Vivaldi, Opera One and Opera GX. It hides Gemini-labelled controls on supported Google Workspace pages so the surrounding Google interface is less distracting.

This repository is separate from every other project. Its source code, version numbers, releases, documentation, testing, and maintenance belong to this repository alone.

## Current version and release status

- **Repository version: `0.1.0`** in both `manifest.json` and `package.json`. This is an unreleased development version, not a published store release.
- The `main` branch contains the current service-specific content-script implementation. It does not yet include the toolbar popup or individually configurable switches.
- **Draft work is separate:** [pull request #5](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/pull/5) now proposes development version `1.4.0`, combining the toolbar popup with a full-size settings page, 48 service/app switches and 88 individual AI feature switches. It remains a draft and has not been merged into `main`; none of those new settings are part of the current `main` build.
- The original `1.4.0` handoff called for a dedicated settings page and 12 configurable features. The draft branch now includes the full settings page and expands the feature catalogue to 88 controls. This work is still under review; no `1.4.0` public release has been made.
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

The planned 1.4.0 release in [draft pull request #5](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/pull/5) uses one Chromium Manifest V3 extension package. These are the named desktop browser targets for that release.

The operating-system columns show where each browser vendor provides a desktop version. They do **not** mean that this extension has already passed manual testing in that browser.

| Browser | Chrome Web Store / extension installation | macOS | Windows | Linux |
|---|---|:---:|:---:|:---:|
| [Google Chrome](https://www.google.com/chrome/) | Native Chrome Web Store ([Google install help](https://support.google.com/chrome_webstore/answer/2664769)) | Yes | Yes | Yes |
| [Microsoft Edge](https://www.microsoft.com/edge/download) | Chrome Web Store; allow extensions from other stores when prompted ([Microsoft install steps](https://support.microsoft.com/en-us/edge/add-turn-off-or-remove-extensions-in-microsoft-edge)) | Yes | Yes | Yes |
| [Brave](https://brave.com/download/) | Chrome Web Store; the store offers **Add to Brave** ([Brave guidance](https://brave.com/learn/using-chrome-extensions-in-brave/)) | Yes | Yes | Yes |
| [Vivaldi](https://vivaldi.com/download/) | Chrome Web Store; Web Store access may need to be enabled in Vivaldi settings ([Vivaldi guidance](https://help.vivaldi.com/desktop/appearance-customization/extensions/)) | Yes | Yes | Yes |
| [Opera One](https://www.opera.com/download) | Chrome Web Store; follow the current **Add to Opera** installation flow ([Opera guidance](https://help.opera.com/en/latest/customization/)) | Yes | Yes | Yes |
| [Opera GX](https://www.opera.com/gx/linux) | Chrome Web Store; follow the current **Add to Opera** installation flow ([Opera guidance](https://help.opera.com/en/latest/customization/)) | Yes | Yes | Yes |

**Important compatibility notes**

- Chrome, Edge, Brave, Vivaldi, Opera One and Opera GX are the six named browser targets for the planned Chromium release.
- Opera's help page still describes the **Install Chrome Extensions** add-on, while Opera forum moderators have also explained that newer Opera builds can install Chrome Web Store extensions directly. The exact route can vary by version, so follow the current **Add to Opera** prompt and only install a helper if the current browser's own instructions require it ([Opera help](https://help.opera.com/en/latest/customization/), [Opera forum guidance](https://forums.opera.com/topic/72036/duplicated-install-chrome-extensions-is-no-longer-available-in-opera-extensions-store/2?lang=en-GB)).
- Opera GX is now officially available on Linux as well as macOS and Windows ([Opera GX for Linux](https://www.opera.com/gx/linux), [Opera's Linux announcement](https://press.opera.com/2026/03/19/opera-gx-gaming-browser-lands-on-linux/)).
- [Arc](https://arc.net/) and standalone Chromium builds are **not** targets for the planned release.
- **Firefox is not a Chrome Web Store-compatible browser** and is not one of the six 1.4.0 Chrome Web Store targets. It is tracked with Safari and other non-Chrome Web Store browsers in the future-candidate list below. Firefox uses Mozilla's own add-on distribution and signing system; Chrome Web Store packages cannot be installed directly in Firefox. The 1.4.0 manifest includes Firefox-specific Gecko metadata, but a Firefox-specific package, API-compatibility review, manual testing and Mozilla signing/distribution are still required. See [Mozilla's WebExtensions guidance](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions) and [add-on signing requirements](https://support.mozilla.org/en-US/kb/add-on-signing-in-firefox).
- A browser's ability to install Chrome Web Store extensions does not, by itself, prove that this particular extension works correctly in it.

### Browser testing status

GitHub Actions runs a synthetic, headless Chromium smoke test. It does not test the extension in six separate desktop browser products or against live Google accounts and pages.

Manual testing in current Chrome, Edge, Brave, Vivaldi, Opera One and Opera GX has **not yet been completed**. Firefox 1.4.0 is a separate candidate and has not been approved or tested. Record each browser's exact version, operating system, installation method and result before describing that browser as verified.

## Future browser compatibility candidates (separate extension stores)

The browsers below are recorded for **future evaluation and possible separate releases**. They are not part of the planned 1.4.0 Chrome Web Store package, and none is approved or verified for this extension yet. Their operating-system availability is the browser's current desktop availability, not a promise that this extension will work there.

| Future browser candidate | macOS | Windows | Linux | Extension distribution route to investigate |
|---|:---:|:---:|:---:|---|
| [Mozilla Firefox](https://www.mozilla.org/firefox/) | Yes | Yes | Yes | Mozilla Add-ons or a separately signed Firefox package. |
| [Apple Safari](https://www.apple.com/safari/) | Yes | No | No | Safari Web Extension packaged inside a macOS app; App Store or Developer ID-signed and notarized distribution. |
| [Zen Browser](https://zen-browser.app/) | Yes | Yes | Yes | Firefox-compatible WebExtension through [Mozilla Add-ons](https://addons.mozilla.org/); test Zen-specific behaviour. |
| [LibreWolf](https://librewolf.net/) | Yes | Yes | Yes | Firefox-compatible add-ons; verify Mozilla Add-ons availability, package signing and browser-specific restrictions. |
| [Waterfox](https://www.waterfox.com/) | Yes | Yes | Yes | Firefox WebExtensions through [Mozilla Add-ons](https://addons.mozilla.org/) or a trusted XPI package. |
| [Floorp](https://floorp.app/) | Yes | Yes | Yes | Firefox-family extension route; verify Mozilla Add-ons installation and API compatibility in Floorp. |

**Separate work required:** Firefox-family browsers can share a Firefox-compatible WebExtension build where their APIs allow it, but each named browser still needs installation and feature testing. Safari needs its own packaging, signing and distribution workflow; Apple documents how to convert existing WebExtensions and distribute Safari extensions through the App Store or Developer ID-signed macOS apps ([Safari Web Extensions](https://developer.apple.com/documentation/safariservices/safari-web-extensions), [distribution](https://developer.apple.com/documentation/safariservices/distributing-your-safari-web-extension)). Zen documents that it installs extensions from Mozilla Add-ons ([Zen extension guide](https://docs.zen-browser.app/user-manual/extensions)); Waterfox documents Mozilla Add-ons and XPI installation ([Waterfox guide](https://www.waterfox.com/support/addons-help/)).

[Arc](https://arc.net/) is **not** included in this separate-store list: although it is not currently a project target, it is Chromium-based and can use Chrome extensions. Standalone Chromium distributions also need to be assessed individually because Chrome Web Store availability can vary by build.

**Not planned for extension support:** Tor Browser is deliberately excluded from the future list. The Tor Project strongly discourages adding extensions because they can weaken privacy protections and make users easier to identify ([Tor Project guidance](https://support.torproject.org/tor-browser/features/plugins/)).

For official installation guidance, see [Microsoft Edge](https://support.microsoft.com/en-us/edge/add-turn-off-or-remove-extensions-in-microsoft-edge), [Brave](https://brave.com/learn/using-chrome-extensions-in-brave/), [Vivaldi](https://help.vivaldi.com/desktop/appearance-customization/extensions/) and [Opera](https://help.opera.com/en/latest/customization/).

## Install for local testing

### Chromium-based browsers

For Chrome, Edge, Brave, Vivaldi, Opera One and Opera GX:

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

### Mozilla Firefox (current 0.1.0 main-branch build only)

These temporary-install instructions apply to the current 0.1.0 build on main. Firefox is not part of the planned 1.4.0 Chromium / Chrome Web Store release.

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

Before submitting the planned Chromium release to the Chrome Web Store, the project needs:

1. The intended feature set implemented and reflected consistently in the source code and manifest.
2. The version in `manifest.json`, `package.json`, documentation, and release notes aligned.
3. Automated checks passing and current manual testing recorded for each browser in the supported browser matrix.
4. Store-ready extension icons, screenshots, descriptions, support details, and a privacy disclosure that matches the actual code.
5. A review of every requested host permission and every supported Google product.
6. A clean, reproducible release package containing only the files required by the extension.

The aim is to publish the extension as one free Chrome Web Store listing. Store approval and availability are determined by Google's review process; publication is not claimed until it has actually been approved.

## Project independence

This is a standalone repository: [conz20/Hide-Gemini-in-Google-Workspace](https://github.com/conz20/Hide-Gemini-in-Google-Workspace). Its code, issues, pull requests, version history, releases, validation, documentation, and maintenance stay here. See [PROJECT_BOUNDARIES.md](PROJECT_BOUNDARIES.md).

## Licensing status

The extension is free to use, but this repository has not been assigned an open-source software licence. Free use does not grant general rights to copy, modify or redistribute the source code. See [LICENSING.md](LICENSING.md) for the current status.

<div align="right">
<details>
<summary>More</summary>

- [Contributing](CONTRIBUTING.md)
- [Security](SECURITY.md)
- [Licensing](LICENSING.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)

</details>
</div>
