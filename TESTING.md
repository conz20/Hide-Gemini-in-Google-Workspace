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

## Manual Firefox check (1.4.0 compatibility candidate)

Firefox cannot install the Chrome Web Store package directly. It uses Mozilla Add-ons and Mozilla's add-on signing process. The 1.4.0 manifest contains Gecko-specific metadata, but that alone does not prove full Firefox compatibility or approve a Firefox release.

1. Use a separate Firefox test profile and the 1.4.0 development branch/package.
2. Open `about:debugging#/runtime/this-firefox`.
3. Choose **Load Temporary Add-on** and select the Firefox test package's `manifest.json`.
4. Check for unsupported manifest keys or APIs, permission differences, popup/options-page errors and storage behaviour.
5. Repeat the expanded Google service checks above, including dynamic page changes and ordinary controls that must remain visible.
6. Check the browser console and extension manager for errors.
7. Record the Firefox version, operating system, package revision, test date and pass/fail result.

Do not list Firefox as a Chrome Web Store browser. Before public Firefox distribution, prepare and validate a Firefox-compatible package and submit it through Mozilla's signing/review process for Mozilla Add-ons (or another supported Mozilla-signed distribution channel). Keep Firefox results separate from the six Chrome Web Store targets.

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

## Future browser compatibility checks (separate stores)

These are future evaluation targets, not approved release browsers. They are not part of the six-browser Chrome Web Store release check.

### Firefox and Firefox-family browsers

Evaluate Firefox, Zen Browser, LibreWolf, Waterfox and Floorp separately. Where supported, start with the same Firefox-compatible WebExtension source, but check each browser's manifest handling, permissions, content-script injection, storage, popup/options pages and site access rules. Install through Mozilla Add-ons or a browser-supported local XPI/unpacked method as appropriate. Record the exact browser version, OS, package revision and result. Passing in Firefox does not automatically verify its forks or derivatives.

### Apple Safari

Safari requires a Safari Web Extension build packaged inside a macOS app. Use Apple's Web Extension conversion/packaging tools, then test in Safari on macOS. Check content scripts, permissions, toolbar popup, settings page and dynamic page changes. Public distribution requires an appropriately signed and notarized app and Apple's App Store or Developer ID distribution process. Do not treat the Chrome Web Store ZIP as a Safari installation package.

## Limits of current verification

Automated tests and the headless Chromium smoke test do not prove that every current Google interface variant has been recognised, or that the extension works in every Chromium browser. Some AI response panels do not expose a stable heading or accessible label and may remain visible. Google changes its interface over time. Manual checks in each intended desktop browser are required before calling the release fully verified.
