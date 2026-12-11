# Testing

## Automated checks

Run the built-in Node.js test suite:

```sh
npm test
```

The tests cover all 12 feature settings and popup wiring as well as service-specific AI controls for Search, Gmail, Drive, Docs, Sheets, Slides, Meet, YouTube, YouTube Studio, Google Ads, Cloud Console and Google Developers; semantic AI panel headings; host isolation; normal page content; Calendar invitations and RSVP actions; minimal permissions; and Firefox's no-data-collection declaration.

## Popup settings check

1. Open the extension popup from the Chrome toolbar.
2. Confirm it is one scrollable page with a master **Hide all** switch and the 12 named feature switches grouped under Docs/Sheets/Slides, Drive, Gmail and Search.
3. Turn each feature switch off and confirm only its matching controls remain visible. Confirm shared Panel and Ask Gemini switches affect their documented services.
4. Close and reopen the popup; confirm the choice is retained.
5. Turn **Hide all** off and confirm all 12 switches are off. Turn it back on and confirm all 12 switches are on.

## Manual Chrome check

1. Open `chrome://extensions`.
2. Turn on **Developer mode**.
3. Choose **Load unpacked** and select this repository folder.
4. Open Google Search using several regional addresses from Google's published supported-domain list, including both apex and `www` forms where available. Confirm the homepage, `/search` results and `/ai` routes are covered. Then open Gmail, YouTube, Drive, Docs, Sheets, Slides, Meet and Chat.
5. Also open YouTube Studio, Analytics, Google Ads, Cloud Console and Google Developers.
6. Confirm the listed AI controls and labelled AI panels are hidden. Confirm ordinary page content, normal navigation, unrelated controls, email content and Calendar invitations/RSVP actions remain visible.
7. Repeat on Calendar, Keep, Sites and Forms to ensure the existing coverage still works.
8. Refresh each page and confirm controls added after page load are also detected.
9. Check the browser extension page for manifest or content-script errors.

## Other Chromium browser compatibility

The same extension package is intended for Edge, Brave, Vivaldi, Opera and Opera GX, and Arc where the browser and operating system support extensions. Installation rules differ by browser. Validate each browser separately before claiming support. The only planned store listing is the Google Chrome Web Store.

## Manual Firefox check

1. Open `about:debugging#/runtime/this-firefox`.
2. Choose **Load Temporary Add-on**.
3. Select this repository's `manifest.json`.
4. Repeat the expanded Google service checks above.
5. Check the browser console for extension errors.

## Limits of current verification

Automated tests do not prove that every current Google interface variant has been recognised. Some AI response panels do not expose a stable heading or accessible label and may remain visible. Google changes its interface over time, so manual checks in current Chrome and Firefox are required before calling a release fully verified.
