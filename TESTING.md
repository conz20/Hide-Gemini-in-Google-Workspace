# Testing

## Automated checks

Run the built-in Node.js test suite:

```sh
npm test
```

The tests cover service-specific AI controls for Search, Gmail, Drive, Docs, Sheets, Slides, Meet, YouTube, YouTube Studio, Google Ads, Cloud Console and Google Developers; semantic AI panel headings; host isolation; normal page content; Calendar invitations and RSVP actions; minimal permissions; and Firefox's no-data-collection declaration.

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

## Manual Firefox check

1. Open `about:debugging#/runtime/this-firefox`.
2. Choose **Load Temporary Add-on**.
3. Select this repository's `manifest.json`.
4. Repeat the expanded Google service checks above.
5. Check the browser console for extension errors.

## Limits of current verification

Automated tests do not prove that every current Google interface variant has been recognised. Some AI response panels do not expose a stable heading or accessible label and may remain visible. Google changes its interface over time, so manual checks in current Chrome and Firefox are required before calling a release fully verified.
