# Contributing

Thank you for helping improve Hide Gemini in Google Workspace.

## Project boundaries

- Keep source code, documentation, tests, issues, pull requests and releases for this extension in this repository.
- Do not mix this independent project with Brightdesk or any other repository.
- Keep the product focused on hiding visible, recognisable Google AI controls and selected AI destinations. It does not disable Google's underlying AI services.

## Browser and interface scope

- The intended desktop browser codebase is Chromium Manifest V3, with Chrome as the primary target and Microsoft Edge, Brave, Vivaldi, Opera and Opera GX as intended compatibility targets.
- Arc is not a target. Do not claim compatibility for any browser until it has been manually tested.
- The extension has one scrollable toolbar popup. Do not add a separate options page unless the project scope is deliberately changed and documented.
- Keep the master **Hide all AI** switch, service-level switches and individual feature switches consistent. On means hide; off means show. A service switch must take precedence without erasing the user's individual feature choices.
- Keep feature IDs unique and keep all 87 feature switches and 48 service/app switches aligned across `popup.js`, `src/gemini-matcher.js` and the automated tests.
- Preserve ordinary Calendar meeting titles, invitations and RSVP actions.

## Before making a change

1. Check `manifest.json` before changing permissions or website access.
2. Keep page access limited to the explicit service-specific content-script matches. Do not add `<all_urls>`, broad host permissions or extra browser API permissions without a documented need and review.
3. Do not add remote code, external network requests, analytics, telemetry, advertising, crash reporting, account systems or remote AI services.
4. Keep matching specific to the current Google service. Do not hide ordinary actions solely because their text contains a broad word such as Search, Write, Reply or Create.
5. Add or update positive and negative tests for each matcher change, including checks that ordinary controls and unrelated pages remain visible.
6. Update `README.md`, `PRIVACY.md`, `TESTING.md` and `CHANGELOG.md` when features, supported pages, permissions, data handling or user-visible behaviour changes.

## Preferences and privacy

The popup stores the on/off service and feature settings under one extension settings key. Use the existing storage adapter: browser sync storage when it is available, with a local extension-storage fallback. Do not add any other stored data without a documented requirement and privacy review. In browsers using local storage, preferences remain in that browser profile and are not synchronised between browsers or devices.

Do not add code that sends page content, emails, documents, chat messages, calendar events, files, photos or account details to an extension server.

## Development and tests

Use Node.js 20 or newer. No third-party npm packages are required.

Run the automated suite:

```sh
npm test
```

Run JavaScript syntax checks:

```sh
node --check src/storage.js
node --check src/gemini-matcher.js
node --check src/content.js
node --check popup.js
node --check tests/storage.test.js
node --check tests/gemini-matcher.test.js
node --check tests/manifest.test.js
```

GitHub Actions runs these checks on GitHub-hosted Ubuntu runners using Node.js 26. The package declares Node.js 20 or newer for local development.

Automated tests do not replace manual checks. Test the popup, preference persistence, live updates on open pages, the affected Google services and each intended browser that can be accessed. Record browser versions and results; mark untested browsers clearly.

## Pull requests

Include the affected service and page route, expected and actual behaviour, why the change is needed, permission and privacy impacts, automated test results, and manual browser versions tested. Provide a minimal reproduction for bugs without including private account content.

Do not change the extension version or describe a public release unless the implementation, manifest, package metadata, documentation and release files are updated consistently and the relevant release checks are complete.
