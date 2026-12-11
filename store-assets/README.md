# Chrome Web Store image assets

- `promo.svg` is the editable source for the small promotional image.
- GitHub Actions renders this artwork with the exact required **440×280 px** dimensions and uploads the PNG in the `chrome-web-store-listing-assets` artifact.
- The two settings screenshots are captured from the real extension settings page in Chrome for Testing and are included in the same artifact.
- Upload the generated PNG and at least one screenshot to the Chrome Web Store dashboard. Do not upload this SVG source file directly.

The current Chrome Web Store image guide requires a 128×128 extension icon inside the extension ZIP, one 440×280 small promotional image, and at least one screenshot at 1280×800 or 640×400. A 1400×560 marquee image is optional.

Reference: https://developer.chrome.com/docs/webstore/images
