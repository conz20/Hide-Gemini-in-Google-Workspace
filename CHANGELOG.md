# Changelog

## Unreleased - Broad Google AI controls and feature settings

- Expanded the popup from the original 12 controls to 72 individually configurable feature switches grouped by Google product.
- Added 46 independent Google service switches, a master **Hide all AI** switch, and an **Other clearly labelled AI controls** catch-all switch.
- Added coverage for AI Inbox, Gmail Live and voice features, Drive AI Overviews and audio overviews, Docs audio and Google Pics, Sheets AI function/columns/Fill/Canvas/analysis, Slides image and video generation, Meet speech translation, Chat, Keep and Forms.
- Added Google Maps Ask Maps and Gemini navigation, Google Photos Ask Photos and AI creation/editing, YouTube AI dubbing, Google Vids AI video/voice/image features, and Google Labs.
- Added Google Voice AI call notes and Gemini-built automation flows in Workspace Studio.
- Added Google Colab's AI chat, code help, autocompletion and Data Science Agent controls, plus a separate CC household-agent web-page switch.
- Added individual hiding for Google Flow, Flow Music, Project Genie, Stax, Learn Your Way, Vantage, Pillowfort, Tabletop, Disco, Playground, Play with Putty, Co-Scientist Workbench and Stitch Loop.
- Added dedicated page hiding for Gemini, NotebookLM, Google AI Studio, Google Labs, Pomelli, Stitch, Opal, Jules, Flow, Flow Music, Project Genie, Stax, Learn Your Way, Vantage, Pillowfort, Tabletop, Disco, Playground, Play with Putty, Co-Scientist Workbench and Stitch Loop with individual switches to reveal each site again.
- Added Jules as a legacy AI app target. Google has announced its wind-down for December 31, 2026.
- Preserved ordinary Calendar invitation titles and RSVP actions while targeting explicitly labelled Calendar AI controls.
- Added exact host permissions for the additional Google AI products rather than broad all-site access.
- Documented the limitation that an extension cannot alter Chrome's native toolbar or internal Settings UI.
- Expanded automated tests for new product features, independent switches, dedicated AI pages and ordinary actions.

This is development work, not a public release. The manifest and package versions remain at `0.1.0` until a release is prepared and verified.

## 0.1.0 - Initial independent implementation

- Added a Chrome and Firefox Manifest V3 extension structure.
- Added narrowly scoped Google Workspace site matching.
- Added Gemini-labelled control detection and dynamic-page observation.
- Added automated tests, privacy and security notes, and repository-local validation automation.
- No analytics, telemetry, advertising or remote code are used.

This is an initial development version. Current Google UI coverage requires manual browser verification.
