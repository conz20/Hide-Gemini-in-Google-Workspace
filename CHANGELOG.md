# Changelog

## Unreleased - Expanded Google service coverage

- Expanded Google Search matching to every domain in Google's published supported-domain list, including apex and `www` hosts, while limiting injection to the homepage, `/search` and `/ai` routes.
- Added YouTube, YouTube Studio, Google Analytics, Google Ads, Google Cloud Console, and Google Developers.
- Preserved the existing Gmail, Drive, Docs, Sheets, Slides, Calendar, Meet, Chat, Keep, Sites, and Forms coverage.
- Added service-specific matching for the requested AI controls across Search, Gmail, YouTube, Drive, Docs, Sheets, Slides, Meet, Chat, YouTube Studio, Analytics, Ads, Cloud Console and Google Developers.
- Added detection for explicitly labelled AI answer/summary panels and semantic panel headings, plus new AI writing, replies, inbox, catch-up, audio overview, image/table/slide generation, note-taking, video, thumbnail, asset-generation and code-assist controls.
- Kept generic controls and normal Calendar invitations/RSVP actions visible; Google Ads itself is not hidden as a whole.
- Added automated tests for the expanded features, product-specific matching, semantic panels, ordinary content and Calendar RSVP protection.
- Updated manual test steps and privacy/coverage documentation.

This expansion is not a public release. The manifest and package versions remain at `0.1.0` until a release is prepared and verified.

## 0.1.0 - Initial independent implementation

- Added a Chrome and Firefox Manifest V3 extension structure.
- Added narrowly scoped Google Workspace site matching.
- Added Gemini-labelled control detection and dynamic-page observation.
- Added automated tests, privacy and security notes, and repository-local validation automation.
- No browser permissions, analytics, telemetry, external requests or remote code are used.

This is an initial development version. Current Google Workspace UI coverage still requires manual browser verification.
