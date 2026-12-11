# Security policy

## Supported version
Security fixes are applied to the latest version on the `main` branch. Older copies may not receive fixes.

## Reporting a vulnerability
Please use GitHub's private vulnerability reporting for this repository when it is available. Do not include passwords, account recovery details, private documents or other personal information in a public issue.

## Security design
- Manifest V3.
- No extra Browser API permissions such as tabs or storage are requested.
- Page access is limited to the Google Workspace site patterns in `manifest.json`.
- No background worker, remote code, analytics or network requests.
- Automated checks use read-only repository permissions.
