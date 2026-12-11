# Contributing

Thank you for helping improve Hide Gemini in Google Workspace.

## Before making a change

1. Keep changes within this browser-extension repository.
2. Keep Chrome and Firefox Manifest V3 compatibility in mind.
3. Do not add broad website access, unnecessary browser permissions, analytics, telemetry or network services.
4. Add or update tests for behaviour changes.
5. Update the README or privacy notes when user-visible behaviour or data handling changes.

## Local checks

Use Node.js 20 or newer. No third-party npm packages are required.

```sh
npm test
node --check src/gemini-matcher.js
node --check src/content.js
```

## Pull requests

Describe the Google Workspace page affected, the behaviour before and after the change, and the tests performed. Include browser versions and a minimal reproduction when reporting a compatibility issue.
