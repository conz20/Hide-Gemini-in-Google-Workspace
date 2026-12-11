# Security policy

## Supported version
Security fixes are applied to the latest version on the `main` branch. Older copies may not receive fixes.

## Reporting a vulnerability
Please use GitHub's private vulnerability reporting for this repository when it is available. Do not include passwords, account recovery details, private documents or other personal information in a public issue.

## Security design
- Manifest V3.
- No browser API permissions are requested.
- No background worker, remote code, analytics or network requests.
- Content scripts are restricted to the Google Workspace host patterns in `manifest.json`.
- Automated checks use read-only repository permissions.
