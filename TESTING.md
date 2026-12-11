# Testing

## Automated checks

Run:

```sh
npm test
```

The suite covers the 88 popup feature switches, service-aware detection, shared and catch-all AI controls, Search domain restrictions, supported host access, Calendar RSVP protection, dedicated AI page blocking, popup structure, storage permissions and JavaScript syntax.

The matcher regression tests also cover `aria-labelledby` and `aria-describedby` references, tooltip fallback for icon-only controls, heading-led answer cards without explicit ARIA roles, and ordinary buttons whose tooltip or visible text merely mentions Gemini. A real accessible name or ordinary visible label takes priority over unrelated tooltip text. Further regression tests cover the Gemini agent, personal/team/coworker minis and hand-off labels; Gmail AI Inbox sections (Suggested to-dos, Topics to catch up on, Bundled for you and Priority tasks); and automated meeting recap cards in Chat. They also protect normal to-do labels and ordinary meeting-recap text. A short-answer AI Overview fixture also verifies that generic cards with very little generated text are not missed. Manual browser checks should record the exact browser version, operating system and installation method; a browser's Chrome Web Store compatibility alone is not proof that this extension works there. Firefox temporary-install instructions apply only to the 0.1.0 main-branch build, not the planned 1.4.0 Chromium release.

## Popup and preference checks

1. Open the extension popup from the browser toolbar.
2. Confirm the popup is one scrollable quick-control page with **Hide all AI**, Google services and Individual AI features.
3. Select **Open full settings** and confirm the dedicated options page opens in its own tab with the same switches.
4. Confirm the Google services section has one switch for each supported Google product, and the individual feature switches are grouped by product.
5. Turn one service off and confirm all AI features on that service become visible. Turn it back on; its individual feature choices should still be remembered.
6. Turn one individual feature off and confirm only that AI feature becomes visible. Other switches should continue hiding their own features.
7. Check the shared **Gemini agent and minis** switch on Gmail, Chat, Docs, Sheets, Slides and Drive. Turn it off and confirm Gemini agents, personal/team minis and explicit agent hand-off controls appear while other enabled AI features remain hidden.
8. Turn on **Other clearly labelled AI controls** and confirm a newly labelled test control such as **AI-powered helper** is hidden. Turn that switch off and confirm the test control is visible.
9. Change a switch in the options page and confirm the popup reflects the same change. Close and reopen both views; confirm all choices are retained.
10. Turn **Hide all AI** off, then on again. Confirm all service and feature switches move with the master setting.

## Google product checks

On each product, confirm the listed AI features are hidden when their switches are on and visible when switched off:

- Search: AI Overviews, AI Mode, Personal Intelligence.
- Gmail: Help me write, proofreading, suggested replies, AI Inbox, Suggested to-dos, Topics to catch up on, Bundled for you, summaries, voice features, Help me schedule and Gemini agent/minis.
- Drive: Ask Gemini, file/folder summaries, AI Overviews, audio overviews, Catch me up, Organize my files and context-menu entries.
- Docs: writing, editing, Refine, personalized documents, document summaries, image/content generation, menu entries and generated audio.
- Sheets: AI function, AI columns, Fill with Gemini, Smart Fill, Canvas, analysis and generated insights.
- Slides: AI side tools, generated/edited slides, image generation, background removal and video generation.
- Meet: Ask Gemini, Take notes for me, meeting summaries, speech translation, translated captions, generated backgrounds, Studio effects and adaptive audio.
- Chat, Keep and Forms: Ask Gemini, AI Overviews, answers, conversation/file summaries, automated Meet recap cards, translation, the Gemini agent/minis, voice notes, question generation and response summaries.
- YouTube and Studio: Ask YouTube, AI summaries, dubbing, Ask Studio and AI titles/thumbnails.
- Maps and Photos: Ask Maps, Gemini navigation and AI photo/video tools. Ask Photos itself is mobile-only and is not web-testable.
- Shopping: Google AI virtual Try-on on shopping.google.com and Google Search /shopping routes.
- Calendar, Ads, Cloud, Developers and Analytics: AI scheduling, generated ad assets, Cloud Assist, Code Assist, AI summaries and Ask Advisor.
- Vids: AI video, voiceover, avatar, image, music and background tools.
- Google Voice and Workspace Studio: AI call notes, Gemini-built flows and AI-powered steps.
- Google Colab: Gemini chat, AI autocompletion, generated/explained code, error fixing and Data Science Agent.
- CC: the CC household-agent web page.
- Google Labs tools: Google Flow, Flow Music, Project Genie, Stax, Learn Your Way, Vantage, Pillowfort, Tabletop, Disco, Playground, Play with Putty, Literature Insights, Hypothesis Generation, Computational Discovery and Stitch Loop.
- Standalone AI websites: Gemini, Gemini Notebook (formerly NotebookLM), Google AI Studio, Google Labs, Firebase Studio (legacy), Pomelli, Stitch, Opal, Jules, CC, Google Flow, Flow Music, Project Genie, Stax, Learn Your Way, Vantage, Pillowfort, Tabletop, Disco, Playground, Play with Putty, Co-Scientist Workbench and Stitch Loop should display the extension's hidden-page notice until their individual switch is turned off. Firebase Studio is scheduled to shut down on March 22, 2027; only existing workspaces remain usable.

