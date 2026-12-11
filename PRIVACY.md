# Privacy

Hide Gemini in Google Workspace is designed to detect visible Google AI controls inside the browser. It does not inspect or collect users' Google account content for transmission.

## What the extension reads

On the exact hosts listed in `manifest.json`, the content script checks:
- Accessible names and labels on controls.
- Titles and tooltip text.
- Text inside interactive controls.
- The headings and opening text of clearly labelled semantic AI panels.

It does not scan ordinary paragraphs or document content as a general data-collection activity. Page text is examined only in the current browser page to decide whether a visible control or labelled AI panel should be hidden. No page text is sent to an extension server.

## What the extension stores

The extension stores the user's on/off service switches and individual feature switches under one settings key. It uses the browser's extension sync storage when that API is available. When sync storage is not available, it falls back to the browser's local extension storage. Preferences kept in local storage stay within that browser profile and are not synchronised between browsers or devices. The extension does not run its own account system or sync server.

## What it does not do

- It does not collect or transmit emails, documents, chats, calendar events, files, photos or account details.
- It does not use analytics, telemetry, advertising, crash reporting or remote AI services.
- Its own source code does not make network requests.
- It does not use cookies, browser history, bookmarks or web-page `localStorage`.
- It does not load remotely hosted scripts or code.
- It does not request tabs, history, bookmarks or broad all-site host permissions.

The only additional browser API permission is `storage`. Page access is restricted to the Google hosts and Search routes listed in `manifest.json`.

## What it hides

The extension hides visible AI-labelled controls and selected AI panels, including Google Shopping's AI virtual try-on entry points and Firebase Studio's legacy web AI workspace. On the dedicated Google AI destinations Gemini, NotebookLM, Google AI Studio, Google Labs, Pomelli, Stitch, Opal, Jules, CC, Google Flow, Flow Music, Project Genie, Stax, Learn Your Way, Vantage, Pillowfort, Tabletop, Disco, Playground, Play with Putty, Co-Scientist Workbench and Stitch Loop, it replaces the page contents with a notice when that destination's hide switch is on. The user can turn that switch off in the popup to show the page again.

Jules is included as a legacy destination only. Google has announced that it will wind down on December 31, 2026.

Google Voice, Google Colab and Workspace Studio AI controls are also targeted on their exact web hosts.

Google Photos Help currently says Ask Photos is not available on the web. This extension cannot remove Ask Photos from the native Photos mobile app. Google Photos Help currently says Ask Photos is not available on the web. Google Translate's AI conversation-practice feature is also in the mobile Translate app. This extension cannot remove those mobile-app features. Google's Antigravity is a local desktop IDE. Native mobile and on-device AI apps such as Dreambeans, Google AI Edge Foresight and Google AI Edge Eloquent are outside the scope of a desktop browser extension. Firebase Studio is included as a legacy web AI workspace until its scheduled shutdown on March 22, 2027; Google disabled new workspace creation and signup on June 22, 2026. The retired Mixboard experiment is not included because Google took it offline on September 28, 2026.

## Limitations

Google may change labels, accessible names or page layouts. Unlabelled AI surfaces, invisible background AI processing and controls that do not expose recognisable names may remain. Hiding a control does not disable the underlying Google AI service, change the user's account settings or delete data held by Google.

Chrome's own browser toolbar and internal Settings pages are outside the scope of normal web extensions. The extension cannot hide Chrome's native Gemini toolbar button; that must be changed in Chrome Settings.
