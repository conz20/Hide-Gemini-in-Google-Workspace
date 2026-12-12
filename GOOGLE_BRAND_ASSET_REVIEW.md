# Google product artwork review

## Current implementation

The current interface uses **49 original neutral text monogram badges**: one for each of the 48 service rows and one for the shared Workspace controls. The badges are generated locally from short, unique letter pairs. They are generic interface markers, not Google product logos and not copies of third-party product artwork.

The previous 26 Simple Icons SVGs have been removed from the source tree and release package by the neutral-monogram update. No third-party service-logo artwork is currently bundled, and the service rows make no remote image requests. Product names and all 48 service switches remain unchanged.

Google announced a refreshed Workspace product-icon identity on **26 May 2026**. The update covered Gmail, Calendar, Chat, Meet, Drive, Docs, Slides, Sheets, Vids, Keep, Forms, Voice, Sites and Tasks. The previous extension artwork predated that refresh and did not reproduce that official 2026 icon set.

## What Google's own guidance says

1. Google's [26 May 2026 Workspace announcement](https://workspaceupdates.googleblog.com/2026/05/introducing-a-fresh-visual-identity-for-Google-Workspace-app-icons.html) identifies the refreshed app-icon family.
2. The [Google Workspace branding-elements page](https://knowledge.workspace.google.com/admin/getting-started/brand-your-internal-communications-with-google-workspace) publishes approved Workspace logos for internal organisational communications. That page's internal-communications scope is not, by itself, permission to redistribute those files inside this independently published browser extension.
3. The [Google Brand Resource Center](https://about.google/brand-resource-center/products-and-services/) directs people to the relevant product guidance. Google's [brand-use guidance](https://partnermarketinghub.withgoogle.com/brands/google/branding-guidelines/how-to-show-googles-brand/) says product icons should be used only when necessary and in context, with the extension's own identity remaining clear.
4. For third-party product-icon use, Google's [Partner Marketing Hub guidance](https://partnermarketinghub.withgoogle.com/brands/google/branding-guidelines/how-to-show-googles-brand/) says to create an account, access the current assets and request permission through its approval form. Google's [product-compatibility guidance](https://partnermarketinghub.withgoogle.com/brands/google/use-cases/product-co-branding/) recommends plain-text references in most cases and says product icons should only be used when needed to identify compatible products.

This extension lists supported services by name. An earlier build displayed third-party product imagery beside its switches; the current interface instead uses original text-only monogram badges. Do not assume that a publicly visible logo, an internal-communications download, a favicon, a screenshot, or a community icon pack is a substitute for Google's approved product assets and permission process.

## Required asset process if official Google artwork is reconsidered

Before adding official Google product icons to a future version:

- The project owner must complete the relevant Partner Marketing Hub application/sign-in.
- Request approval for use of Google product icons in this extension's service-selection/compatibility interface.
- Download or obtain the official, current asset files approved for this exact use.
- Keep each icon mapped only to the product it actually represents. Do not use the general Google G as a stand-in for a specific product where no approved product icon exists.
- Do not redraw, recolour, crop, distort, or otherwise modify an approved Google mark unless the specific approval and guidelines allow it.
- For any product with no approved icon, retain a clear text label and omit the icon rather than inventing a lookalike.

The owner can start from the [Partner Marketing Hub](https://partnermarketinghub.withgoogle.com/) and its [asset-approval area](https://partnermarketinghub.withgoogle.com/submit-assets/).

## Removed previous artwork

Earlier 1.4.0 development packages included 26 community-sourced SVG files from [Simple Icons](https://github.com/simple-icons/simple-icons). Although that artwork was CC0, it was not Google-provided, was not the refreshed May 2026 icon set, and was not approval for this extension's use. PR #20 removes those files from the repository and the release-package builder.

The current code and release notes describe the text-only monogram fallback accurately. No Google product logos or third-party service-logo files are included in the current source or package.

## Sources

- [Google Workspace Updates — Introducing a fresh visual identity for Google Workspace app icons (26 May 2026)](https://workspaceupdates.googleblog.com/2026/05/introducing-a-fresh-visual-identity-for-Google-Workspace-app-icons.html)
- [Google Workspace Help — Brand your internal communications with Google Workspace](https://knowledge.workspace.google.com/admin/getting-started/brand-your-internal-communications-with-google-workspace)
- [Google Brand Resource Center — Products and services](https://about.google/brand-resource-center/products-and-services/)
- [Google Partner Marketing Hub — How to show Google's brand](https://partnermarketinghub.withgoogle.com/brands/google/branding-guidelines/how-to-show-googles-brand/)
- [Google Partner Marketing Hub — Product co-branding and compatibility](https://partnermarketinghub.withgoogle.com/brands/google/use-cases/product-co-branding/)


## Access and approval caveat

The Partner Marketing Hub is not a general public icon library. Google's Brand Resource Center describes it as a resource for existing OEM, retailer and developer partners. The project owner must not assume that an ordinary account can obtain access or that downloading a visible asset grants permission to use it.

Google's non-partner guidance allows accurate plain-text references in appropriate circumstances, but does not create a general permission to use Google logos or product icons. Google's Partner Marketing Hub FAQ says that other reproduction of Google brand features requires permission and that approvals are not transferable; each request is reviewed for its specific context, form factor and feature.

For this extension, any request must describe the actual intended use: a standalone, publicly distributed browser extension that displays product marks beside service-specific hide/show controls, with screenshots and a downloadable extension package. Approval for another context, such as internal communications, would not automatically cover this use.

Until the project owner receives written approval for this exact use and approved asset files, keep the current text-only monogram fallback. Do not copy icons from product pages, favicons, screenshots, search results or third-party image collections and treat them as authorised assets.

If Google does not grant access or permission, the compliant fallback is to use accurate product names as text with original, neutral interface symbols that do not imitate Google's marks, distinctive shapes, colour treatment or typography.

Additional official guidance:

- [Google Brand Resource Center — Guidance for partnerships and non-partners](https://about.google/brand-resource-center/guidance/partnerships/)
- [Google Partner Marketing Hub — FAQ](https://partnermarketinghub.withgoogle.com/support/faq/)
- [Google Brand Resource Center — Brand terms and conditions](https://about.google/intl/en/brand-resource-center/brand-terms/)


## Extension name and Chrome Web Store trademark requirements

A separate issue from product-icon approval must be resolved before submitting the listing.

The current extension display name in `manifest.json` is **Hide Gemini in Google Workspace**, and the prepared Chrome Web Store listing draft in `STORE_LISTING.md` uses the same name. Google's Chrome Web Store Branding Guidelines state that Google trademarks or confusingly similar marks must not be used as an extension or developer name without written permission from Google. The same guidance sets rules for compatibility wording and trademark attribution.

This repository does not currently contain written permission for the present extension title. Do not treat the current draft title as approved.

## Owner-approved parallel naming plan

The project will prepare both naming routes in parallel rather than discard either option during development:

1. **Original-name route:** retain **Hide Gemini in Google Workspace** as the current working title and prepare an owner-controlled request for Google's written permission to use that exact name on the extension and its Chrome Web Store listing.
2. **Neutral-name fallback:** separately research and prepare a shortlist of original names that do not use Google trademarks or confusingly similar marks. Check likely existing product/store-name conflicts and trademark concerns before presenting candidates for the owner's approval.

Neither route is complete yet: this repository contains no written permission for the current title, and no neutral replacement name has been selected or approved. Keep the current `manifest.json` name and draft listing unchanged while both routes are prepared. Do not describe the current title as approved, silently rename the extension, or submit the listing until one route is documented as resolved. At submission, the owner can use the original title only if the required written permission has been obtained; otherwise, use an owner-approved neutral name.

If the neutral fallback is approved, update `manifest.json`, package metadata where applicable, `STORE_LISTING.md`, README references, screenshots/promotional artwork and title assertions together, then rebuild and retest the package.

When the listing refers to supported Google products, follow Google's current Chrome Web Store wording requirements: describe the relationship accurately using terms such as **for**, **for use with**, or **compatible with**, apply the appropriate ™ symbol to the Google trademark, and include the required attribution line where the trademark is referenced. Google's example attribution is: “Google Maps is a trademark of Google LLC. Use of this trademark is subject to Google Permissions.” Confirm the correct trademark names and attribution wording for each mark before submission.

Sources:
- [Chrome Web Store — Branding Guidelines](https://developer.chrome.com/docs/webstore/branding)
- [Google Brand Resource Center — Guidance](https://about.google/brand-resource-center/guidance/)
- [Google Partner Marketing Hub — Product compatibility](https://partnermarketinghub.withgoogle.com/brands/google/use-cases/product-co-branding/)

## Product colour and visual identity review

The earlier interface stylesheet included the colours `#1a73e8` and `#174ea6`, and the visual treatment was reviewed against Google's guidance. Google's Brand Resource Center says third-party work should not use Google's brand colours or brand fonts, and should not imitate Google's distinctive visual identity, colour combinations, typography, graphic designs or product icons.

Google's current guidance says **never use Google's brand colours or brand fonts** in third-party work, and requires the work to look like its own brand. This is not recorded as a permission-by-exception item: the extension must use its own palette and typography rather than Google's brand colours or fonts. The current CSS uses Arial/system sans-serif, not a Google brand font. PR #18 replaces the Google-like blue accents (`#1a73e8`, `#174ea6`) and blue-tinted panels (`#f8fafd`, `#eef3fb`) with an original deep-teal accent (`#176b5b`, darker state `#14564b`) and warm-neutral surfaces (`#f7f6f2`, `#ece9e2`). Recheck screenshots and computed styles after the change. This resolves the prior use of third-party service marks by removing them; the extension-name trademark issue remains a separate store-release item.

The goal is to keep the extension's own identity prominent, make its independent status clear, and avoid implying that Google created, sponsors or endorses it.


## Historical interim artwork inventory (run #662; removed later)

The exact 1.4.0 ZIP produced by post-merge workflow run #662 was downloaded and checked against its SHA-256 sidecar. That historical package contained **26 local SVG files** under `assets/service-icons/`; these files were subsequently removed by PR #20:

`firebase.svg`, `gmail.svg`, `google.svg`, `googleads.svg`, `googleanalytics.svg`, `googlecalendar.svg`, `googlechat.svg`, `googlecloud.svg`, `googlecolab.svg`, `googledocs.svg`, `googledrive.svg`, `googleearth.svg`, `googleforms.svg`, `googlegemini.svg`, `googlejules.svg`, `googlekeep.svg`, `googlelens.svg`, `googlemaps.svg`, `googlemeet.svg`, `googlephotos.svg`, `googlesearchconsole.svg`, `googlesheets.svg`, `googleslides.svg`, `notebooklm.svg`, `youtube.svg`, and `youtubestudio.svg`.

There are 48 product/service controls, so some rows used a shared/general symbol or reused an available mapped asset. The 26 files were community-sourced interim artwork, not approved Google 2026 product icons; none remain in the current source tree or package.

The checked inner ZIP SHA-256 from run #662 is `425664b1fde8eda128714847929841974eba3a868d0f0a1926330a8df876a4f5`. The workflow package artifact is [#16607512866](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/actions/runs/48952642925/artifacts/16607512866).


## Historical package before the neutral-monogram update (PR #18, run #669)

The final 1.4.0 package produced by PR #18 validation run #669 was downloaded and inspected after the original palette correction. Its inner ZIP hash matched the workflow's `SHA256SUMS.txt` sidecar. That package predates PR #20:

- SHA-256: `8a7eb7daabd2d9ead3c3adccfeafb38adf002843cdc57999e8228304ec66d8a4`
- Package artifact: [#16607848988](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/actions/runs/48954256982/artifacts/16607848988)
- Listing assets: [#16608057219](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/actions/runs/48954256982/artifacts/16608057219)

That historical ZIP contained 26 bundled SVG files under `assets/service-icons/`; the neutral-monogram update removes them from the current package. The package manifest was version `1.4.0` and requested only the `storage` API permission. Its CSS used the original deep-teal/warm-neutral accent palette; the previous Google-like blue and blue-tinted panel values were absent.

## Current neutral-monogram candidate package (PR #20, run #676)

The final PR #20 source commit was validated by [run #676](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/actions/runs/48957607962), with all seven jobs passing and 111 Node test entries (109 passed, 0 failed, 2 skipped). The 1.4.0 ZIP is [artifact #16609507893](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/actions/runs/48957607962/artifacts/16609507893); its SHA-256 sidecar matches `175e77c78d009d334c14cfa31e16fdcd676b4e0ed2bd382a8f4496cb847ce5b5`. The package contains **zero SVG files** and retains only the `storage` API permission. The corresponding Chrome Web Store screenshots and updated monogram promotional image are in [listing-assets artifact #16609553154](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/actions/runs/48957607962/artifacts/16609553154). PR #20 was merged into `main` on 12 December 2026 (merge commit `2f3ef74655cecdef88b7add0200c7c090518e9c3`). The package hash and artifact details above refer to the exact pre-merge candidate commit, which is the code merged into `main`.

Run #669 passed all seven jobs, including Chrome, Edge, Brave, Vivaldi, Opera One and Opera GX. The final Node suite reported 110 entries: 108 passed, 0 failed and 2 skipped. The screenshots were regenerated from the real extension interface and visually reviewed.
