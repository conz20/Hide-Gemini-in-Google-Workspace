# Security policy

## Supported code

Security fixes are made against the latest code on the `main` branch. The current repository version is `0.1.0`, an unreleased development version. Draft pull-request branches are not published releases.

Older copies or unofficial modified builds may not receive security fixes. Keep the extension updated from the official repository and review release notes before installing a changed build.

## Reporting a vulnerability

Please report suspected security vulnerabilities privately. Use GitHub's **Report a vulnerability** option in this repository's Security tab when private vulnerability reporting is enabled.

If that option is unavailable, contact the repository maintainer privately through GitHub rather than opening a public issue or pull request with exploit details.

Include the affected commit or version, browser and version, affected host or page route, the security impact, and clear reproduction steps. Share a minimal proof of concept only when necessary. Do not include passwords, authentication tokens, recovery details, private documents, email contents, account identifiers or other personal information.

Please allow the maintainer an opportunity to assess and address a report before publicly disclosing technical details. No response or remediation deadline is guaranteed by this policy.

## Current security design

- The extension uses Manifest V3.
- The current `main` manifest requests no additional browser API permissions and declares no separate `host_permissions` list.
- Content-script access is limited to the explicit Google hosts and routes listed in `manifest.json`. Google Search access is restricted to the homepage, `/search` and `/ai` routes on the included Search domains.
- There is no background service worker, extension storage, remote code, analytics, telemetry, advertising, crash reporting or remote AI service.
- The extension checks interface-control labels, titles, tooltips and selected labelled AI panels locally in the current page. It does not send page content to an extension server.
- The GitHub Actions validation workflow declares `contents: read` and runs syntax checks and automated tests on GitHub-hosted runners.

## Scope and limitations

This policy covers the code and documentation in this repository. It does not cover Google's websites, Google accounts, browser applications, browser extensions stores or Google's own AI services.

The extension hides matching visible interface controls and selected labelled panels. It does not disable Google's AI models, change account permissions, prevent server-side AI processing or remove data stored by Google.

Google may change page structure or accessibility labels. Unlabelled controls and invisible background behaviour may not be detected. Report security concerns in the extension itself separately from ordinary website or product bugs.
