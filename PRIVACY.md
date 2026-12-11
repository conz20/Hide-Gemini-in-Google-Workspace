# Privacy

Hide Gemini in Google Workspace is designed to work locally in the browser.

## What it does

The extension checks interface-control labels, titles, tooltips and the visible text of buttons and links on the Google Workspace sites listed in `manifest.json`. When a control is labelled with the word “Gemini”, it hides that control in the current page.

## What it does not do

- It does not collect or transmit account information, email, document contents, calendar events, chat messages or files.
- It does not use analytics, telemetry, advertising, crash reporting or remote AI services.
- It does not make network requests.
- It does not use cookies, browser history, bookmarks, local storage or sync.
- It does not request extra browser API permissions such as tabs or storage.

The extension has page access only on the exact Google Workspace site patterns listed in `manifest.json`. It does not have access to all websites. It uses no background worker and no remote code.

## Limitations

Google may change its page layout or accessibility labels. A Gemini control whose label does not contain “Gemini” may not be recognised until the extension is updated. The extension hides matching interface controls; it does not remove Gemini from Google's account, disable Google's services, or alter data stored by Google.
