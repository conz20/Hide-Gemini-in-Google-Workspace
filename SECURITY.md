# Security policy

## Supported code and release status

The latest code on `main` remains the repository's current default-branch build. The `1.4.0` implementation in pull request #5 is still development work and is not a public or store-approved release.

Security fixes should be made against the affected current code and reviewed before release. Older copies, unofficial modified builds and unreleased draft builds may not receive security fixes.

## Reporting a vulnerability

Please report suspected security vulnerabilities privately. Use GitHub's **Report a vulnerability** option in this repository's Security tab when private vulnerability reporting is enabled.

If that option is unavailable, contact the repository maintainer privately through GitHub rather than opening a public issue or pull request with exploit details.

Include the affected commit or version, browser and version, affected host or page route, security impact and clear reproduction steps. Share a minimal proof of concept only when needed. Do not include passwords, authentication tokens, recovery details, private documents, email contents, account identifiers or other personal information.

Please allow the maintainer an opportunity to assess and address a report before publicly disclosing technical details. This policy does not promise a response or remediation deadline.

## Security design of the 1.4.0 development branch

- The extension uses Manifest V3.
- The manifest requests only the browser `storage` permission for the settings popup and options page. It does not declare a separate `host_permissions` list or request `<all_urls>`.
- Content-script access is limited to the explicit service-specific Google host and route patterns in `manifest.json`.
- There is no background service worker, remote code, analytics, telemetry, advertising, crash reporting or remote AI service.
- The content script checks interface labels, titles, tooltips, interactive-control text and selected labelled AI panels in the current page. Page text is used locally for matching and is not sent to an extension server.
- The popup and full settings page store only service and feature on/off preferences under the extension's settings key.
- The existing storage adapter uses browser-managed sync storage when it is available and falls back to local extension storage when sync is unavailable. Browser-managed sync may synchronise preferences according to the browser's own sync settings; local fallback preferences stay in that browser profile.
- The extension does not operate its own account or sync server and does not make external network requests or load remotely hosted code.
- The GitHub Actions workflow declares `contents: read` and validates the project on GitHub-hosted runners. It runs syntax checks, automated tests, package creation and a headless Chromium smoke test.

## Scope and limitations

This policy covers code and documentation in this repository. It does not cover Google websites, Google accounts, browser applications, browser extension stores or Google's own AI services.

The extension hides matching visible interface controls and selected AI destinations. It does not disable Google's AI models, change account permissions, prevent server-side AI processing or remove data held by Google.

Unlabelled controls and invisible background AI behaviour may not be detected. Report vulnerabilities in the extension itself separately from ordinary Google website or product bugs.
