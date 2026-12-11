# Contributing

Thank you for helping improve Hide Gemini in Google Workspace.

## Project boundaries

- Keep source code, documentation, tests, issues, pull requests and releases for this extension in this repository.
- Do not mix this independent project with Brightdesk or any other repository.
- Keep the product focused on hiding visible, recognisable Google AI controls and selected AI destinations. It does not disable Google's underlying AI services.

## Browser and interface scope

- The planned desktop codebase is Chromium Manifest V3, with Chrome as the primary target and Microsoft Edge, Brave, Vivaldi, Opera and Opera GX as intended compatibility targets.
- The planned public listing is the Google Chrome Web Store. Arc is not a target. Do not claim browser compatibility until it has been tested in that browser.
- The toolbar popup is the quick-control page. The full-size `options.html` page is the dedicated settings page. Both must use the same settings and remain consistent when either page changes a preference.
- Keep the master **Hide all AI** switch, service-level switches and individual feature switches consistent. On means hide; off means show. A service switch takes precedence without erasing the user's individual feature choices.
- Keep all 48 service/app switch IDs and all 87 individual feature switch IDs unique and aligned across `popup.js`, `src/gemini-matcher.js` and the automated tests.
- Preserve ordinary Calendar meeting titles, invitations and RSVP actions.
- The manifest retains Gecko metadata, but do not claim Firefox support or plan a Firefox store release without a deliberate scope decision and browser validation.

## Before making a change

1. Check `manifest.json` before changing permissions or website access.
2. Keep page access limited to the explicit service-specific content-script matches. Do not add `<all_urls>`, broad host permissions or extra browser API permissions without a documented need and review.
3. Do not add remote code, external network requests, analytics, telemetry, advertising, crash reporting, account systems or remote AI services.
4. Keep matching specific to the current Google service. Do not hide ordinary actions solely because their text contains a broad word such as Search, Write, Reply or Create.
5. Add or update positive and negative tests for each matcher change, including checks that ordinary controls and unrelated pages remain visible.
6. Update `README.md`, `PRIVACY.md`, `TESTING.md` and `CHANGELOG.md` when features, supported pages, permissions, data handling or user-visible behaviour changes.

## Preferences and privacy

The popup and options page store only the user's service and feature on/off preferences under the extension settings key. Use the existing storage adapter: browser sync storage when it is available, with a local extension-storage fallback. Do not add any other stored data without a documented requirement and privacy review. In browsers using local storage, preferences remain in that browser profile and are not synchronised between browsers or devices.

Do not add code that sends page content, emails, documents, chat messages, calendar events, files, photos or account details to an extension server.

## Versioning and releases

The development branch currently declares version `1.4.0` in `manifest.json` and `package.json`. This is a development version, not a public store release.

Do not change the version or describe the extension as published unless the source, manifest, package metadata, changelog, README, store listing and release package have been reviewed and updated together. Store approval must not be claimed before it is granted.

## Development and checks

Use Node.js 20 or newer. No third-party npm packages are required for the extension itself.

Run the automated suite:

```sh
npm test
```

Build and verify the Chrome Web Store package:

```sh
npm run package
```

Run JavaScript and packaging-script syntax checks:

```sh
node --check src/storage.js
node --check src/gemini-matcher.js
node --check src/content.js
node --check popup.js
node --check tests/storage.test.js
node --check tests/gemini-matcher.test.js
node --check tests/manifest.test.js
node --check tests/browser-extension.test.js
bash -n scripts/package.sh
```

GitHub Actions runs syntax checks, tests, packaging and a headless Chromium smoke test on GitHub-hosted runners using Node.js 26. A passing automated run does not replace manual testing of live Google pages.

Before describing compatibility as verified, manually test the popup, full settings page, preference persistence, live updates on open pages, supported Google services and each intended browser. Record browser versions and results; mark untested browsers clearly.

## Pull requests

Include the affected service and page route, expected and actual behaviour, why the change is needed, permission and privacy impacts, automated test results, package result, and manual browser versions tested. Provide a minimal reproduction for bugs without including private account content.

Keep pull requests focused. State clearly when a check or browser has not been tested. Do not describe a public release or store approval unless it has actually happened.
