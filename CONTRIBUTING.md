# Contributing

Thank you for helping improve Hide Gemini in Google Workspace.

Please read the [Code of Conduct](CODE_OF_CONDUCT.md) before participating. The project's current [licensing status](LICENSING.md) is also documented; no open-source licence has been selected.

## Project boundaries

- Keep all code, documentation, tests, issues and releases for this extension in this repository.
- Do not mix this project with Brightdesk or any other repository or project.
- Keep the extension focused on hiding visible, recognisable Google AI controls and selected labelled AI panels. It does not disable Google's underlying AI services.

## Before making a change

1. Check the current `manifest.json` and existing host patterns before changing website coverage.
2. Keep the Manifest V3 content-script implementation compatible with the browsers declared by the project. Do not claim browser compatibility without testing it.
3. Keep page access limited to the exact Google hosts and routes required. Do not add `<all_urls>`, broad host access, or extra browser API permissions without a documented need and review.
4. Do not add remote code, external network requests, telemetry, analytics, advertising, crash reporting, account systems or remote AI services.
5. Keep matching service-specific. Do not hide ordinary actions merely because they contain broad words such as AI, Ask, Search, Write, Reply or Create.
6. Preserve ordinary Calendar invitations and RSVP actions.
7. Add or update automated tests for every behaviour change, including negative tests proving ordinary controls and unrelated pages remain visible.
8. Update `README.md`, `PRIVACY.md`, `TESTING.md` and `CHANGELOG.md` whenever implementation, supported pages, permissions, privacy behaviour or user-visible features change.

## Development and tests

Use Node.js 20 or newer. No third-party npm packages are required.

Run the test suite:

```sh
npm test
```

Run the JavaScript syntax checks:

```sh
node --check src/gemini-matcher.js
node --check src/content.js
node --check tests/gemini-matcher.test.js
node --check tests/manifest.test.js
```

The GitHub Actions workflow runs on GitHub-hosted Ubuntu runners, checks JavaScript syntax and runs the Node.js test suite. The workflow uses Node.js 26; the package declares Node.js 20 or newer for local development.

Automated tests do not replace manual browser checks. Before describing a change as browser-verified, test the changed behaviour in the relevant current browser versions and record the results.

## Pull requests

Include:

- The affected Google product, host and page route.
- The user-visible behaviour before and after the change.
- The reason the change is needed and any permission or privacy impact.
- The automated checks run and their results.
- Manual browser versions tested, or a clear statement that manual testing has not been done.
- A short reproduction for reported bugs, without including private account content.

Keep pull requests focused. Do not change the extension version or describe a store release unless the source, manifest, package metadata, documentation and release files are deliberately updated together.
