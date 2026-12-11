# Changelog

## Unreleased - Expanded Google service coverage

- Expanded Google Search matching to every domain in Google's published supported-domain list, including apex and `www` hosts, while limiting injection to the homepage, `/search` and `/ai` routes.
- Added YouTube, YouTube Studio, Google Analytics, Google Ads, Google Cloud Console, and Google Developers.
- Preserved the existing Gmail, Drive, Docs, Sheets, Slides, Calendar, Meet, Chat, Keep, Sites, and Forms coverage.
- Added narrow control-name matching for Google Search AI Mode and AI Overviews; YouTube Ask YouTube; YouTube Studio Ask Studio; Google Analytics and Google Ads Ask Advisor/Ask Adviser; and Google Developers Side Panel Chat, Code Explain, and Search Summaries.
- Added automated tests for the new hosts and named AI controls, including checks that generic AI, Ask, and Search controls are not hidden.
- Updated manual test steps and privacy/coverage documentation.

This expansion is not a public release. The manifest and package versions remain at `0.1.0` until a release is prepared and verified.

## 0.1.0 - Initial independent implementation

- Added a Chrome and Firefox Manifest V3 extension structure.
- Added narrowly scoped Google Workspace site matching.
- Added Gemini-labelled control detection and dynamic-page observation.
- Added automated tests, privacy and security notes, and repository-local validation automation.
- No browser permissions, analytics, telemetry, external requests or remote code are used.

This is an initial development version. Current Google Workspace UI coverage still requires manual browser verification.
