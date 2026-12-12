# 1.4.0 release readiness checklist

**Release state: IMPLEMENTATION COMPLETE — OWNER SUBMISSION PENDING**

The 1.4.0 implementation was merged into `main` through [pull request #5](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/pull/5) on 12 December 2026. All seven checks passed on the redesigned `main` build in [workflow run #662](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/actions/runs/48952642925). The code is merged but has not been submitted to or published by the Chrome Web Store.

The final original-palette correction was merged through [PR #18](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/pull/18). The exact PR source commit passed [validation run #669](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/actions/runs/48954256982) before merge: all 7 jobs passed, including all six browser targets; `npm test` reported 110 entries, 108 passed, 0 failed and 2 skipped.

The neutral-monogram replacement and refreshed promotional image were merged to `main` through [PR #20](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/pull/20) on 12 December 2026 (merge commit `2f3ef74655cecdef88b7add0200c7c090518e9c3`). The exact pre-merge source commit passed [validation run #676](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/actions/runs/48957607962): all 7 jobs passed, including all six browser targets; `npm test` reported 111 entries, 109 passed, 0 failed and 2 skipped. The verified package SHA-256 is `175e77c78d009d334c14cfa31e16fdcd676b4e0ed2bd382a8f4496cb847ce5b5`. The package and screenshots were downloaded and reviewed; the promo and UI badges are legible and use the original teal/warm-neutral identity. The post-merge `main` workflow run #679 was queued when this checklist update was prepared.

The all-service image implementation is included in PR #27. It replaces the previous initials placeholders with 49 image mappings, keeps the refreshed coloured Gemini/AI Studio/Notebook artwork merged through PR #26, bundles the final images into the 1.4.0 ZIP, and keeps image loading offline at runtime. The PR #27 final-head validation and package screenshot review are the release evidence for this update.

## Documentation and project policies

- [x] README intentionally has no right-aligned **More** navigation dropdown. Core contributor, security, licensing and conduct guidance remains in its own root-level documents.
- [x] The Code of Conduct is present on `main` and the 1.4.0 development branch.
- [x] The licensing status is documented on both branches. No software licence has been selected, so the project is not described as open source and no licence terms have been invented.
- [x] The contributor guide links to the Code of Conduct and licensing status.
- [x] Checked relative links across the 12 Markdown files in the development branch; all 10 distinct local link targets resolve to repository files.
- [x] Run `tests/documentation.test.js` as part of the complete `npm test` suite on the redesigned main build; it passed in run #662.

## Settings interface acceptance

- [x] Both the toolbar popup and full settings page use the same renderer and saved preferences.
- [x] Both open settings views listen for browser storage changes and update existing switches in place; the save callback does not rebuild the interface and discard focus.
- [x] Chrome, Edge, Brave, Opera One and Opera GX confirmed live two-way popup/options synchronization and keyboard-focus retention. Vivaldi passed a popup/options-page smoke test with the expected controls; its synthetic page-fixture checks are not claimed.
- [x] All 48 service rows display a matching local image beside their name and switch. The 49 service mappings (48 services plus the shared Workspace row) use 30 SVG mappings and 19 PNG mappings across 10 distinct PNG images: nine official-site favicons and the Google Flow app icon from its official TestFlight listing. Shared files are reused where products share an image or hostname.
- [x] Each individual AI feature group has a labelled heading and dropdown chevron; the group controls do not use product artwork.
- [x] Group headings are real keyboard-accessible buttons with `aria-expanded` and `aria-controls`.
- [x] Expanding and collapsing a group only hides or shows that group's own feature switches. It does not change saved feature preferences.
- [x] The popup is fixed at 360×600 pixels and contains one independently scrollable vertical list. The full settings page is a normal-flowing, single-column page capped at 720 pixels wide; its footer no longer overlaps the list.
- [x] Product settings are arranged vertically: 48 product/service Hide all switches plus 89 individual feature switches, grouped beneath each matching product. The four cross-product Workspace controls have their own shared group. All dropdowns start expanded.
- [x] Unit/source-contract tests cover all 49 image mappings, 39 unique bundled image files, safe SVG content, square PNG validation, the 10 distinct site/app image sources, local-only runtime image loading, popup size and scrollbar, dropdown structure, accessibility, grouped switch placement and full-page single-column styling.
- [x] Source-contract tests require all 89 individual feature switches to be assigned exactly once to the correct product or shared group.
- [x] Individual feature names and explanations appear on separate lines with clear spacing in the full settings page; the compact toolbar popup continues to hide descriptions. The regression test and browser layout assertion passed in PR #15, and the final main build passed in run #662.
- [x] Browser smoke tests require all 49 service and shared Workspace images to load from the packaged extension, and cover expand/collapse interaction in the supported-browser test flows.
- [x] The complete test suite and all six browser jobs passed on the redesigned main build in run #662.

## Code and package gates

- [x] PR #5 was squash-merged into `main` after all seven final-head workflow jobs passed.
- [x] Run `npm test` successfully on the post-merge build: 109 test entries, 107 passed, 0 failed and 2 skipped; the six browser validation jobs ran separately.
- [x] Run the real package build successfully; the 1.4.0 ZIP bundles all mapped service images locally, including the downloaded site/app PNGs, and passes archive-integrity validation.
- [x] The workflow creates one release ZIP and SHA-256 sidecar, then shares the same verified artifact, including all bundled product marks, with all six browser jobs.
- [x] The package script normalises staged file timestamps, sorts archive paths and strips extra ZIP metadata before writing the archive.
- [x] A regression test guards the deterministic ZIP command and the single-artifact/checksum workflow.
- [x] Every GitHub-maintained `actions/*` dependency is pinned to a verified full commit SHA; the package workflow regression test rejects floating version tags.
- [x] Dynamic `aria-labelledby` / `aria-describedby` changes resolve only matching ID references through one deduplicated selector; the focused source-contract and simulation tests pass (2/2).
- [x] Saved-settings merging now safely handles missing or malformed top-level settings and null/array feature or service maps; regression tests cover defaults, partial preferences and preservation of valid values.
- [x] The focused storage module test run passed 8/8 cases in an isolated Node harness using the current branch's storage implementation and corresponding test cases; this is not the complete repository test suite.
- [x] The matcher leaves ordinary unlabelled `aside` content visible while retaining recognised AI sidebars; the complete 54-case matcher test file passed in an isolated harness.
- [x] Parsed all 16 JavaScript source, test and build files from the current branch; no syntax errors were found.
- [x] Parsed the manifest and package metadata: both report version `1.4.0`, the manifest declares only `storage`, contains no broad host permission or all-sites match, and its 1,536 HTTPS match patterns are unique.
- [x] Run the expanded storage regression tests and complete suite on the redesigned main build; the complete suite passed in run #662.
- [x] Confirm the exact ZIP tested by the browser matrix is the same verified 1.4.0 package artifact intended for owner review and store submission; all 49 image mappings resolve to local files inside the ZIP, with no remote image requests at runtime.
- [x] Verify `SHA256SUMS.txt` against the package locally and in all six browser jobs; retain the workflow artifacts for 90 days.
- [x] Confirm the manifest and package both report version `1.4.0`; no public release tag has been created.
- [x] Verified the current package contains the 39 unique local image files required by the 49 service mappings. No initials/monogram fallback remains; the popup and settings page load local assets only.

## Browser validation

The automated matrix uses GitHub-hosted Ubuntu runners. It tests the packaged extension with local synthetic Google-page fixtures. Chrome automation uses Google's Chrome for Testing stable-engine build rather than the retail Chrome Web Store install flow.

- [x] GitHub Actions validation job passed on the redesigned main build in run #662.
- [x] Google Chrome matrix job passed (Chrome for Testing stable-engine build).
- [x] Microsoft Edge matrix job passed.
- [x] Brave matrix job passed.
- [x] Vivaldi popup/options-page compatibility smoke test passed. Page-fixture content-script checks are not claimed for Vivaldi.
- [x] Opera One matrix job passed.
- [x] Opera GX matrix job passed.
- [x] The browser jobs recorded their browser executable/version information in their logs; see run #662.
- [ ] Perform real Google-page checks in all six target browsers, recording browser version, operating system and installation method.
- [ ] After Chrome Web Store publication, separately test installation and updates from the live listing in retail Chrome, Edge, Brave, Vivaldi, Opera One and Opera GX.

**Current runner and CI status (12 December 2026):** The repository is public and uses standard `ubuntu-latest` GitHub-hosted runners. No paid larger runners or self-hosted runners were used.

The redesigned main build was validated in [run #662](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/actions/runs/48952642925). All seven jobs passed: source/tests/package validation, Chrome, Edge, Brave, Vivaldi, Opera One and Opera GX. The complete Node test suite reported 109 tests, 107 passed, 0 failed and 2 skipped because browser checks run separately. The 1.4.0 ZIP contains the bundled local service SVG artwork, passed ZIP integrity validation and was checksum-verified by the browser jobs. All six browser jobs downloaded and tested the same package.

Chrome, Edge, Brave, Opera One and Opera GX ran the synthetic Google-page hiding and live popup/options settings-sync checks. Vivaldi passed the popup/options-page compatibility smoke test with all 48 product/service and 89 feature controls. The matrix uses synthetic pages, not live Google accounts. Live Google-page checks and macOS/Windows testing remain separate manual checks.

The latest rebuilt package is artifact ID `16607848988`, and its regenerated Chrome Web Store listing-assets artifact is ID `16608057219`. Both were produced by PR validation run #669 and are retained for 90 days. The package artifact includes the ZIP and its SHA-256 sidecar. The downloaded inner 1.4.0 ZIP was independently checked against the sidecar; its SHA-256 is `8a7eb7daabd2d9ead3c3adccfeafb38adf002843cdc57999e8228304ec66d8a4`. The package includes the original deep-teal and warm-neutral palette.

### Runner recovery checks (no paid or self-hosted runner)

The repository is already public, and the workflow uses the standard `ubuntu-latest` GitHub-hosted runner. The no-cost configuration is in place. Do not switch to larger runners, enable paid overages or add a self-hosted runner. See [GitHub's billing and usage guidance](https://docs.github.com/en/actions/concepts/billing-and-usage) and [GitHub's standard hosted runner guidance](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#choosing-github-hosted-runners).

If a new ready-for-review run still does not appear after a fresh pull-request synchronization or manual dispatch, check that Actions is enabled under **Settings → Actions → General**, check [GitHub Status](https://www.githubstatus.com/), and contact [GitHub Support](https://support.github.com/contact) with the workflow URL and current commit SHA. Do not repeatedly dispatch a workflow that is already queued or running.

## Store images and listing

- [x] The packaged extension contains the required 128×128 PNG icon.
- [x] Editable source exists for the 440×280 small promotional image.
- [x] The workflow contains a step to render the promotional image as PNG.
- [x] The Chrome job captures two 360×600 popup previews (service list and expanded individual feature groups) and two 1280×800 screenshots of the full settings UI.
- [x] The Chrome job captures an actual 360×600 toolbar-popup preview for review. It was generated and visually inspected in PR #10 run #598. This additional preview is not a Chrome Web Store listing screenshot.
- [x] Download the successful Chrome job's `chrome-web-store-listing-assets` artifact (run #669, artifact ID `16608057219`).
- [x] Visually inspect the PR #20 promotional artwork and settings screenshots at the time; that historical package used neutral badges and is superseded by the all-service image update in PR #27. The new PR #27 listing screenshots must be reviewed separately before store submission.
- [x] Check the prepared listing draft against the verified 1.4.0 package; it accurately describes the 48 products/services, 89 individual feature switches, local processing and browser-test limits. Reconfirm the final dashboard preview against the uploaded ZIP before submission.

## Privacy and customer support links

- [x] The Chrome Web Store listing prominently describes the page hostname/path and candidate interface text used by the single-purpose hiding feature.
- [x] The in-product notices in the popup and full settings page describe the same local page-address and website-content processing, including candidate text in collapsed or currently hidden labelled elements.
- [x] The privacy policy describes the data used, the single purpose, local processing, browser-managed settings storage and non-sharing.
- [x] The privacy policy explicitly states adherence to the Chrome Web Store User Data Policy, including its Limited Use requirements.
- [x] Review the final package, in-product notices, privacy policy and listing draft against Google's 1 July 2026 policy update: the accessed page address and candidate interface text are disclosed and limited to the single purpose of hiding selected controls and panels. The developer dashboard declarations still require owner completion.
- [x] Review the content script and matcher: page hostname/path and candidate interface text are used to identify matching controls/panels for hiding; no unrelated collection or use was found.
- [ ] Confirm that any future change to data handling is prominently disclosed to users before the new practice begins.
- [x] Review the content script and privacy/listing disclosures: the extension changes the visibility of selected controls and panels only. It does not disable underlying AI, change account settings, or bypass AI safety guardrails or service restrictions.
**Policy references checked 12 December 2026:** Google's [1 July 2026 policy update](https://developer.chrome.com/blog/cws-policy-updates-2026?hl=en) states that all data practices must be prominently disclosed, data use must be strictly necessary for the disclosed single purpose, and later data-practice changes must be disclosed. Enforcement began 1 August 2026. Recheck the current [Developer Program Policies](https://developer.chrome.com/docs/webstore/program-policies/policies) and [Troubleshooting guidance](https://developer.chrome.com/docs/webstore/troubleshooting) at submission.
- [x] Host `PRIVACY.md` at the public HTTPS GitHub URL: https://github.com/conz20/Hide-Gemini-in-Google-Workspace/blob/main/PRIVACY.md. Signed-out browser verification remains an owner check.
- [x] Host `SUPPORT.md` and the GitHub Issues page in the confirmed-public repository; the support guide includes customer help and safe bug-reporting instructions.
- [x] Add a structured GitHub Bug report form that asks for useful reproduction details and requires confirmation that private information has been removed.
- [x] The popup and options page link to the public `main/PRIVACY.md` URL.
- [ ] The account owner must enter that exact URL in the Chrome Web Store developer dashboard.
- [ ] Open the privacy and support URLs in a signed-out browser to confirm that customers and reviewers can access them.

**Important:** GitHub confirms the repository is public, so the `PRIVACY.md`, `SUPPORT.md` and Issues pages are intended to be publicly accessible. This environment could not perform an unauthenticated browser check. The owner should verify the exact links before submission.

## Chrome Web Store account and submission

- [ ] Confirm the developer account has Google's required 2-Step Verification enabled.
- [ ] Confirm current developer contact information and support details.
- [ ] Complete the Privacy practices declarations to match the final ZIP, including Web browsing activity and Website content processing, plus stored settings/preferences where the dashboard asks for them.
- [ ] Confirm single-purpose wording, website access and permission declarations match the manifest and privacy policy.
- [ ] Confirm countries/regions and distribution choices.
- [ ] Upload the exact verified ZIP and the accepted listing images.
- [ ] Review Google's final preview and submit the listing for review.
- [ ] Address any review feedback and wait for approval.
- [ ] Only after publication, record the public listing URL, published version and release date.

## Scope guard

The 1.4.0 release targets only Google Chrome, Microsoft Edge, Brave, Vivaldi, Opera One and Opera GX on desktop. Firefox, Safari, Arc and other browser families are separate future projects, not part of this release.

## Google product artwork review

- [x] Research the Google Workspace icon redesign announced on 26 May 2026 and Google's published rules for product-icon use in compatibility contexts.
- [x] Remove the 26 community-sourced Simple Icons SVGs from the source tree and release package; they were not official Google artwork or approved for this extension.
- [x] Replace initials placeholders with local product/site/app images across all 48 service rows and the shared Workspace row while preserving their names, order, controls and saved settings.
- [x] Update source, package and browser tests to verify all 49 image mappings, image packaging, square PNG validation, no remote runtime image loading and browser image loading.
- [ ] The project owner has stated that written permission for the intended Google mark use exists, but the approval document is not stored in this repository. The owner must retain it and confirm that it covers this public browser extension, the current product images and public distribution. An upstream software licence or a website favicon is not a substitute for trademark permission.

See [GOOGLE_BRAND_ASSET_REVIEW.md](GOOGLE_BRAND_ASSET_REVIEW.md) for the official source links and historical asset-review details.


## Google trademark, extension title and product identity

- [ ] Resolve the current extension title, **Hide Gemini in Google Workspace**, against Google's Chrome Web Store Branding Guidelines. Obtain written permission for the exact title, or have the owner choose a neutral name that does not incorporate Google trademarks. Do not silently rename the product.
- [ ] If the name changes, update `manifest.json`, `STORE_LISTING.md`, README references, screenshots/promotional artwork and all title assertions together; rebuild and retest the package.
- [ ] Review all Google trademark references in the store listing. Use accurate compatibility wording, apply ™ as required, and include Google's required trademark attribution. Verify each product mark's proper trademark name and attribution.
- [x] Replace the familiar Google-like blue accents and blue-tinted panels with an original deep-teal and warm-neutral palette; keep Arial/system sans-serif rather than using a Google brand font. Google's guidance says not to use Google's brand colours or brand fonts.
- [x] Review the current service-row treatment: product images and official-site/app identifiers appear only beside the matching service names; the extension retains its own teal/warm-neutral palette and independent layout. The final package screenshot review is recorded with PR #27's validation artifacts.
- [ ] Re-run the full test suite, package checksum validation and six-browser matrix after any approved title, attribution or visual identity change.

See [GOOGLE_BRAND_ASSET_REVIEW.md](GOOGLE_BRAND_ASSET_REVIEW.md) for source guidance and history. The current extension title still requires the trademark decision or written permission noted above. The teal and warm-neutral palette remain the extension's own visual identity; service images are used only for identification and must remain within the scope of the owner's written permission.
