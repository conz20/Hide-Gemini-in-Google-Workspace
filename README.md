# Hide Gemini in Google Workspace

A free Manifest V3 browser extension that hides Google’s visible AI controls and AI-generated interface panels. The planned 1.4.0 release targets six desktop Chromium browsers: Google Chrome, Microsoft Edge, Brave, Vivaldi, Opera One and Opera GX. Firefox installation notes apply only to the separate 0.1.0 build currently on `main`.

The only planned store listing is the **Google Chrome Web Store**. No separate extension-store listings are planned. See [STORE_LISTING.md](STORE_LISTING.md) for the prepared listing draft.

This repository is completely independent. Its source code, issues, version history, settings, releases and maintenance stay in this repository alone.

## Current status

- Development version: `1.4.0` in the development branch's manifest and package metadata. This is not a public release.
- The expanded implementation remains in [draft pull request #5](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/pull/5) on `feature/in-popup-ai-toggles`; `main` has not been changed.
- The development branch now combines the original full settings-page requirement with the expanded 48 Google service switches and 88 individual AI feature switches.
- The expanded implementation is being developed on `feature/in-popup-ai-toggles` and remains in draft [pull request #5](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/pull/5). It has not been merged into `main`.
- The latest fully completed validation run is recorded in the pull request. GitHub Actions runs JavaScript syntax checks, unit tests, package verification and a synthetic headless Chromium smoke test. Live Google-page and per-browser manual testing are still required.
- The Chromium fixture is synthetic and local; it does not prove that every live Google interface is covered. Manual testing in Chrome, Edge, Brave, Vivaldi, Opera and Opera GX, and Chrome Web Store submission, are still outstanding.

## Toolbar popup, full settings page, 48 service switches and 88 feature switches

The toolbar popup is the quick-control page. It includes the master switch, all 48 Google service switches and all 88 individual feature switches. Select **Open full settings** to open the dedicated, full-size options page. Both pages use the same browser storage and update supported pages that are already open.

- **Hide all AI** turns every service and feature switch on or off.
- The **Google services** section has a separate switch for each supported Google product. Turning a service off makes all AI controls on that service visible, without changing its individual feature settings.
- The **Individual AI features** section lets people choose each AI control separately. A feature switch can only hide something while its service switch is on.
- Each individual switch controls a named AI feature or group of closely related controls.
- **On means hide it. Off means show it.**
- New installations default to hiding all listed features.
- A final catch-all switch hides other visible controls that are clearly labelled AI, Gemini or artificial intelligence.
- The extension uses browser sync storage when available and falls back to local extension storage when sync is unavailable. In browsers using local storage, preferences stay within that browser profile and are not synchronised across browsers or devices. The extension does not operate its own account or sync server.
- Changes are applied to open supported Google pages without requiring a page refresh.

The 88 individual feature switches cover:

| Google product | Individual controls |
|---|---|
| Shared Google AI controls | Gemini side panels, Ask Gemini buttons, the Gemini agent, personal/team minis and agent hand-off actions, and other clearly labelled AI controls |
| Google Search | AI Overviews and answers, AI Mode, Personal Intelligence |
| Gmail | Help me write, proofreading and AI replies, AI Inbox, Suggested to-dos, Topics to catch up on, Bundled for you and summaries, Gmail Live and voice AI, Help me schedule, Gemini agent and personal/team minis |
| Google Drive | Ask Gemini, Gemini context-menu actions, AI Overviews and file summaries, audio overviews, Catch me up, Organize my files, Gemini agent and minis |
| Google Docs | AI writing and editing, Refine, AI menu entries, generated audio, personalized documents, summaries, AI content and images, Gemini agent and minis |
| Google Sheets | AI function, AI columns, Fill with Gemini, enhanced Smart Fill, Canvas, AI analysis and generated insights, Gemini agent and minis |
| Google Slides | AI side tools, generated and edited slides, generated images and visuals, video generation and background removal, Gemini agent and minis |
| Google Meet | Ask Gemini, AI meeting notes and summaries, speech translation and translated captions, generated backgrounds, Studio effects and adaptive audio |
| Google Chat | Ask Gemini, AI Overviews, answers, conversation and file summaries, automated Meet recap cards, action items, automatic translation, Gemini agent and personal/team minis |
| Google Keep | Voice-based AI note creation and Gemini writing |
| Google Forms | Create forms with Gemini, generate questions and summarize responses |
| YouTube | Ask YouTube, AI video summaries and AI dubbing |
| YouTube Studio | Ask Studio, creator assistant, AI titles and thumbnails |
| Google Maps | Ask Maps and Gemini navigation |
| Google Photos | AI photo and video creation and editing on the web. Ask Photos is currently not available on the web. |
| Google Shopping | AI virtual try-on for clothing in Search and Shopping results |
| Google Calendar | Gemini and AI scheduling or summaries |
| Google Ads | AI ad creation and generated assets |
| Google Cloud | Gemini, Cloud Assist and Code Assist |
| Google Developers and Analytics | AI coding help, AI summaries and Ask Advisor |
| Google Voice | AI call notes, call summaries and transcription |
| Google Colab | Gemini chat, AI autocompletion, code generation and explanation, error fixing, Data Science Agent |
| Workspace Studio | Gemini-built automation flows and AI-powered workflow steps |
| Google Vids | AI video creation, voiceovers, avatars, images, music and background removal |
| Standalone Google AI apps | Gemini, Gemini Notebook (formerly NotebookLM), Google AI Studio, Google Labs and Firebase Studio (legacy) |
| Google Labs apps | Pomelli, Stitch, Opal, Jules (legacy), CC, Google Flow, Flow Music, Project Genie, Stax, Learn Your Way, Vantage, Pillowfort, Tabletop, Disco, Playground, Play with Putty, Co-Scientist Workbench and Stitch Loop |

The standalone AI destinations and experiments are hidden behind a notice by default. Turn their individual feature switches off to open them normally, or turn off the corresponding service switch. The service switch takes precedence and leaves the entire destination visible.

Firebase Studio is a legacy web AI development environment. Google disabled new workspace creation and new sign-ups on June 22, 2026, disabled workspace sharing on December 2, 2026, and plans to shut the service down on March 22, 2027. The extension's switch is for existing workspaces only. See Google's [Firebase Studio release notes](https://firebase.google.com/support/release-notes/firebase-studio) and [sunset and migration guide](https://firebase.google.com/docs/studio/migrating-project).

Mixboard is not included because Google took it offline on September 28, 2026. Google announced that Jules will wind down on December 31, 2026; Jules became read-only on November 11, 2026. Its switch is retained as a legacy destination, not as a claim that Jules is an active, fully available service. See the [Jules turndown announcement](https://jules.google/docs/changelog/2026-10-29).

## How detection works

The detector checks accessible names and visible text on interactive controls. It reads direct ARIA labels, text connected through `aria-labelledby` and `aria-describedby`, and common tooltip attributes used by Google interfaces. Tooltip and title text are fallback sources for icon-only controls; they do not override an ordinary accessible name such as **Save** or **Reply**. It also recognises common AI answer-panel headings in ARIA-labelled containers, plain sections/articles and small generic `div` containers, including cards with only a short answer after the recognised heading. Current targeted labels include the Gemini agent and personal/team minis, Gmail AI Inbox sections such as Suggested to-dos and Topics to catch up on, and automated meeting recap cards in Google Chat. The extension watches for relevant label, tooltip, text and page changes after the page loads.

It aims to hide **visible AI features**, not ordinary actions. For example, a normal Search, Write, Reply, Save or Create button is not hidden just because it uses one of those words or has an unrelated Gemini tooltip. An exact AI/Gemini control label or a label naming a recognised AI feature is hidden. An incidental mention such as **Read about Gemini** is not enough by itself. Ordinary Calendar invitations and RSVP actions remain protected.

Google changes page layouts and names frequently. These improvements cover more common accessible-name and panel patterns, but they cannot identify a control whose interface exposes no useful label, heading, relationship or feature text. The catch-all AI switch remains a safety net rather than a guarantee.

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
| Google Shopping | `shopping.google.com`, plus `/shopping` routes on Google's Search domains |
| Gemini | `gemini.google.com` |
| Gemini Notebook (formerly NotebookLM) | `notebooklm.google.com` |
| Google AI Studio | `aistudio.google.com` |
| Google Labs | `labs.google` (including its named experiment paths, including `/science`) |
| Google Vids | `vids.google.com` |
| Google Voice | `voice.google.com` |
| Google Colab | `colab.research.google.com` |
| CC family agent | `labs.google.com/cc` |
| Google Labs Science tools | `labs.google/science` |
| Firebase Studio (legacy) | `studio.firebase.google.com` |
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

## Chrome's built-in AI controls

A browser extension cannot remove Chrome's own address-bar buttons, toolbar controls, browser Settings, on-device models or Gemini account permissions. These are separate Chrome or Gemini settings and must be changed directly. Their availability and labels can vary by Chrome version, operating system and staged rollout.

1. **Hide AI Mode in the address bar:** right-click the address bar and turn off **Always show AI Mode**. This hides AI Mode and the related **Add tabs and more** entry point. See [Use AI Mode in Chrome](https://support.google.com/chrome/answer/16704170).
2. **Hide the Gemini toolbar button:** open Chrome **Settings → AI innovations → Gemini in Chrome**. Under **Preferences**, turn off **Show Gemini at the top of the browser**. You can also turn off the Mac menu-bar or Windows system-tray option if it appears. See [Manage Gemini in Chrome](https://support.google.com/chrome/answer/16283624).
3. **Turn off Chrome's on-device generative AI models:** open **Settings → AI innovations** and switch **On-device AI** off. Google says this removes downloaded on-device models and prevents them being downloaded again while the setting is off. This does not turn off every AI feature: features that use cloud services may still work. See [Manage on-device Generative AI models in Chrome](https://support.google.com/chrome/answer/16961953).
4. **Turn off Gemini media understanding:** open Chrome's Gemini settings at chrome://settings/ai/gemini and turn off **Media understanding**, where that setting is available. This is a Chrome feature setting, not a switch in this extension. See [Use Gemini in Chrome](https://support.google.com/chrome/answer/16283624).
5. **Disconnect Gemini Connected Apps:** in Gemini in Chrome, open **More → Settings & help → Personal Intelligence → Connected Apps**, then turn off the apps you do not want connected. Google notes that disconnecting an app here applies across Gemini Apps, including Gemini in Chrome; it is not limited to this extension. See [Customize your Gemini in Chrome experience](https://support.google.com/chrome/answer/16988996).

These controls are separate from the extension. The extension does not change Chrome settings, disconnect Google apps, disable Google's AI models or change your Google account.

## Install for local testing

### Chromium-based desktop browsers

For Chrome, Edge, Brave, Vivaldi, Opera One and Opera GX:

1. Download or clone this repository.
2. Open the browser's extensions management page. This is usually `chrome://extensions`; Microsoft Edge uses `edge://extensions`.
3. Turn on **Developer mode**.
4. Select **Load unpacked**.
5. Choose the repository folder containing `manifest.json`.

Opera One and Opera GX may require Opera's official **Install Chrome Extensions** add-on to install items from the Chrome Web Store. Local unpacked testing uses the browser's extensions management page.

### Firefox (current 0.1.0 main-branch build only)

These temporary-install steps apply only to the older 0.1.0 code on `main`. Firefox is not part of the planned 1.4.0 Chromium / Chrome Web Store release.

1. Download or clone this repository.
2. Open `about:debugging#/runtime/this-firefox`.
3. Select **Load Temporary Add-on**.
4. Choose this repository's `manifest.json` file.

A temporary Firefox add-on is removed when Firefox restarts. Public Firefox distribution requires a signed add-on.

## Supported desktop browsers and operating systems

The planned release is one Chromium Manifest V3 extension package, with one Google Chrome Web Store listing. The named desktop browser targets and their vendor-published operating-system availability are:

| Browser | Chrome Web Store / extension installation | macOS | Windows | Linux |
|---|---|:---:|:---:|:---:|
| [Google Chrome](https://www.google.com/chrome/) | Native Chrome Web Store ([Google install help](https://support.google.com/chrome_webstore/answer/2664769)) | Yes | Yes | Yes |
| [Microsoft Edge](https://www.microsoft.com/edge/download) | Chrome Web Store; allow extensions from other stores when prompted ([Microsoft install steps](https://support.microsoft.com/en-us/edge/add-turn-off-or-remove-extensions-in-microsoft-edge)) | Yes | Yes | Yes |
| [Brave](https://brave.com/download/) | Chrome Web Store; the store offers **Add to Brave** ([Brave guidance](https://brave.com/learn/using-chrome-extensions-in-brave/)) | Yes | Yes | Yes |
| [Vivaldi](https://vivaldi.com/download/) | Chrome Web Store; Web Store access may need to be enabled in Vivaldi settings ([Vivaldi guidance](https://help.vivaldi.com/desktop/appearance-customization/extensions/)) | Yes | Yes | Yes |
| [Opera One](https://www.opera.com/download) | Chrome Web Store; follow the current **Add to Opera** installation flow ([Opera guidance](https://help.opera.com/en/latest/customization/)) | Yes | Yes | Yes |
| [Opera GX](https://www.opera.com/gx/linux) | Chrome Web Store; follow the current **Add to Opera** installation flow ([Opera guidance](https://help.opera.com/en/latest/customization/)) | Yes | Yes | Yes |

Yes means the browser vendor provides a desktop version for that operating system. It does **not** mean Hide Gemini has passed a manual test there. Manual testing in all six browsers remains outstanding.

**Compatibility notes:** Chrome, Edge, Brave, Vivaldi, Opera One and Opera GX are the six named targets for the planned 1.4.0 Chromium release. Arc and standalone Chromium builds are not targets. Firefox is a separate browser family; the older 0.1.0 build on `main` has temporary Firefox installation instructions, but this does not establish Firefox as a target for 1.4.0. A browser's ability to install Chrome Web Store extensions does not prove that this extension itself works correctly there.

The Chrome Web Store is the only planned extension-store listing. Edge, Brave and Vivaldi each document Chrome Web Store installation. Opera's help page still describes the **Install Chrome Extensions** add-on, while Opera forum moderators have also explained that newer builds can install Chrome Web Store extensions directly. Follow the current **Add to Opera** prompt and install a helper add-on only when the current browser's own instructions require it ([Opera help](https://help.opera.com/en/latest/customization/), [Opera forum guidance](https://forums.opera.com/topic/72036/duplicated-install-chrome-extensions-is-no-longer-available-in-opera-extensions-store/2?lang=en-GB)). Opera GX is officially available on Linux as well as macOS and Windows ([Opera GX for Linux](https://www.opera.com/gx/linux), [Opera's Linux announcement](https://press.opera.com/2026/03/19/opera-gx-gaming-browser-lands-on-linux/)).

Arc and standalone Chromium builds are not targets. Firefox is a separate browser family and is not included in this planned Chromium / Chrome Web Store release.

## Privacy and permissions

The extension requests only the browser's `storage` permission for the popup preferences. The manifest does not declare a separate `host_permissions` list or request broad all-sites access; page access is defined by the explicit, service-specific content-script match patterns in `manifest.json`. It does not operate a project account, subscription, telemetry, advertising, analytics, crash reporting or remote AI service. It does not send page text, emails, documents, messages or files to an extension server.

The extension uses the browser's sync storage when that API is available and falls back to local extension storage when it is not. Preferences saved through local storage stay within that browser profile and are not synchronised between browsers or devices. The extension does not run its own sync server, make network requests or load remotely hosted code.

See [PRIVACY.md](PRIVACY.md) for details.

## Tests and development

No third-party npm packages are required. Use Node.js 20 or newer.

Run the automated checks:

```sh
npm test
```

The GitHub Actions workflow checks JavaScript syntax, runs the unit tests, packages the extension, and launches it in headless Chromium to check the popup, options page and live feature/service switches against a local Google-page fixture. The fixture is synthetic: it does not sign in to Google or test live Google pages, and it must not be treated as proof of live-site detection. Manual testing in the intended browsers is still required. See [TESTING.md](TESTING.md).

## Important limitations

- This extension hides visible controls and panels. It does not disable Google's underlying AI services, models, account settings or server-side processing.
- Google Chrome's native browser toolbar and internal Settings UI cannot be changed by a normal extension. Use the Chrome setting above to hide its Gemini toolbar button.
- Unlabelled features, AI that works invisibly in the background, or a new Google interface that does not expose recognisable labels may not be detected.
- Google may change or rename features. The catch-all switch is a safety net, not a guarantee that every possible AI feature will always be found.
- The extension is intended for desktop browsers. It does not modify Google's native mobile apps or on-device AI apps. Google's Ask Photos and Translate AI conversation practice are currently mobile-app features; Dreambeans, AI Edge Foresight and AI Edge Eloquent are native mobile/on-device experiences. Google's Antigravity is a local desktop IDE, not a website. These cannot be controlled from a desktop browser extension.
- Browser compatibility must be verified separately in Chrome, Edge, Brave, Vivaldi, Opera and Opera GX. Arc is not a target.

## Chrome Web Store release checklist

Before the one Chrome Web Store listing is submitted, the project needs:

1. The full set of feature switches and supported pages verified against current Google interfaces.
2. Automated tests passing on the exact pull request head.
3. Manual testing in Chrome and the other intended Chromium browsers recorded.
4. Store icons, screenshots, listing text and support information prepared.
5. The privacy declaration checked against the final code and permission list.
6. A clean, reproducible extension package created by `npm run package` and verified by GitHub Actions.
7. A final Chrome Web Store privacy and permission review, plus screenshots captured from a real supported browser session.

A store listing or approval is not claimed until Google has reviewed and approved it.

## Project independence

This is a standalone repository: [conz20/Hide-Gemini-in-Google-Workspace](https://github.com/conz20/Hide-Gemini-in-Google-Workspace). Its source, code, issues, branches, pull requests, release history, documentation, validation and maintenance remain here.
