# Testing

## Automated checks

Run the built-in Node.js test suite:

```sh
npm test
```

The tests cover Gemini label matching, unrelated page text, manifest version, supported site patterns, minimal permissions and Firefox's no-data-collection declaration.

## Manual Chrome check

1. Open `chrome://extensions`.
2. Turn on **Developer mode**.
3. Choose **Load unpacked** and select this repository folder.
4. Open Gmail, Drive, Docs, Sheets, Slides, Calendar, Meet and Chat.
5. Confirm Gemini-labelled controls are hidden and ordinary page content and unrelated controls remain visible.
6. Refresh each page and confirm controls added after page load are also hidden.
7. Check the browser extension page for manifest or content-script errors.

## Manual Firefox check

1. Open `about:debugging#/runtime/this-firefox`.
2. Choose **Load Temporary Add-on**.
3. Select this repository's `manifest.json`.
4. Repeat the Google Workspace checks above.
5. Check the browser console for extension errors.

## Limits of current verification

Automated tests do not prove that every current Google Workspace interface variant has been recognised. Google changes its interface over time, so manual checks in current Chrome and Firefox are required before calling a release fully verified.
