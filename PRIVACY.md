# Privacy

Hide Gemini in Google Workspace is designed to work locally in the browser.

## What it does

The extension checks interface-control labels, titles, tooltips and the visible text of interactive controls on the exact Google sites listed in `manifest.json`. It hides controls that mention “Gemini” and a small set of explicitly recognised feature names: AI Mode and AI Overviews in Search; Ask YouTube; Ask Studio; Ask Advisor/Ask Adviser; and Side Panel Chat, Code Explain and Search Summaries on Google Developers. It does not hide generic controls merely because they say “AI”, “Ask”, or “Search”.

## What it does not do

- It does not collect or transmit account information, email, document contents, calendar events, chat messages or files.
- It does not use analytics, telemetry, advertising, crash reporting or remote AI services.
- It does not make network requests.
- It does not use cookies, browser history, bookmarks, local storage or sync.
- It does not request extra browser API permissions such as tabs or storage.

The extension has page access only on the specific Google host patterns listed in `manifest.json`, including Google Search, Workspace, YouTube, Analytics, Ads, Cloud Console and Google Developers. It does not have access to all websites. It uses no background worker and no remote code.

## Limitations

Google may change its page layout or accessibility labels. A control without one of the recognised names may not be recognised until the extension is updated. The extension hides matching interface controls; it does not remove Gemini from Google's account, disable Google's services, remove every AI-generated response or alter data stored by Google.
