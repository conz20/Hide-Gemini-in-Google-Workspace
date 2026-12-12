# Security policy

## Supported code and release status

The default `main` branch contains the current `1.4.0` implementation and the AI Feature Hider identity. The exact main commit `31daa1bf0cb52745e40d999ba6be88c185507bff` passed all seven GitHub Actions jobs in run #770. The extension is not yet published in the Chrome Web Store, and it has not been approved by Google. Live Google-page checks and owner dashboard submission steps remain outstanding.

When reporting a security issue, identify the affected version or commit and branch where possible. Draft builds, older copies and unofficial modified builds are not released versions and may not receive fixes.

## Reporting a vulnerability

Please report suspected vulnerabilities privately. Use GitHub's **Report a vulnerability** option in this repository's **Security** tab when private vulnerability reporting is enabled.

If that option is unavailable, contact the repository maintainer privately through GitHub. Do not publish exploit details, credentials, proof-of-concept code or sensitive reproduction steps in a public issue, discussion or pull request.

Include, where relevant:

- The affected version, branch or commit.
- The browser and version, and operating system.
- The affected Google host and page route (leave out personal query strings and account-specific details).
- The security impact and clear, repeatable steps to reproduce it.
- A small proof of concept using synthetic data, if one is needed to explain the issue.

Do not include passwords, authentication tokens, recovery details, private documents, email contents, chat messages, calendar details, account identifiers or other personal information. Do not access, change or extract another person's data. Stop testing once the impact has been demonstrated.

Please give the maintainer a reasonable opportunity to assess and address a report before publicly disclosing technical details. This policy does not promise a response time, remediation deadline, bounty or other reward.

## Security design of the 1.4.0 development branch

The following describes the current `1.4.0` implementation on `main`, as validated by GitHub Actions run #770. Live Google-page checks and the final owner-reviewed store upload remain separate.

- The extension uses Chromium Manifest V3.
- The only declared browser API permission is `storage`. The manifest does not declare a separate `host_permissions` list or request `<all_urls>`.
- Website access is provided by the explicit HTTPS host and route patterns in `manifest.json` under `content_scripts.matches`. Those patterns cover the listed Google services and the documented Google Search routes; they do not grant access to unrelated websites or every page on every Google domain.
- The manifest does not declare a background service worker. The extension does not load remotely hosted code or make external network requests from its own runtime code.
- There is no analytics, telemetry, advertising, crash reporting, account system, extension-operated sync server or remote AI service.
- The content script reads the current supported page's hostname and path and candidate interface DOM information, such as accessible names, labels, titles, tooltips, interactive-control text and text within accessibility-labelled elements or recognised AI-panel candidates. Some candidate text may be in collapsed or currently hidden interface elements. The matcher examines this information locally to decide what to hide; it does not save page content or send page addresses or page content to an extension-operated server.
- The popup and full settings page store only service and individual-feature on/off preferences under the extension's settings key.
- The storage adapter uses browser-managed sync storage when it is available and falls back to local extension storage when it is not. Browser-managed sync may synchronise preferences according to the user's browser sync settings. Local fallback preferences remain in that browser profile.
- The GitHub Actions validation workflow is configured for GitHub-hosted Ubuntu runners with read-only repository contents permission. Once runner execution is available, it performs syntax checks, automated tests, package creation/verification and separate smoke tests of the exact packaged ZIP in Google's official Chrome for Testing build on the Stable channel and current vendor builds of Edge, Brave, Vivaldi, Opera One and Opera GX. The browser tests use local synthetic fixtures and do not access live Google account content. These are build-time checks, not extension runtime services. The post-merge run #770 completed successfully across source/tests/package validation and all six automated browser jobs. Those tests use synthetic page fixtures, not live Google accounts; see `RELEASE_CHECKLIST.md` for remaining checks.

The separate [privacy policy](PRIVACY.md) describes the information processed in the browser and the settings stored by the extension. Keep this policy, the privacy policy, the manifest and the actual release package consistent whenever permissions, website access, storage, data handling or network behaviour changes.

## Scope and limitations

This policy covers the extension's code and documentation in this repository. It does not cover vulnerabilities in Google websites or services, Google accounts, Chrome or other browsers, browser extension stores, or Google's own AI systems.

The extension hides matching visible Google AI controls and selected interface panels. It does not disable Google's AI models, change Google account permissions, prevent server-side AI processing or delete information held by Google. It is not a security boundary or a tool for preventing Google from processing account or page data.

Google may change page layouts, labels and accessibility information. Unlabelled controls and invisible background behaviour may not be detected. Report security vulnerabilities in this extension separately from ordinary Google website or product bugs.
