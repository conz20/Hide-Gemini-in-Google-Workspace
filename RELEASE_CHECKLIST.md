# 1.4.0 release readiness checklist

**Release state: NOT READY FOR SUBMISSION**

The 1.4.0 implementation is being prepared in [draft pull request #5](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/pull/5). The release remains a draft until the checks below are completed. Do not publish or describe it as released before the Chrome Web Store approves and publishes it.

## Settings interface acceptance

- [x] Both the toolbar popup and full settings page use the same renderer and saved preferences.
- [x] Each of the 48 Google service rows displays a locally rendered icon on the left, the service name beside it, and its switch on the right.
- [x] Each individual AI feature group has an icon-led heading and a dropdown chevron.
- [x] Group headings are real keyboard-accessible buttons with `aria-expanded` and `aria-controls`.
- [x] Expanding and collapsing a group only hides or shows that group's own feature switches. It does not change saved feature preferences.
- [x] The expanded feature layout remains responsive in the full settings page, and its collapsed state overrides the full-page grid display rule.
- [x] Existing totals remain 48 service switches and 88 individual feature switches.
- [x] Unit/source-contract tests cover the icon renderer, dropdown structure, accessible attributes, grouped switch placement and full-page collapsed styling.
- [x] Browser smoke tests cover the service icons and expand/collapse interaction in the supported-browser test flows.
- [ ] Run the complete test suite and six-browser matrix successfully against the final PR head.

## Code and package gates

- [ ] Merge PR #5 only after its final review and required status checks pass.
- [ ] Run `npm test` successfully.
- [ ] Run `npm run package` successfully and verify the ZIP contents.
- [ ] Confirm the exact ZIP tested by the browser matrix is the ZIP intended for store submission.
- [ ] Save the package SHA-256 and retain the final package as a release artifact.
- [ ] Confirm the manifest and package both report version `1.4.0`; do not create a release tag before the package is verified.

## Browser validation

The automated matrix uses GitHub-hosted Ubuntu runners. It tests the packaged extension with local synthetic Google-page fixtures. Chrome automation uses Google's Chrome for Testing stable-engine build rather than the retail Chrome Web Store install flow.

- [ ] GitHub Actions validation job passes on the final PR head.
- [ ] Google Chrome matrix job passes.
- [ ] Microsoft Edge matrix job passes.
- [ ] Brave matrix job passes.
- [ ] Vivaldi matrix job passes.
- [ ] Opera One matrix job passes.
- [ ] Opera GX matrix job passes.
- [ ] Review the browser versions recorded by the jobs.
- [ ] Perform real Google-page checks in all six target browsers, recording browser version, operating system and installation method.
- [ ] After Chrome Web Store publication, separately test installation and updates from the live listing in retail Chrome, Edge, Brave, Vivaldi, Opera One and Opera GX.

**Current CI blocker (12 December 2026):** The latest completed run available is [run #418](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/actions/runs/48900329332), triggered against PR head `b0e3ee8df027e120760b295638ff9f2229f8da27`. Subsequent commits only corrected this checklist and documented recovery steps; they do not change extension source, tests or package contents. No successful validation has been recorded for the final PR head, so a fresh run is still required after runner availability is restored. All seven jobs failed before executing any steps. GitHub's job records show `runner_id: 0`, an empty runner name and `steps: []` for every job. GitHub did not assign a runner, so none of the extension tests or package steps ran. This is not a test failure and it is not a passing test result. Earlier attempts show the same runner-allocation symptom. Do not keep rerunning while this persists. The owner must restore GitHub-hosted Actions runner availability for this private repository and then rerun the workflow. Do not replace this requirement with an unapproved self-hosted runner or report the tests as passed.

### Runner recovery checks (no paid or self-hosted runner)

Before another workflow run, check the account and repository settings rather than repeatedly retrying:

1. Open [run #418](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/actions/runs/48900329332) and inspect the failed-job summary for GitHub's exact rejection annotation. The job API confirms no runner and no steps, but does not expose the reason.
2. In the personal account's **Settings → Billing and licensing → Usage**, check included GitHub Actions minutes and whether the current budget or spending limit is blocking use. GitHub's current billing guide lists 2,000 standard-runner minutes per month for GitHub Free; for private repositories, usage beyond the included amount can be blocked when there is no valid payment method, and budgets can also limit spending. Do not raise a spending limit or enable paid overages just to make this release run.
3. In this repository, check **Settings → Actions → General** and confirm Actions is enabled and the policy permits the GitHub-authored actions used by the workflow.
4. Check [GitHub Status](https://www.githubstatus.com/) for an Actions incident. If billing, repository settings and service status do not explain the rejection, contact [GitHub Support](https://support.github.com/contact) and provide current run 48900329332, job IDs 150389424786, 150389425143, 150389425216, 150389425386, 150389425953, 150389425967 and 150389426080, and the runner_id: 0 / empty steps evidence.

Official guidance: [GitHub Actions billing and usage](https://docs.github.com/en/billing/concepts/product-billing/github-actions) and [managing repository Actions settings](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository).

## Store images and listing

- [x] The packaged extension contains the required 128×128 PNG icon.
- [x] Editable source exists for the 440×280 small promotional image.
- [x] The workflow contains a step to render the promotional image as PNG.
- [x] The Chrome job captures two genuine 1280×800 settings-page screenshots from the actual extension UI. The updated capture includes the service icons and expandable feature headings.
- [ ] Obtain a successful Chrome job and download its `chrome-web-store-listing-assets` artifact.
- [ ] Inspect the screenshots and rendered promotional PNG; upload the accepted assets to the Chrome Web Store dashboard.
- [ ] Check the final listing text against the submitted package and avoid implying that any untested browser is verified.

## Privacy and customer support links

- [x] The in-product notices disclose local page-address and website-content processing.
- [x] The privacy policy describes the data used, the single purpose, local processing, browser-managed settings storage and non-sharing.
- [x] The privacy policy explicitly states adherence to the Chrome Web Store User Data Policy, including its Limited Use requirements.
- [ ] Publish the privacy policy at a public, customer-accessible HTTPS URL.
- [ ] Publish or select a public customer-support URL.
- [ ] Replace the private-repository privacy URL in the developer dashboard and in both `popup.html` and `options.html` with the final public policy URL.
- [ ] Replace the private-repository support URL in the listing draft with the final public support URL.
- [ ] Open both public URLs in a signed-out browser to verify that customers and reviewers can access them.

**Important:** this source repository is private. The current links to `PRIVACY.md` and the repository Issues page are not public customer links. Do not make this source repository public just to expose those pages. A separate public policy/support location must be chosen and approved by the owner.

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
