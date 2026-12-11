# Privacy

Hide Gemini in Google Workspace is designed to work locally in the browser.

## What it does
The extension checks the labels of interface controls on the Google Workspace sites listed in `manifest.json`. When a control is labelled with the word “Gemini”, it hides that control in the current page.

## What it does not do
- It does not read, collect, store, transmit or analyse account information, email, documents, calendar events, chat messages or files.
- It does not use analytics, telemetry, advertising, crash reporting or remote AI services.
- It does not make network requests.
- It does not use cookies, browser history, bookmarks, local storage or sync.
- It does not request browser permissions or broad access to all websites.

The content script runs only on the exact Google Workspace site patterns listed in `manifest.json`. The extension uses no background worker and no remote code.

## Limitations
Google may change its page layout or accessibility labels. A Gemini control whose label does not contain “Gemini” may not be recognised until the extension is updated. The extension hides matching interface controls; it does not remove Gemini from Google's account, disable Google's services, or alter data stored by Google.
