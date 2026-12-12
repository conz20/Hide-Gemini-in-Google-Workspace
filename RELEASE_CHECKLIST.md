# 1.4.0 release readiness checklist

**Release state: NOT READY FOR SUBMISSION**

The 1.4.0 implementation is being prepared in [draft pull request #5](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/pull/5). The release remains a draft until the checks below are completed. Do not publish or describe it as released before the Chrome Web Store approves and publishes it.

## Documentation and project policies

- [x] README has a right-aligned **More** dropdown at the end of the page, with links in this order: Contributing, Security, Licensing, Code of Conduct.
- [x] The Code of Conduct is present on `main` and the 1.4.0 development branch.
- [x] The licensing status is documented on both branches. No software licence has been selected, so the project is not described as open source and no licence terms have been invented.
- [x] The contributor guide links to the Code of Conduct and licensing status.
- [x] Checked relative links across the 12 Markdown files in the development branch; all 10 distinct local link targets resolve to repository files.
- [ ] Run the new `tests/documentation.test.js` as part of the complete `npm test` suite on the final PR head; its workflow syntax check is configured.

## Settings interface acceptance

- [x] Both the toolbar popup and full settings page use the same renderer and saved preferences.
- [x] Both open settings views listen for browser storage changes and update existing switches in place; the save callback does not rebuild the interface and discard focus.
- [ ] The six-browser E2E matrix must confirm live two-way popup/options synchronization and keyboard-focus retention.
- [x] Each of the 48 Google service rows displays a locally rendered icon on the left, the service name beside it, and its switch on the right.
- [x] Each individual AI feature group has an icon-led heading and a dropdown chevron.
- [x] Group headings are real keyboard-accessible buttons with `aria-expanded` and `aria-controls`.
- [x] Expanding and collapsing a group only hides or shows that group's own feature switches. It does not change saved feature preferences.
- [x] The expanded feature layout remains responsive in the full settings page, and its collapsed state overrides the full-page grid display rule.
- [x] Existing totals remain 48 service switches and 88 individual feature switches across 26 expandable feature groups.
- [x] Unit/source-contract tests cover the icon renderer, dropdown structure, accessible attributes, grouped switch placement and full-page collapsed styling.
- [x] A source-contract test requires exactly 26 expandable feature groups, matching the 88 feature switches.
- [x] Browser smoke tests cover the service icons and expand/collapse interaction in the supported-browser test flows.
- [ ] Run the complete test suite and six-browser matrix successfully against the final PR head.

## Code and package gates

- [ ] Merge PR #5 only after its final review and required status checks pass.
- [ ] Run `npm test` successfully.
- [ ] Run `npm run package` on the final PR head successfully and verify the real release ZIP contents and SHA-256 checksum.
- [x] The workflow creates one release ZIP and SHA-256 sidecar, then shares the same verified artifact with all six browser jobs.
- [x] The package script normalises staged file timestamps, sorts archive paths and strips extra ZIP metadata before writing the archive.
- [x] A regression test guards the deterministic ZIP command and the single-artifact/checksum workflow.
- [x] Every GitHub-maintained `actions/*` dependency is pinned to a verified full commit SHA; the package workflow regression test rejects floating version tags.
- [x] Dynamic `aria-labelledby` / `aria-describedby` changes resolve only matching ID references through one deduplicated selector; the focused source-contract and simulation tests pass (2/2).
- [x] Saved-settings merging now safely handles missing or malformed top-level settings and null/array feature or service maps; regression tests cover defaults, partial preferences and preservation of valid values.
- [x] The focused storage module test run passed 8/8 cases in an isolated Node harness using the current branch's storage implementation and corresponding test cases; this is not the complete repository test suite.
- [x] The matcher leaves ordinary unlabelled `aside` content visible while retaining recognised AI sidebars; the complete 54-case matcher test file passed in an isolated harness.
- [x] Parsed all 16 JavaScript source, test and build files from the current branch; no syntax errors were found.
- [x] Parsed the manifest and package metadata: both report version `1.4.0`, the manifest declares only `storage`, contains no broad host permission or all-sites match, and its 1,536 HTTPS match patterns are unique.
- [ ] Run the expanded storage regression tests and complete suite on the final PR head.
- [ ] Confirm the exact ZIP tested by the browser matrix is the ZIP intended for store submission.
- [ ] Verify the generated `SHA256SUMS.txt` against the package and retain the final 90-day workflow artifact.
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

**Runner allocation blocker (updated 12 December 2026):** The last run that attempted to allocate GitHub-hosted runners is [run #424](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/actions/runs/48900698868). It was triggered for an earlier PR head, `9c64935c2c76a6b2945b9bc2898c88798d87b901`, not the current head. All seven jobs stopped before any step executed. GitHub's job records show `runner_id: 0`, an empty runner name and `steps: []` for every job. The job IDs are 150390678444, 150390678843, 150390678859, 150390678990, 150390679022, 150390679058 and 150390679100. No syntax check, unit test, package build or browser test ran in that attempt. The job records do not expose the exact reason GitHub did not assign a runner.

The account Usage page supplied on 12 December 2026 shows Actions compute at **$12.00 used / $12.00 included**, with included-usage limits resetting in 20 days. That confirms the included allowance shown in the account page has been consumed; however, the job records do not prove that quota exhaustion is the precise runner-allocation rejection reason. Do not raise a spending limit, enable paid overages, add a paid/self-hosted runner or repeatedly rerun the workflow while the included allowance is exhausted. Recheck the account after the displayed reset and use GitHub Support if runner allocation still fails.

The latest checked draft run is [run #523](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/actions/runs/48918370158). Both jobs were deliberately skipped before runner allocation because PR #5 remains a draft. A commit-specific lookup for the current PR head returned no associated workflow run. A skipped run is neither a test failure nor a passing result. Run #424 remains the last attempt to allocate runners; its job records do not reveal the exact reason no runner was assigned. See the [live Actions workflow history](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/actions/workflows/validate.yml) for the current run and head SHA.

The workflow is now configured to skip both CI jobs while this pull request remains a draft. It will run source validation and the six-browser matrix when the PR is marked ready for review, or when deliberately started with workflow dispatch. A push to `main` runs source validation and packaging, not a duplicate six-browser matrix. This reduces unnecessary Actions usage during draft editing while preserving the required final release checks.

**Focused branch-source checks (12 December 2026):** An isolated JavaScript harness executed the current branch files and source-contract suites: 83 checks passed, 0 failed, and 1 check was skipped. Breakdown of passed checks: matcher 53, manifest 16 (including the strict single-purpose privacy regression check), settings UI 6 (including cross-view storage sync and the exact 26-group count), storage 4, package 3 and store artwork 1. The skipped package integration check requires a real Node child process and an on-disk SHA-256 sidecar; the isolated harness does not provide those Node filesystem/process APIs. Ten additional direct matcher-behaviour probes and seven separate two-view storage simulation checks passed. The two-view simulation verified the 48/88 control counts, changes in both directions, keyboard-focus retention and master-switch partial state. These simulations do not replace real-browser E2E testing. This is not a full `npm test` run. Earlier focused source checks syntax-parsed all 14 JavaScript source, test and build files. A separate fixture-based package test using placeholder files produced identical ZIP hashes across two builds, and its ZIP integrity and sidecar verified; that placeholder package did not contain the real extension assets. None of these focused checks replaces the full `npm test` run, a package build from the complete repository, or the six-browser matrix. Those release gates remain unchecked.

### Runner recovery checks (no paid or self-hosted runner)

GitHub's current billing documentation says standard GitHub-hosted runners are free and unlimited for public repositories, while private-repository jobs draw from the account's included compute usage. See [GitHub's billing and usage guidance](https://docs.github.com/en/actions/concepts/billing-and-usage) and [workflow runner selection rules](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#choosing-github-hosted-runners).

A no-cost alternative to waiting for the private-repository allowance to reset is to make this repository public and keep using the existing standard `ubuntu-latest` runners. Public visibility exposes the full repository history, source, branches, pull requests, issues and attachments to everyone, so check that no private information is present before changing visibility. Do not use larger runners; GitHub says those remain chargeable even for public repositories. The current repository is still private, and no visibility change has been made.

Before another workflow run, check the account and repository settings rather than repeatedly retrying:

1. Open [run #424](https://github.com/conz20/Hide-Gemini-in-Google-Workspace/actions/runs/48900698868) and inspect the failed-job summary for GitHub's exact rejection annotation. The job API confirms no runner and no steps, but does not expose the reason.
2. In the personal account's **Settings → Billing and licensing → Usage**, recheck included GitHub Actions minutes and whether the current budget or spending limit is blocking use. Do not raise a spending limit or enable paid overages just to make this release run.
3. In this repository, check **Settings → Actions → General** and confirm Actions is enabled and the policy permits the GitHub-authored actions used by the workflow.
4. Check [GitHub Status](https://www.githubstatus.com/) for an Actions incident. If billing, repository settings and service status do not explain the rejection, contact [GitHub Support](https://support.github.com/contact) and provide current run 48900698868, job IDs 150390678444, 150390678843, 150390678859, 150390678990, 150390679022, 150390679058 and 150390679100, and the `runner_id: 0` / empty steps evidence.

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

- [x] The Chrome Web Store listing prominently describes the page hostname/path and candidate interface text used by the single-purpose hiding feature.
- [x] The in-product notices in the popup and full settings page describe the same local page-address and website-content processing, including candidate text in collapsed or currently hidden labelled elements.
- [x] The privacy policy describes the data used, the single purpose, local processing, browser-managed settings storage and non-sharing.
- [x] The privacy policy explicitly states adherence to the Chrome Web Store User Data Policy, including its Limited Use requirements.
- [ ] Recheck the final package against Google's 1 July 2026 policy update: every data practice must be prominently disclosed, and each data use must be strictly necessary for the disclosed single purpose.
- [ ] Confirm the extension uses page host/path and candidate interface text only to hide the named AI controls/panels; do not add collection or use for unrelated purposes.
- [ ] Confirm that any future change to data handling is prominently disclosed to users before the new practice begins.
- [ ] Confirm the extension does not bypass AI-service safety guardrails, usage restrictions or other protective measures; it must only hide the selected visible controls and panels.
**Policy references checked 12 December 2026:** Google's [1 July 2026 policy update](https://developer.chrome.com/blog/cws-policy-updates-2026?hl=en) states that all data practices must be prominently disclosed, data use must be strictly necessary for the disclosed single purpose, and later data-practice changes must be disclosed. Enforcement began 1 August 2026. Recheck the current [Developer Program Policies](https://developer.chrome.com/docs/webstore/program-policies/policies) and [Troubleshooting guidance](https://developer.chrome.com/docs/webstore/troubleshooting) at submission.
- [ ] Publish the privacy policy at a public, customer-accessible HTTPS URL.
- [x] Prepare `SUPPORT.md` with customer help, safe bug-reporting instructions and a direct GitHub Issues link; its public accessibility still requires verification.
- [x] Add a structured GitHub Bug report form that asks for useful reproduction details and requires confirmation that private information has been removed.
- [ ] Replace the private-repository privacy URL in the developer dashboard and in both `popup.html` and `options.html` with the final public policy URL.
- [ ] Verify that the `SUPPORT.md` URL in the listing is publicly accessible in a signed-out browser, or replace it with another public support URL.
- [ ] Open both public URLs in a signed-out browser to verify that customers and reviewers can access them.

**Important:** GitHub file and Issues URLs in this repository are public only when the repository is public. The owner has approved either repository visibility. Use this repository's `PRIVACY.md`, `SUPPORT.md` and Issues page if it is made public; otherwise provide separate public HTTPS pages. Do not submit until the exact URLs open in a signed-out browser.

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