Also confirm that ordinary page content, normal navigation, ordinary Search/Write/Reply/Create actions, normal Colab notebook actions, email content and Calendar invitations/RSVP actions remain available. Ask Photos and Translate AI conversation practice are mobile-only and cannot be browser-tested here. Mixboard is shut down and is no longer in the active feature catalogue.

## Automated Chromium browser smoke test

GitHub Actions installs a pinned Playwright version and a Playwright-managed Chromium build on an Ubuntu runner. The smoke test loads the extension unpacked, verifies the popup and options page, checks all 48 service and 88 feature switches, and exercises local Gmail and Chat fixtures containing labelled AI controls, icon-only tooltip controls, an `aria-labelledby` AI control, heading-led AI Overview cards in semantic and generic containers (including a short-answer card), an AI Inbox Suggested to-dos panel, an automated meeting recap card, a Personal mini control, an ordinary Save button with a Gemini tooltip, ordinary Gemini-related content, and a control whose accessible label changes after page load. It checks that AI controls are hidden, ordinary controls stay visible, dynamic labels are rechecked, and feature/service switches reveal the relevant controls. The fixture is synthetic; it does not sign in to Google or prove that current live Google interfaces are fully covered.

To run it on a supported Linux or Windows development machine with Playwright installed:

```sh
npx playwright install chromium
RUN_BROWSER_E2E=1 node --test tests/browser-extension.test.js
```

## Search host checks

Use several domains from Google's published [supported Search domain list](https://www.google.com/supported_domains). Confirm that access is limited to the homepage, `/search` and `/ai` routes on apex and `www` hosts.

## Manual checks for the six Chrome Web Store target browsers

**Current result:** individual manual testing has not yet been completed for any of the six 1.4.0 targets. Do not describe Opera GX or any other browser as individually verified until its own result is recorded.

| Browser | Exact version and operating system | Installation method | Result |
|---|---|---|---|
| Google Chrome | Not yet recorded | Not yet tested | Not tested |
| Microsoft Edge | Not yet recorded | Not yet tested | Not tested |
| Brave | Not yet recorded | Not yet tested | Not tested |
| Vivaldi | Not yet recorded | Not yet tested | Not tested |
| Opera One | Not yet recorded | Not yet tested | Not tested |
| Opera GX | Not yet recorded | Not yet tested | Not tested |

For pre-release testing, use the exact unpacked build from the candidate release commit:

1. Install the unpacked extension using each browser's own extensions page and developer-mode / load-unpacked feature.
2. Confirm that the extension loads without manifest, permission or content-script errors.
3. Open the toolbar popup. Confirm the master control, all 48 Google service switches and all 88 feature switches load.
4. Select **Open full settings**. Confirm the full settings page opens and shows the same saved preferences.
5. Turn one service switch off and on. Confirm only the relevant service's AI controls are revealed and hidden again.
6. Turn individual features off and on. Confirm the chosen feature changes without resetting unrelated switches.
7. Confirm settings persist after closing and reopening the popup and after restarting the browser.
8. Check representative pages from Search, Gmail, Drive, Docs, Sheets, Slides, Meet, Chat, YouTube and other listed Google services. Confirm labelled AI controls are hidden and ordinary navigation, document, email and calendar actions remain available.
9. Check dynamic page changes and inspect the browser's extension manager and developer console for errors.
10. Record the browser's exact version, operating system, package commit, installation method, date, result and any relevant error details.

For Edge, allow extensions from other stores when prompted and follow Microsoft's Chrome Web Store installation steps. Brave and Vivaldi have their own Chrome Web Store installation guidance. For Opera One and Opera GX, follow Opera's current instructions; its official help currently describes installing **Install Chrome extensions** from the Opera add-ons store before selecting **Add to Opera** in the Chrome Web Store. Use the method actually required by the tested browser version, and record it.

After the Chrome Web Store listing is published, separately verify that the item can be installed from the live listing in each of the six browsers. A successful unpacked test or the ability to install another Chrome Web Store item does not prove that this extension works correctly. Keep the six results separate. In particular, **Opera GX must have its own test result** and must not inherit Opera One's result.

## Chrome's native AI controls

A normal extension cannot change Chrome's address-bar or toolbar controls, Settings pages or on-device AI models. Follow the README steps to hide Chrome AI Mode, the Gemini toolbar icon and on-device generative models in Chrome Settings. This is a separate manual check.

## Verification limits

Automated tests exercise representative HTML and accessibility patterns, but they cannot prove that every current Google interface variant has been recognised. Google may rename, move or rebuild controls; a control or panel with no useful accessible name, tooltip, heading or associated label may still remain visible. Manual checks on current live Google pages in Chrome and the other intended Chromium browsers are required before the release is described as fully verified.
