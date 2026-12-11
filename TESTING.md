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

## Manual Firefox check (current 0.1.0 main-branch build)

1. Open `about:debugging#/runtime/this-firefox`.
2. Choose **Load Temporary Add-on**.
3. Select this repository's `manifest.json`.
4. Repeat the expanded Google service checks above.
5. Check the browser console for extension errors.

Firefox is not part of the planned 1.4.0 Chromium / Chrome Web Store release. Keep Firefox results separate from the six Chromium browser targets below.

## Manual checks for the planned 1.4.0 Chromium release

The planned release targets Google Chrome, Microsoft Edge, Brave, Vivaldi, Opera One and Opera GX using one Chromium Manifest V3 codebase and one planned Chrome Web Store listing. Test each browser separately; passing in Chrome does not automatically verify the other browsers.

For each target browser:

1. Record the browser name, exact version, operating system and date.
2. Install the development build using the browser's supported unpacked-extension method, or install the test listing from the Chrome Web Store when one exists.
3. For Edge, choose **Allow extensions from other stores** if prompted, then install the item from the Chrome Web Store. For Brave and Vivaldi, use the browser's own Chrome Web Store installation flow. For Opera One and Opera GX, follow the current **Add to Opera** prompt; Opera's help page and forum guidance describe different setup flows across versions, so install a helper add-on only if the current browser's own instructions require it.
4. Confirm the extension loads and that its popup and full settings page open.
5. Repeat the Google service checks above, including dynamic page changes and normal controls that must remain visible.
6. Check the browser's extension manager and developer console for manifest, permission, storage or content-script errors.
7. Record pass/fail, screenshots or relevant error details. Do not mark a browser verified based only on its Chromium engine or its ability to install Chrome Web Store items.

## Limits of current verification

Automated tests and the headless Chromium smoke test do not prove that every current Google interface variant has been recognised, or that the extension works in every Chromium browser. Some AI response panels do not expose a stable heading or accessible label and may remain visible. Google changes its interface over time. Manual checks in each intended desktop browser are required before calling the release fully verified.
