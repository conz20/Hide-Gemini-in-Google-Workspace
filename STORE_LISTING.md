# Chrome Web Store listing draft

> **Owner review required before submission:** the proposed listing title is `AI Feature Hider for Google Workspace™`. The extension's own product name is `AI Feature Hider`; “for Google Workspace™” is a compatibility reference, not a claim that Google made, approved or sponsors the extension. This wording follows Google's published Chrome Web Store compatibility-reference guidance, but it is not Google's approval or a guarantee against a trademark objection. The owner must retain and verify written permission for all bundled Google product artwork. The current candidate package and listing images have been rebuilt and passed all seven automated jobs in run #774; complete the owner-only store checks before submission. See [GOOGLE_BRAND_ASSET_REVIEW.md](GOOGLE_BRAND_ASSET_REVIEW.md) and [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md).

**Status:** the 1.4.0 source implementation and AI Feature Hider identity are merged into `main`. PR #30 contains the final repository-link and release-documentation cleanup. Its candidate passed all seven jobs in run #774; the ZIP and listing images have been downloaded and checked. The Chrome Web Store listing has not been submitted or approved. See [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md) for the remaining account-owner steps.

## Candidate release files — PR #30 validation, run #774, 13 December 2026

- Candidate commit: `d29cfeb255175b3554ec46df55e05b9a8673509e`.
- GitHub Actions run #774: all seven jobs passed; 125 Node test entries (123 passed, 0 failed, 2 skipped).
- Package artifact: [#16623745567](https://github.com/conz20/AI-Feature-Hider/actions/runs/48990224159/artifacts/16623642021).
- Inner ZIP: `ai-feature-hider-1.4.0.zip`.
- SHA-256: `a82d0d1c72998a5a17b350c616f64b5871ad7e6a399e3d6120e0a10bc2b00a2f` (verified against `SHA256SUMS.txt`).
- Store images: [artifact #16623261422](https://github.com/conz20/AI-Feature-Hider/actions/runs/48990224159/artifacts/16622898179); includes the required 440×280 promo PNG, two 1280×800 settings screenshots and two 360×600 popup previews.
- This is the PR-validated candidate package with the renamed privacy links. The Chrome Web Store listing remains a draft. No submission or approval is claimed.

## Listing information

**Name:** AI Feature Hider for Google Workspace™

**Short description:** Hide Gemini™ buttons, side panels and other visible AI controls across supported Google services.

**Category:** Productivity

**Language:** English

**Support URL:** https://github.com/conz20/AI-Feature-Hider/blob/main/SUPPORT.md

**Public-link status:** GitHub confirms this repository is public. The privacy policy, support guide and Issues page are hosted here as public HTTPS pages. The owner should still open the exact links in a signed-out browser before submission. Keep the dashboard privacy URL and both in-product privacy links consistent.

**Detailed description:**

AI Feature Hider is an independent browser extension for use with Google Workspace™ and other supported Google services. It is not affiliated with, endorsed by or sponsored by Google LLC.

AI Feature Hider helps you hide visible AI buttons, side panels, prompts and clearly labelled AI sections across supported services.

Use the compact 360×600-pixel toolbar popup for quick changes or open the full settings page for all controls. Both settings views use a single vertical list with clear separators and compact service rows. The popup has its own scrollbar and hides longer service descriptions, which remain available in the full settings page. All individual-options dropdowns start expanded by default, so you can see the switches directly underneath each product. Each dropdown can still be collapsed to shorten the list. Feature names and explanations are displayed on separate lines in the full settings page; the compact toolbar popup hides the longer explanations. Hide all supported AI features, switch off hiding for a whole Google service, or control individual features separately. **On means hide. Off means show.** Changes apply to supported pages that are already open, including controls added after a page loads.

**Privacy and local processing:** On supported Google pages and Google Flow Music, the extension checks the current page address (hostname and path) and labelled interface text locally in your browser. This includes accessible names and descriptions, titles, tooltips, text inside interactive controls, and DOM text within accessibility-labelled elements or recognised AI-panel candidates. Some candidate text may be inside collapsed or currently hidden interface elements. The extension does not perform a general-purpose scan of ordinary page paragraphs or whole document bodies. This page-data processing is strictly necessary to identify and hide the supported AI controls and panels, and is not used for unrelated purposes. It does not save page content or send page addresses or page text to the developer or an extension server. Your settings are stored by your browser using sync storage when available, or local extension storage otherwise. By choosing to install this extension after reviewing this disclosure, you consent to this limited local processing for the single purpose described above. Do not install it if you do not agree. See the linked privacy policy for the full explanation.

The extension does not disable Google's underlying AI services, change Google account settings, bypass AI safety guardrails or service restrictions, or prevent invisible AI processing that happens on Google's servers. It only changes the visibility of matching controls and panels in your browser. AI Feature Hider is an independent project and is not affiliated with Google.

## Single purpose

Hide recognisable AI controls and selected AI panels on supported websites, so people can choose which visible AI entry points remain on screen.

**Trademark attribution:** Gemini is a trademark of Google LLC. Google Workspace is a trademark of Google LLC. Google is a trademark of Google LLC. YouTube is a trademark of Google LLC. Use of these trademarks is subject to Google Permissions.

## Permission explanations

- **storage:** saves the user's service and individual feature preferences.
- **Website access / content-script match patterns:** allows the content script to check visible interface controls and panels only on the exact HTTPS Google-owned hosts and routes listed in manifest.json, plus the official Google Flow Music hosts `flowmusic.app` and `www.flowmusic.app`. The current page hostname and path are checked locally so the extension applies only the matching rules for supported Google services and Search routes.

The extension has no background service worker, does not load remote code and does not make network requests from its own source.

## Privacy policy URL

https://github.com/conz20/AI-Feature-Hider/blob/main/PRIVACY.md

**Pre-submission check:** The repository is public and this file is present on `main`. The owner must still confirm the exact URL in a signed-out browser and enter this same URL in the developer dashboard and in-product privacy notices.

## Chrome Web Store Privacy practices dashboard

The dashboard declarations must match the extension's actual local processing and the public privacy policy. The extension accesses user data in these categories:

| Chrome Web Store data category | Exact information accessed | Purpose | Stored or shared by the extension? |
|---|---|---|---|
| **Web browsing activity** | Current page hostname and pathname on the supported HTTPS Google service hosts and Google Flow Music hosts. Query strings and URL fragments are not read. | Decide whether the current page and route have hiding rules. | Not saved as browsing history or logs; not sent to the developer or an extension server; not shared with third parties. |
| **Website content** | Interface text used by the matcher: accessible names and descriptions, titles, tooltips, text inside interactive controls, and DOM text within accessibility-labelled elements or recognised AI-panel candidates. Some candidate text may be inside collapsed or currently hidden interface elements. | Identify the AI controls and panels the user chose to hide. | Processed locally in the active tab; page content is not saved, transmitted or shared by the extension. |
| **Settings / preferences** | Service and individual-feature on/off preferences chosen by the user. | Remember the user's choices. | Stored under one extension settings key in browser sync storage when available, otherwise browser local extension storage. Browser-managed sync may synchronise these preferences according to the user's browser settings. |

For the dashboard, answer that the extension **does handle user data** and select **Web browsing activity** and **Website content** for the page information above. Also disclose the service and feature preferences if the dashboard asks about stored settings or provides an **Other** / preferences category; do not misclassify those preferences as website content or browsing activity. Describe the page-data purpose as the extension's single purpose, and declare that page data are not sold or shared with third parties. Do not declare that the extension handles no data merely because it does not transmit page content to a developer-operated server. Do not claim that browser-managed preference sync is a project-operated server.

The dashboard must also describe the storage permission and the limited Google website access consistently with the manifest. The privacy policy URL must be entered in the dedicated Privacy practices field, not only in the description. Re-check the exact dashboard wording at submission time and do not certify any statement that does not match the final uploaded ZIP.

## Supported Chrome Web Store browsers

There is one planned store listing: the Google Chrome Web Store. The planned 1.4.0 package targets these six desktop Chromium browsers:

- Google Chrome
- Microsoft Edge
- Brave
- Vivaldi
- Opera One
- Opera GX

Edge, Brave and Vivaldi use their documented Chrome Web Store installation flow. For Opera One and Opera GX, follow the current Opera instructions. Opera's official help currently describes installing the **Install Chrome extensions** add-on from Opera's add-ons store before choosing **Add to Opera** on the Chrome Web Store. The correct steps may vary by version; use Opera's current instructions and don't claim the extension has been verified in Opera GX until a separate test is recorded.

Official installation references:

- Chrome: https://support.google.com/chrome_webstore/answer/2664769
- Microsoft Edge: https://support.microsoft.com/en-us/edge/add-turn-off-or-remove-extensions-in-microsoft-edge
- Brave: https://brave.com/learn/using-chrome-extensions-in-brave/
- Vivaldi: https://help.vivaldi.com/desktop/appearance-customization/extensions/
- Opera One and Opera GX: https://help.opera.com/en/latest/customization/

Firefox, Safari, Arc, Zen, LibreWolf, Waterfox and Floorp are not 1.4.0 release targets. Other browser-family builds will be considered as separate future extension projects.

## Required store images

The current Chrome Web Store image guide requires all three of these asset types:

- **128×128 PNG extension icon:** included in the extension ZIP. The dashboard uses this icon from the package.
- **440×280 PNG or JPEG small promotional image:** the editable artwork source is [`store-assets/promo.svg`](store-assets/promo.svg). The Chrome job renders it as a 440×280 PNG and includes it in the `chrome-web-store-listing-assets` GitHub Actions artifact. Upload the generated PNG, not the SVG source.
- **At least one screenshot:** the Chrome job captures two genuine 1280×800 screenshots of the actual extension settings page. Both are included in the same artifact. Chrome Web Store accepts 1280×800 or 640×400 screenshots and allows up to five. A screenshot showing a Google product page must come from a genuine, current browser session; do not present synthetic Google pages, mock-ups, fabricated testimonials or generated images as real product screenshots.

The 1400×560 marquee image is optional. A promotional video is not required by the current image guide.

The `chrome-web-store-listing-assets` artifact contains:
1. `chrome-web-store-small-promo-440x280.png`
2. `settings-services-1280x800.png`
3. `settings-features-1280x800.png`

Reference: [Google Chrome Web Store image requirements](https://developer.chrome.com/docs/webstore/images).

## Remaining owner actions before submission

1. Pass the automated six-browser vendor-package matrix and complete live Google-page checks in all six target browsers.
2. Review the genuine settings screenshots from the GitHub Actions artifact and upload at least one accepted image; capture additional genuine Google-page screenshots only from real tested sessions.
3. Publish and verify the privacy policy URL, and complete the Chrome Web Store Privacy practices declarations using the final source and package.
4. Confirm the developer account's required 2-Step Verification, current contact details, support URL and distribution choices.
5. Upload the exact reviewed package and submit it to Google's review process.

Do not say the extension is available in the Chrome Web Store or approved until Google has approved and published it.
