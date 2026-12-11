# Privacy

Hide Gemini in Google Workspace is designed to work locally in the browser.

## What it does

The extension checks interface-control labels, titles, tooltips and visible text of interactive controls on the exact Google sites listed in `manifest.json`. Search access remains limited to the homepage, `/search` and `/ai` routes on the published domain list. Feature matching is specific to each Google service and covers the AI controls and labelled panels documented in the README. The extension also checks the first 240 characters of semantic section/region/dialog/sidebar containers for a small set of recognised AI panel headings. It does not hide controls merely because they contain a generic word such as “AI”, “Ask”, “Search”, “Write”, or “Reply”.

## What it does not do

- It stores only the user's on/off preferences in `chrome.storage.sync`, using the browser's built-in extension settings sync. The extension does not send preferences to its own servers or any third-party service.
- It does not store or transmit account information, email, document contents, calendar events, chat messages or files. Local matching is performed in the current page only; no page text is sent anywhere.
- It does not use analytics, telemetry, advertising, crash reporting or remote AI services.
- It does not make network requests.
- It does not use cookies, browser history, bookmarks or web-page `localStorage`. The browser's extension sync storage is used only for the user's settings.
- It requests only the `storage` permission. It does not request tabs, history, bookmarks or broad additional host permissions.

The extension has page access only on the specific Google host and route patterns listed in `manifest.json`. Google Search coverage follows Google's published supported-domain list and is limited to Search routes; the extension does not have access to all pages on those domains or to unrelated websites. It uses no background worker and no remote code.

## Limitations

Google may change its page layout or accessibility labels. A control without one of the recognised names may not be recognised until the extension is updated. AI panels are detected only when their accessible name or semantic panel heading matches a supported feature label; unlabelled or differently structured generated responses can remain visible. The extension hides matching interface controls and selected panels; it does not remove Gemini from a Google account, disable Google's services or alter data stored by Google. Calendar invitations and RSVP actions are not targeted by Gmail-specific rules.
