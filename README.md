# Hide Gemini in Google Workspace

A free Manifest V3 browser extension that hides Google’s visible AI controls and AI-generated interface panels. The 1.4.0 implementation is merged into `main` and is prepared for one Google Chrome Web Store listing and six desktop Chromium browsers: Google Chrome, Microsoft Edge, Brave, Vivaldi, Opera One and Opera GX. Other browser families are reserved for separate future extension projects.

The only planned store listing is the **Google Chrome Web Store**. No separate extension-store listings are planned. See [STORE_LISTING.md](STORE_LISTING.md) for the prepared listing draft.

This repository is completely independent. Its source code, issues, version history, settings, releases and maintenance stay in this repository alone.

## Current status

- Version: `1.4.0` is merged into `main`. It is not yet a public Chrome Web Store release.
- The 1.4.0 implementation was first merged into `main` through [pull request #5](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/pull/5) on 12 December 2026. The final product-by-product settings refinements were then merged through PRs #10–#13, with [PR #13](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/pull/13) completing the 89-control layout. The Chrome Web Store listing has not been submitted or published.
- The extension uses its own deep-teal accent and warm-neutral surfaces, with Arial/system sans-serif typography. Google product artwork appears only beside the matching service names as identification; the extension keeps its own name, layout and visual identity. The extension-name trademark requirement remains a separate store-release gate.
- The toolbar popup is a compact 360×600-pixel extension window with one vertical scrolling list. All 48 service rows and the shared Workspace section now display local images: 30 product SVGs plus 9 Google-hosted site favicons and the Google Flow app icon from the official TestFlight listing, mapped across the remaining 19 rows. Experiments hosted under the same Google Labs hostname share that site's favicon. Stitch Loop reuses the current Stitch site favicon because its legacy `stitch.google` hostname no longer resolves. All images are inside the extension package; the popup makes no network requests when opened. The site favicons and Google Flow app icon are fetched during the GitHub release-package build. See [GOOGLE_BRAND_ASSET_REVIEW.md](GOOGLE_BRAND_ASSET_REVIEW.md) and [the icon source and licence notes](assets/service-icons/README.md). Every product's individual-options dropdown starts expanded, so its switches appear directly beneath that product. Each dropdown can still be collapsed to shorten the list. Individual feature names and explanations are stacked on separate lines with clear spacing in both views; the compact popup continues to hide the longer explanations.
- GitHub Actions verified the final redesigned `main` build in [post-merge run #662](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/actions/runs/48952642925): all 7 jobs passed. The complete Node test run reported 109 tests: 107 passed, 0 failed and 2 skipped; the six browser jobs run separately. The 1.4.0 ZIP was rebuilt, passed archive-integrity validation and was accompanied by a SHA-256 sidecar. All six browser jobs downloaded and tested the same package: Chrome, Edge, Brave, Vivaldi, Opera One and Opera GX. Chrome, Edge, Brave, Opera One and Opera GX ran the synthetic page-fixture and live settings-sync checks; Vivaldi passed the popup/options-page smoke test. The listing screenshots and promotional image were regenerated from the real extension UI. Standard GitHub-hosted Ubuntu runners were used; no paid or self-hosted runners were used.
- The final original-palette change was merged into `main` through [PR #18](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/pull/18). Its exact source commit passed [validation run #669](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/actions/runs/48954256982) before merge: all 7 jobs passed, including Chrome, Edge, Brave, Vivaldi, Opera One and Opera GX. The complete Node test run reported 110 tests: 108 passed, 0 failed and 2 skipped. The rebuilt 1.4.0 package and new listing screenshots were produced and reviewed. The package now uses the extension's deep-teal and warm-neutral palette.
- The earlier package and listing screenshots from run #662 are superseded by the original-palette package and screenshots from PR #18 validation run #669.
- The neutral-monogram and promotional-artwork update is in [PR #20](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/pull/20). Its final source passed [validation run #676](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/actions/runs/48957607962): all 7 jobs passed, including Chrome, Edge, Brave, Vivaldi, Opera One and Opera GX; `npm test` reported 111 tests, 109 passed, 0 failed and 2 skipped. The package artifact is [#16609507893](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/actions/runs/48957607962/artifacts/16609507893); its inner ZIP SHA-256 is `175e77c78d009d334c14cfa31e16fdcd676b4e0ed2bd382a8f4496cb847ce5b5`. The listing assets are [artifact #16609553154](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/actions/runs/48957607962/artifacts/16609553154). PR #20 was merged into `main` on 12 December 2026 (merge commit `2f3ef74655cecdef88b7add0200c7c090518e9c3`). The post-merge `main` validation run #679 was queued when this documentation update was prepared.
- The latest rebuilt package is the [run #669 1.4.0 package artifact](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/actions/runs/48954256982/artifacts/16607848988), accompanied by its SHA-256 sidecar. I downloaded the package and confirmed the sidecar matches SHA-256 `8a7eb7daabd2d9ead3c3adccfeafb38adf002843cdc57999e8228304ec66d8a4`. The package manifest reports version `1.4.0`, declares only the `storage` API permission and contains 1,536 unique HTTPS content-script match patterns. The regenerated Chrome Web Store listing screenshots and promotional image are in [run #669 listing-assets artifact](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/actions/runs/48954256982/artifacts/16608057219).
- The browser matrix uses local synthetic Google-page fixtures, not live Google accounts. Chrome, Edge, Brave, Opera One and Opera GX ran the full page-level hiding and live-settings checks. Vivaldi passed its popup/options-page smoke test. Real Google-page checks and post-publication store-install checks remain outstanding.
- The repository is public, and `PRIVACY.md` and `SUPPORT.md` are hosted as public GitHub HTTPS pages. The redesigned 1280×800 screenshots and 440×280 promotional image have been visually reviewed. The owner still needs to confirm the URLs in a signed-out browser and complete the Chrome Web Store dashboard and submission.
- See [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md) for every remaining release gate.

## Toolbar popup, full settings page, 48 product/service switches and 89 individual feature switches

The settings list is arranged in the following 13 groups, in this order: Search and shopping; Gmail; YouTube; Creator tools; Maps; Photos; Google Workspace; Business; Analytics; Developer tools; Cloud; Google AI apps; and Labs and experiments. Shared Gemini controls remain in their own separate section. Every service keeps its existing Hide all switch and individual feature dropdown. Each service and family displays a plain-language status: **All hidden**, **Some hidden** or **All visible**. The category grouping is presentation only and does not change saved setting keys or remove any existing feature. **On means hide; off means show.**

The toolbar popup is the quick-control page, fixed to a compact **360×600-pixel** size. It contains the global Hide all switch and all 48 product/service Hide all switches. Each product has its own dropdown containing its individual feature switches (89 in total across products and shared controls). Dropdowns start expanded, and the list scrolls vertically within the popup. The full settings page uses the same product-by-product arrangement. Select **Open full settings** to open the separate single-column options page, which flows normally and is capped at 720 pixels wide. Both views share browser storage, listen for changes made in the other settings view and update supported pages that are already open. When both views are open, their switches update in place without rebuilding the interface.

- **Hide all AI features** at the top controls every supported product and the shared Google AI controls at once.
- Every product has its own clearly labelled **Hide all** switch. Its **Individual options** dropdown sits immediately underneath, with a separate switch for each supported AI feature.
- Turning a product's **Hide all** switch off turns off the individual feature switches in that product. You can then turn any single feature back on without turning the others back on. The product switch shows a partial state when only some individual options are on.
- Google Search and Google Shopping have separate virtual try-on switches. The four controls that apply across multiple Workspace apps are grouped separately under **Across Google Workspace**.
- All 48 service rows display an image beside their name. Matching product artwork is used where available; the remaining service rows use the favicon of their official website. Experiments on the same Google Labs hostname share the Labs favicon instead of showing an unrelated product logo.
- Product dropdowns start expanded, and each can be closed or reopened. The toolbar popup and full settings page use the same vertical product list, ordered as Search and shopping, Gmail, YouTube, Creator tools, Maps, Photos, Google Workspace, Business, Analytics, Developer tools, Cloud, Google AI apps, and Labs and experiments.
- **On means hide it. Off means show it.**
- New installations default to hiding all listed features.
- A final catch-all switch hides other visible controls that are clearly labelled AI, Gemini or artificial intelligence.
- The extension uses browser sync storage when available and falls back to local extension storage when sync is unavailable. In browsers using local storage, preferences stay within that browser profile and are not synchronised across browsers or devices. The extension does not operate its own account or sync server.
- Changes are applied to open supported Google pages without requiring a page refresh.

The 89 individual feature switches cover:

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

The detector checks accessible names and DOM text in interactive controls and candidate interface elements. It reads direct ARIA labels, text connected through `aria-labelledby` and `aria-describedby`, common tooltip attributes, and text inside accessibility-labelled elements or recognised AI-panel candidates. Some candidate text may be inside collapsed or currently hidden interface elements. Tooltip and title text are fallback sources for icon-only controls; they do not override an ordinary accessible name such as **Save** or **Reply**. It also recognises common AI answer-panel headings in ARIA-labelled containers, plain sections/articles and small generic `div` containers, including cards with only a short answer after the recognised heading. Current targeted labels include the Gemini agent and personal/team minis, Gmail AI Inbox sections such as Suggested to-dos and Topics to catch up on, and automated meeting recap cards in Google Chat. The extension watches for relevant label, tooltip, text and page changes after the page loads.

It aims to hide **visible AI features**, not ordinary actions. For example, a normal Search, Write, Reply, Save or Create button is not hidden just because it uses one of those words or has an unrelated Gemini tooltip. An exact AI/Gemini control label or a label naming a recognised AI feature is hidden. An incidental mention such as **Read about Gemini** is not enough by itself. Ordinary Calendar invitations and RSVP actions remain protected.

Google changes page layouts and names frequently. These improvements cover more common accessible-name and panel patterns, but they cannot identify a control whose interface exposes no useful label, heading, relationship or feature text. The catch-all AI switch remains a safety net rather than a guarantee.

## Supported Google websites

The current manifest grants access only to the listed Google-owned service hosts and Search routes, plus the official Google Flow Music hosts `flowmusic.app` and `www.flowmusic.app`. It does not grant general access to every website.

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

Google Search access is restricted to the homepage, `/search`, `/ai` and `/shopping` routes on each listed domain. The extension does not receive broad access to all Google pages or unrelated sites. Google's [published Search domain list](https://www.google.com/supported_domains) may change.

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

For Opera One and Opera GX, follow the current steps shown by Opera. Opera's official help currently describes installing the **Install Chrome extensions** add-on from Opera's add-ons store before selecting **Add to Opera** on the Chrome Web Store. The exact flow can change between browser versions; use a helper only when Opera's current instructions require it. Local unpacked testing uses the browser's extensions management page.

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

Yes means the browser vendor provides a desktop version for that operating system. The GitHub Actions matrix checks the Linux vendor builds of Edge, Brave, Vivaldi, Opera One and Opera GX, plus Google's official Chrome for Testing build on the stable Chrome engine. Live Google-page checks and post-publication installation from the Chrome Web Store in retail Chrome remain outstanding.

**Compatibility notes:** Chrome, Edge, Brave, Vivaldi, Opera One and Opera GX are the six named targets for the planned 1.4.0 Chromium release. Arc and standalone Chromium builds are not targets. Firefox, Safari and other non-Chromium families are reserved for separate future extension projects, not this 1.4.0 release. A browser's ability to install Chrome Web Store extensions does not prove that this extension itself works correctly there.

The Chrome Web Store is the only planned extension-store listing. Edge, Brave and Vivaldi each document Chrome Web Store installation. Opera's official help currently says to install the **Install Chrome extensions** add-on from Opera's add-ons store before choosing **Add to Opera** in the Chrome Web Store. Follow the instructions shown by the exact Opera version being tested ([Opera help](https://help.opera.com/en/latest/customization/)). Opera GX is officially available on Linux as well as macOS and Windows ([Opera GX for Linux](https://www.opera.com/gx/linux), [Opera's Linux announcement](https://press.opera.com/2026/03/19/opera-gx-gaming-browser-lands-on-linux/)).

Arc and standalone Chromium builds are not targets. Firefox, Safari and other non-Chromium browser families are not part of this release. They are reserved for separate future extension projects, with their own packages, testing and distribution.

## Future separate browser projects (not part of 1.4.0)

These browsers are recorded as possible **separate future extension projects or ports**. They are not targets for the current 1.4.0 release, are not included in its Chrome Web Store package, and are not being described as supported. Each future version would need its own compatible build, testing and distribution route.

| Future browser project | macOS | Windows | Linux | Separate distribution route to investigate |
|---|:---:|:---:|:---:|---|
| [Mozilla Firefox](https://www.mozilla.org/firefox/) | Yes | Yes | Yes | Mozilla Add-ons or a separately signed Firefox package. |
| [Apple Safari](https://www.apple.com/safari/) | Yes | No | No | Safari Web Extension packaged inside a macOS app; App Store or Developer ID-signed and notarized distribution. |
| [Zen Browser](https://zen-browser.app/) | Yes | Yes | Yes | A separate Firefox-compatible WebExtension build through [Mozilla Add-ons](https://addons.mozilla.org/), followed by Zen-specific testing. |
| [LibreWolf](https://librewolf.net/) | Yes | Yes | Yes | A separate Firefox-compatible add-on build; verify Mozilla Add-ons availability, signing and browser-specific restrictions. |
| [Waterfox](https://www.waterfox.com/) | Yes | Yes | Yes | A separate Firefox WebExtension build through [Mozilla Add-ons](https://addons.mozilla.org/) or a trusted XPI package. |
| [Floorp](https://floorp.app/) | Yes | Yes | Yes | A separate Firefox-family extension build; verify Mozilla Add-ons installation and API compatibility in Floorp. |

The operating-system columns describe the browsers' desktop availability only. They do not promise that this extension works in those browsers. These projects will be considered after the Chrome Web Store release is complete.

## Privacy and permissions

The extension requests only the browser's `storage` permission for the popup preferences. The manifest does not declare a separate `host_permissions` list or request broad all-sites access; page access is defined by the explicit, service-specific content-script match patterns in `manifest.json`. It does not operate a project account, subscription, telemetry, advertising, analytics, crash reporting or remote AI service. It does not send page text, emails, documents, messages or files to an extension server.

The extension uses the browser's sync storage when that API is available and falls back to local extension storage when it is not. Preferences saved through local storage stay within that browser profile and are not synchronised between browsers or devices. The extension does not run its own sync server, make network requests or load remotely hosted code.

See [PRIVACY.md](PRIVACY.md) for details.

## Help and support

For customer help, troubleshooting and safe bug-reporting instructions, read [SUPPORT.md](SUPPORT.md). Customers can use the linked GitHub Issues page to ask for help or report a problem. Do not post passwords, account details, private Google content or security vulnerabilities in public issues.

## Tests and development

No third-party npm packages are required. Use Node.js 20 or newer.

Run the automated checks:

```sh
npm test
```

The GitHub Actions validation job checks JavaScript syntax, runs the unit tests, builds one release ZIP with normalised file timestamps and sorted archive paths, verifies its contents and writes its SHA-256 sidecar. All six browser jobs download that same artifact, verify its checksum and test the exact same ZIP in Google's official Chrome for Testing build and the current Linux vendor builds of Edge, Brave, Vivaldi, Opera One and Opera GX. Each browser test checks the popup, options page and service/feature switches against local synthetic fixtures. The Chrome job captures two actual 360×600 toolbar-popup previews (the service list and the expanded individual feature controls), two genuine 1280×800 settings screenshots, and the required 440×280 Chrome Web Store promotional image. These assets are uploaded together as the `chrome-web-store-listing-assets` artifact. The tests do not sign in to Google, inspect live Google pages or verify installation from the published store listing. See [TESTING.md](TESTING.md).

## Important limitations

- This extension hides visible controls and panels. It does not disable Google's underlying AI services, models, account settings or server-side processing.
- Google Chrome's native browser toolbar and internal Settings UI cannot be changed by a normal extension. Use the Chrome setting above to hide its Gemini toolbar button.
- Unlabelled features, AI that works invisibly in the background, or a new Google interface that does not expose recognisable labels may not be detected.
- Google may change or rename features. The catch-all switch is a safety net, not a guarantee that every possible AI feature will always be found.
- The extension is intended for desktop browsers. It does not modify Google's native mobile apps or on-device AI apps. Google's Ask Photos and Translate AI conversation practice are currently mobile-app features; Dreambeans, AI Edge Foresight and AI Edge Eloquent are native mobile/on-device experiences. Google's Antigravity is a local desktop IDE, not a website. These cannot be controlled from a desktop browser extension.
- Browser compatibility must be verified separately in Chrome, Edge, Brave, Vivaldi, Opera One and Opera GX. Arc is not a target.

## Chrome Web Store release checklist

Before the one Chrome Web Store listing is submitted, all of the following must be complete:

1. Automated tests pass on the exact release commit, the reproducible package is built and verified, and the six-browser vendor-package matrix passes in GitHub Actions.
2. Live Google-page checks are recorded separately for Chrome, Edge, Brave, Vivaldi, Opera One and Opera GX. After publication, installation from the actual Chrome Web Store listing is also checked separately in each browser. Browser availability or the ability to install another Chrome Web Store item is not proof that this extension works correctly.
3. The listing prominently explains that the extension locally processes the current supported page address and visible interface text to identify AI controls, and explains what is and is not transmitted.
4. The Chrome Web Store Privacy practices declarations match the actual manifest, source code and PRIVACY.md, including the limited local use of website content and page-address information.
5. The privacy policy is published at the linked public URL and the link is tested.
6. Upload at least one genuine 1280×800 or 640×400 screenshot from the real extension (two 1280×800 settings screenshots are generated in the Chrome job). Do not use synthetic Google pages, mock-ups or fabricated testimonials as product screenshots.
7. The 128×128 PNG store icon is present in the ZIP, the name, description, category, support details and permission justifications are checked, and the archive contains only required release files.
8. The developer dashboard account, distribution settings and final listing details are completed by the account owner.

The extension has not been submitted to the Chrome Web Store. A store listing or approval is not claimed until Google has reviewed and approved it. See STORE_LISTING.md for the prepared listing copy and outstanding dashboard items.
## Project independence

This is a standalone repository: [conz20/Hide-Gemini-in-Google-Workspace](https://github.com/conz20/Hide-Gemini-in-Google-Workspace). Its source, code, issues, branches, pull requests, release history, documentation, validation and maintenance remain here.

## Licensing status

The extension is free to use, but this repository has not been assigned an open-source software licence. Free use does not grant general rights to copy, modify or redistribute the source code. See [LICENSING.md](LICENSING.md) for the current status.

