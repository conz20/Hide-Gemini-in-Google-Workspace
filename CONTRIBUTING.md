# Contributing

Thank you for helping improve AI Feature Hider.

Please read the [Code of Conduct](CODE_OF_CONDUCT.md) before participating. The project's current [licensing status](LICENSING.md) is also documented; no open-source licence has been selected.

## Project boundaries and release scope

- Keep this project's source code, documentation, tests, issues, pull requests and releases in this repository. Do not combine it with Brightdesk or any other project.
- The planned 1.4.0 desktop release uses Chromium Manifest V3 and targets six browsers: Google Chrome, Microsoft Edge, Brave, Vivaldi, Opera One and Opera GX.
- The only planned extension-store listing is the Google Chrome Web Store. Firefox, Safari, Arc, standalone Chromium builds and other non-Chromium browsers are outside the 1.4.0 scope and would need separate projects, packages and testing.
- Do not describe a browser or feature as supported or verified until it has been tested in that browser and the result recorded. A browser's ability to install Chrome Web Store extensions is not proof of compatibility.
- The toolbar popup is for quick controls. The full-size `options.html` page is the dedicated settings page. Both must use the same saved preferences and stay in sync when a setting changes.
- Keep the master **Hide all AI** control, the 48 Google service/app switches and the 89 individual feature switches aligned across the interface, matcher and tests. **On means hide; off means show.** Turning a service off reveals its AI controls without erasing individual feature preferences.
- Preserve ordinary Google actions, including normal Search, Write, Reply, Save and Create controls, Calendar meeting titles, invitations and RSVP actions.

## Before making a change

1. Review `manifest.json` and the affected service's existing URL patterns before changing website coverage or permissions. Keep access limited to the explicit HTTPS host and route matches required by the feature. Do not add `<all_urls>`, broad host access or additional browser API permissions without a documented need and security review.
2. Do not add remote code, remotely hosted scripts, external network requests, analytics, telemetry, advertising, crash reporting, account systems or remote AI services.
3. Keep matching specific to the current Google service and a recognisable AI feature. Do not hide ordinary actions just because their labels contain broad words such as Search, Write, Reply or Create. Tooltip text must not override an ordinary accessible name or visible action label.
4. Add or update positive and negative regression tests for every matching change. Check that intended AI controls are detected and ordinary controls, unrelated content and unrelated pages remain visible.
5. Keep the popup, full settings page and matcher behaviour consistent. Test service-level overrides, individual feature settings, preference persistence and updates to pages that are already open.
6. Update the relevant documentation when behaviour, website coverage, permissions, storage, data handling or release scope changes. Review `README.md`, `PRIVACY.md`, `SECURITY.md`, `TESTING.md`, `CHANGELOG.md` and the store listing draft as applicable.
7. Do not put private Google account content, emails, documents, chats, calendar details, credentials or personal data into tests, fixtures, screenshots, issues or pull requests. Use synthetic examples.

## Preferences and privacy

The popup and options page store only the user's service and individual-feature on/off preferences under the extension's settings key. The storage adapter uses browser-managed sync storage when it is available and falls back to local extension storage when it is not. Browser sync may synchronise preferences according to the user's browser sync settings; local fallback preferences stay in that browser profile.

The extension processes the current supported page's hostname and path and visible interface text locally to identify controls and panels to hide. Do not add code that sends page addresses, page content, emails, documents, chat messages, calendar events, files, photos or account details to an extension-operated server. The project does not operate its own account system, preference-sync service or server.

## Versioning and releases

The current `1.4.0` implementation is merged into `main` and passed all seven automated validation jobs in GitHub Actions run #770. It is not yet a public Chrome Web Store release and has not been approved by Google. Live Google-page testing and owner dashboard submission remain outstanding.

Do not change the version or describe the extension as published unless the source, manifest, package metadata, changelog, README, store listing and release package have been reviewed and updated together. Do not claim store approval before it is granted.

## Development and checks

Use Node.js 20 or newer. The extension currently has no third-party npm dependencies.

Run the automated tests:

```sh
npm test
```

Build and verify the Chrome Web Store package:

```sh
npm run package
```

Run the JavaScript and packaging-script syntax checks:

```sh
node --check src/storage.js
node --check src/gemini-matcher.js
node --check src/content.js
node --check popup.js
node --check tests/storage.test.js
node --check tests/gemini-matcher.test.js
node --check tests/manifest.test.js
node --check tests/browser-extension.test.js
node --check tests/content-performance.test.js
node --check tests/settings-ui.test.js
node --check tests/vivaldi-extension.test.js
node --check tests/documentation.test.js
node --check scripts/write-checksum.js
node --check scripts/capture-store-assets.js
bash -n scripts/package.sh
bash -n scripts/install-ci-browser.sh
```

GitHub Actions runs the automated checks, package verification and a six-browser compatibility matrix on GitHub-hosted Ubuntu runners. The matrix uses Google's official Chrome for Testing stable-engine build plus current vendor packages for Edge, Brave, Vivaldi, Opera One and Opera GX. It unpacks the exact release ZIP and runs the extension smoke test separately in each browser. The workflow uses Node.js 26. These automated checks do not prove compatibility with every live Google interface or installation from the published Chrome Web Store listing.

Before reporting a browser test as passed, manually test the exact candidate package in the relevant browser. Record the browser and version, operating system, installation method, test date and result. Test the popup, full settings page, preference persistence, live updates on open pages and the relevant Google services. Keep untested browsers clearly marked as untested.

## Pull requests

Include:

- The affected Google service, host and page route.
- The expected and actual behaviour, with clear reproduction steps.
- Why the change is needed and any permission, storage or privacy impact.
- The automated tests and package checks run, with their results.
- The exact browser versions and operating systems manually tested, or a clear statement that manual testing has not been done.

Keep pull requests focused. Do not include private account content or credentials in examples. State clearly when a check, live Google page or browser has not been tested, and do not describe a draft build as a public release.
