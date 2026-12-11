# Hide Gemini in Google Workspace

A free Manifest V3 browser extension that hides Google’s visible AI controls and AI-generated interface panels. It is built for Google Chrome, with one shared Chromium-based codebase intended for Microsoft Edge, Brave, Vivaldi, Opera, Opera GX and Arc where supported.

The only planned store listing is the **Google Chrome Web Store**. No separate extension-store listings are planned.

This repository is completely independent. Its source code, issues, version history, settings, releases and maintenance stay in this repository alone.

## Current status

- Repository version: `0.1.0`.
- The expanded AI catalogue and popup controls are being developed in the open pull request linked below.
- The extension is not yet a published Chrome Web Store product.
- Automated tests are being expanded alongside the feature coverage. Current Google pages still require manual testing in each supported browser.

## One popup, 46 service switches and 72 individual AI feature switches

The toolbar popup is one scrollable page. There is no separate settings page.

- **Hide all AI** turns every service and feature switch on or off.
- The **Google services** section has a separate switch for each supported Google product. Turning a service off makes all AI controls on that service visible, without changing its individual feature settings.
- The **Individual AI features** section lets people choose each AI control separately. A feature switch can only hide something while its service switch is on.
- Each individual switch controls a named AI feature or group of closely related controls.
- **On means hide it. Off means show it.**
- New installations default to hiding all listed features.
- A final catch-all switch hides other visible controls that are clearly labelled AI, Gemini or artificial intelligence.
- Choices are stored with the browser's extension sync storage. The extension does not operate its own account or sync server.
- Changes are applied to open supported Google pages without requiring a page refresh.

The 72 individual feature switches cover:

| Google product | Individual controls |
|---|---|
| Shared Google AI controls | Gemini side panels, Ask Gemini buttons, and other clearly labelled AI controls |
| Google Search | AI Overviews and answers, AI Mode, Personal Intelligence |
| Gmail | Help me write, proofreading and AI replies, AI Inbox and summaries, Gmail Live and voice AI |
| Google Drive | Ask Gemini, Gemini context-menu actions, AI Overviews and file summaries, audio overviews |
| Google Docs | AI writing and editing, Refine, AI menu entries, generated audio, AI content and images |
| Google Sheets | AI function, AI columns, Fill with Gemini, enhanced Smart Fill, Canvas and AI analysis |
| Google Slides | AI side tools, generated images and visuals, video generation |
| Google Meet | AI meeting notes and summaries, speech translation and translated captions |
| Google Chat | Gemini summaries, answers and action items |
| Google Keep | Voice-based AI note creation and Gemini writing |
| Google Forms | Create forms with Gemini |
| YouTube | Ask YouTube, AI video summaries and AI dubbing |
| YouTube Studio | Ask Studio, creator assistant, AI titles and thumbnails |
| Google Maps | Ask Maps and Gemini navigation |
| Google Photos | Ask Photos, AI photo and video creation and editing |
| Google Calendar | Gemini and AI scheduling or summaries |
| Google Ads | AI ad creation and generated assets |
| Google Cloud | Gemini, Cloud Assist and Code Assist |
| Google Developers and Analytics | AI coding help, AI summaries and Ask Advisor |
| Google Voice | AI call notes, call summaries and transcription |
| Google Colab | Gemini chat, AI autocompletion, code generation and explanation, error fixing, Data Science Agent |
| Workspace Studio | Gemini-built automation flows and AI-powered workflow steps |
| Google Vids | AI video creation, voiceovers, avatars, images, music and background removal |
| Standalone Google AI apps | Gemini, NotebookLM, Google AI Studio and Google Labs |
| Google Labs apps | Pomelli, Stitch, Opal, Jules (legacy), CC, Google Flow, Flow Music, Project Genie, Stax, Learn Your Way, Vantage, Pillowfort, Tabletop, Disco, Playground, Play with Putty, Co-Scientist Workbench and Stitch Loop |

The standalone AI destinations and experiments are hidden behind a notice by default. Turn their individual feature switches off to open them normally, or turn off the corresponding service switch. The service switch takes precedence and leaves the entire destination visible. Google says Jules will wind down on December 31, 2026; it is included as a legacy destination, not a continuing service.

## How detection works

The extension checks accessible labels, titles, tooltips and text on interactive controls. It also checks the headings of labelled AI panels. It watches for controls added or changed after the page loads.

It aims to hide **visible AI features**, not ordinary actions. For example, a normal Search, Write, Reply or Create button is not hidden just because it uses one of those words. A button labelled AI or Gemini is treated as AI-related. Ordinary Calendar invitations and RSVP controls are protected; a meeting whose title merely mentions Gemini is not treated as an AI control.

Google changes page layouts and names frequently. The catch-all AI switch helps cover new labelled AI controls, but an unlabeled or unrecognisable interface may still get through.

## Supported Google websites

The current manifest grants access only to the listed Google hosts and Search routes. It does not grant general access to every website.

