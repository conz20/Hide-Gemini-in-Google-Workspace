# Chrome Web Store image assets

- `promo.svg` is the editable source template for the small promotional image.
- Its six product-image placeholders are filled at build time from the extension's own local SVG assets: Gmail, Drive, Docs, Sheets, Meet and YouTube. The capture script embeds the vector artwork directly and namespaces SVG IDs so gradients, masks and filters cannot collide.
- No remote images are loaded when the promotional image is rendered.
- GitHub Actions renders the finished artwork at the exact required **440×280 px** dimensions and uploads the PNG in the `chrome-web-store-listing-assets` artifact.
- The two settings screenshots are captured from the real extension settings page in Chrome for Testing and are included in the same artifact.
- Upload the generated PNG and at least one screenshot to the Chrome Web Store dashboard. Do not upload this SVG template directly.

The current Chrome Web Store image guide requires a 128×128 extension icon inside the extension ZIP, one 440×280 small promotional image, and at least one screenshot at 1280×800 or 640×400. A 1400×560 marquee image is optional.

Reference: https://developer.chrome.com/docs/webstore/images
