# Security policy

## Supported code

Security fixes are made against the latest code on the `main` branch. The current repository version is `0.1.0`, an unreleased development version. Draft pull-request branches are not published releases.

The popup implementation in pull request #5 is still a draft. Do not treat it as a published or store-approved release until it is merged, versioned and released.

## Reporting a vulnerability

Please report suspected security vulnerabilities privately. Use GitHub's **Report a vulnerability** option in this repository's Security tab when private vulnerability reporting is enabled.

If that option is unavailable, contact the repository maintainer privately through GitHub rather than opening a public issue or pull request with exploit details.

Include the affected commit or version, browser and version, affected host or page route, security impact and clear reproduction steps. Share a minimal proof of concept only when needed. Do not include passwords, authentication tokens, recovery details, private documents, email contents, account identifiers or other personal information.

Please allow the maintainer an opportunity to assess and address a report before publicly disclosing technical details. This policy does not promise a response or remediation deadline.

## Current security design on the popup branch

- The extension uses Manifest V3.
- The manifest requests only the browser `storage` permission for popup preferences. It does not declare a separate `host_permissions` list or request `<all_urls>`.
- Content-script access is limited to the explicit service-specific Google host and route patterns in `manifest.json`.
- There is no background service worker, remote code, analytics, telemetry, advertising, crash reporting or remote AI service.
- The content script checks interface labels, titles, tooltips, interactive-control text and selected labelled AI panels in the current page. It does not send page content to an extension server.
- The popup stores only service and feature on/off preferences. It uses browser-managed sync storage when available and falls back to local extension storage when sync is unavailable. The extension does not operate its own account or sync server.
- Browser-managed sync may synchronise preference settings according to the browser's own sync configuration. In the local-storage fallback, preferences stay in that browser profile.
- The extension source does not make external network requests or load remotely hosted code.
- The GitHub Actions validation workflow declares `contents: read` and runs syntax checks and automated tests on GitHub-hosted runners.

## Scope and limitations

This policy covers code and documentation in this repository. It does not cover Google websites, Google accounts, browser applications, browser extension stores or Google's own AI services.

The extension hides matching visible interface controls and selected AI destinations. It does not disable Google's AI models, change account permissions, prevent server-side AI processing or remove data held by Google.

Unlabelled controls and invisible background AI behaviour may not be detected. Report vulnerabilities in the extension itself separately from ordinary Google website or product bugs.
