# Testing

## Automated checks

Run:

```sh
npm test
```

The suite covers the 54 popup feature switches, service-aware detection, shared and catch-all AI controls, Search domain restrictions, supported host access, Calendar RSVP protection, dedicated AI page blocking, popup structure, storage permissions and JavaScript syntax.

## Popup and preference checks

1. Open the extension popup from the browser toolbar.
2. Confirm there is one scrollable page with **Hide all AI** and the individual feature switches.
3. Confirm the switches are grouped by Google product.
4. Turn one feature off and confirm only that AI feature becomes visible. Other switches should continue hiding their own features.
5. Turn on **Other clearly labelled AI controls** and confirm a newly labelled test control such as **AI-powered helper** is hidden. Turn that switch off and confirm the test control is visible.
6. Close and reopen the popup. Confirm the choices are retained.
7. Turn **Hide all AI** off, then on again. Confirm all switches move with the master setting.

## Google product checks

On each product, confirm the listed AI features are hidden when their switches are on and visible when switched off:

- Search: AI Overviews, AI Mode, Personal Intelligence.
- Gmail: Help me write, proofreading, suggested replies, AI Inbox, summaries and voice features.
- Drive: Ask Gemini, file/folder summaries, AI Overviews, audio overviews and context-menu entries.
- Docs: writing, editing, Refine, image/content generation, menu entries and generated audio.
- Sheets: AI function, AI columns, Fill with Gemini, Smart Fill, Canvas and analysis.
- Slides: AI side tools, image generation and video generation.
- Meet: Take notes for me, meeting summaries, speech translation and translated captions.
- Chat, Keep and Forms: Gemini assistant, voice note and form-generation controls.
- YouTube and Studio: Ask YouTube, AI summaries, dubbing, Ask Studio and AI titles/thumbnails.
- Maps and Photos: Ask Maps, Gemini navigation, Ask Photos and AI photo/video tools.
- Calendar, Ads, Cloud, Developers and Analytics: AI scheduling, generated ad assets, Cloud Assist, Code Assist, AI summaries and Ask Advisor.
- Vids: AI video, voiceover, avatar, image, music and background tools.
- Standalone AI websites: Gemini, NotebookLM, Google AI Studio, Google Labs, Pomelli, Stitch, Opal and Jules should display the extension's hidden-page notice until their individual switch is turned off.

Also confirm that ordinary page content, normal navigation, ordinary Search/Write/Reply/Create actions, email content and Calendar invitations/RSVP actions remain available.

## Search host checks

Use several domains from Google's published [supported Search domain list](https://www.google.com/supported_domains). Confirm that access is limited to the homepage, `/search` and `/ai` routes on apex and `www` hosts.

## Other Chromium browsers

The only planned store listing is the Google Chrome Web Store. Validate the shared extension package separately in Chrome, Microsoft Edge, Brave, Vivaldi, Opera, Opera GX and Arc where supported. Check popup display, sync storage, settings change propagation, page matching, and browser errors. Do not claim compatibility for a browser until it has been tested.

## Chrome's native Gemini controls

A normal extension cannot change Chrome's own toolbar or internal Settings UI. Check the README instructions for manually hiding Chrome's native Gemini toolbar button.

## Verification limits

Automated tests cannot prove that every current Google interface variant has been recognised. Google may rename or move controls, and unlabelled or invisible AI features may remain. Manual browser testing is required before the release is described as fully verified.