| Google product | Website coverage |
|---|---|
| Google Search | Search homepage, `/search` and `/ai` routes on the 187 domains in Google's published supported-domain list, apex and `www` hosts |
| Gmail | `mail.google.com` |
| Drive | `drive.google.com` |
| Docs, Sheets and Slides | `docs.google.com` |
| Calendar | `calendar.google.com` |
| Meet | `meet.google.com` |
| Chat | `chat.google.com` |
| Keep | `keep.google.com` |
| Sites | `sites.google.com` |
| Forms | `forms.google.com` |
| YouTube | `youtube.com`, `www.youtube.com`, `m.youtube.com` |
| YouTube Studio | `studio.youtube.com` |
| Google Analytics | `analytics.google.com` |
| Google Ads | `ads.google.com` |
| Google Cloud Console | `console.cloud.google.com` |
| Google Developers | `developers.google.com` |
| Google Maps | `maps.google.com` |
| Google Photos | `photos.google.com` |
| Gemini | `gemini.google.com` |
| NotebookLM | `notebooklm.google.com` |
| Google AI Studio | `aistudio.google.com` |
| Google Labs | `labs.google` (including its named experiment paths) |
| Google Vids | `vids.google.com` |
| Google Voice | `voice.google.com` |
| Google Colab | `colab.research.google.com` |
| CC family agent | `labs.google.com/cc` |
| Workspace Studio | `studio.workspace.google.com` |
| Google Flow | `flow.google`, plus its Labs route |
| Google Flow Music | `flowmusic.app` |
| Stax | `stax.withgoogle.com` |
| Learn Your Way | `learnyourway.withgoogle.com` |
| Vantage | `research.google.com/p/vantage` |
| Pillowfort, Tabletop, Disco, Playground, Play with Putty, Co-Scientist Workbench | Their named paths on `labs.google` |
| Stitch Loop | `stitch.google` |
| Project Genie | `labs.google/projectgenie` |
| Pomelli | `labs.google.com` |
| Stitch | `stitch.withgoogle.com` |
| Opal | `opal.google` |
| Jules (legacy) | `jules.google` |

Google Search access is restricted to the homepage, `/search` and `/ai` routes on each listed domain. The extension does not receive broad access to all Google pages or unrelated sites. Google's [published Search domain list](https://www.google.com/supported_domains) may change.

## Chrome's built-in Gemini controls

A normal browser extension cannot change Chrome's own toolbar, menus or internal Settings pages. This extension therefore cannot remove Chrome's native Gemini button or browser-level AI controls.

To hide Chrome's own Gemini button, use Chrome's setting:

1. Open Chrome **Settings**.
2. Open **AI innovations**.
3. Select **Gemini in Chrome**.
4. Under **Preferences**, turn off **Show Gemini at the top of the browser**.

Google's instructions are in [Manage Gemini in Chrome](https://support.google.com/chrome/answer/16283624). This is a Chrome setting, not an extension setting.

## Install for local testing in Chrome

1. Download or clone this repository.
2. Open `chrome://extensions`.
3. Turn on **Developer mode**.
4. Select **Load unpacked**.
5. Choose the repository folder containing `manifest.json`.

The published product is planned as one free Google Chrome Web Store listing. Other Chromium browsers may use the same extension package, but their installation prompts and compatibility must be checked separately.

## Privacy and permissions

The extension requests only the browser's `storage` permission for the popup preferences. It does not operate a project account, subscription, telemetry, advertising, analytics, crash reporting or remote AI service. It does not send page text, emails, documents, messages or files to an extension server.

The browser manages `chrome.storage.sync`. When browser extension sync is enabled, the browser may sync the small settings object between the user's browser profiles. The extension itself does not make network requests or run remotely hosted code.

See [PRIVACY.md](PRIVACY.md) for details.

## Tests and development

No third-party npm packages are required. Use Node.js 20 or newer.

Run the automated checks:

```sh
npm test
```

The GitHub Actions workflow checks JavaScript syntax and runs the tests. Manual checks for the popup, all feature groups, dedicated AI pages and browser compatibility are documented in [TESTING.md](TESTING.md).

## Important limitations

- This extension hides visible controls and panels. It does not disable Google's underlying AI services, models, account settings or server-side processing.
- Google Chrome's native browser toolbar and internal Settings UI cannot be changed by a normal extension. Use the Chrome setting above to hide its Gemini toolbar button.
- Unlabelled features, AI that works invisibly in the background, or a new Google interface that does not expose recognisable labels may not be detected.
- Google may change or rename features. The catch-all switch is a safety net, not a guarantee that every possible AI feature will always be found.
- The extension is intended for desktop browsers. It does not modify Google's native mobile apps or on-device AI apps. Google's Dreambeans, AI Edge Foresight and AI Edge Eloquent are native mobile/on-device experiences and cannot be controlled from a desktop browser extension.
- Browser compatibility must be verified separately in Chrome, Edge, Brave, Vivaldi, Opera, Opera GX and Arc where available.

## Chrome Web Store release checklist

Before the one Chrome Web Store listing is submitted, the project needs:

1. The full set of feature switches and supported pages verified against current Google interfaces.
2. Automated tests passing on the exact pull request head.
3. Manual testing in Chrome and the other intended Chromium browsers recorded.
4. Store icons, screenshots, listing text and support information prepared.
5. The privacy declaration checked against the final code and permission list.
6. A clean, reproducible extension package.

A store listing or approval is not claimed until Google has reviewed and approved it.

## Project independence

This is a standalone repository: [conz20/Hide-Gemini-in-Google-Workspace](https://github.com/conz20/Hide-Gemini-in-Google-Workspace). Its source, code, issues, branches, pull requests, release history, documentation, validation and maintenance remain here.
