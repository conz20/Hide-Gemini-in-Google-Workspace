# Chrome Web Store listing draft

Status: prepared copy and icon assets only. This listing has **not** been submitted.

## Listing information

**Name:** Hide Gemini in Google Workspace

**Short description:** Hide visible Google AI controls and labelled AI panels across supported Google services.

**Category:** Productivity

**Detailed description:**

Hide Gemini in Google Workspace gives you control over visible AI buttons, side panels, prompts and labelled AI sections across supported Google services.

Use the toolbar popup for quick changes or open the full settings page for the complete list of controls. Choose to hide all supported AI features, switch off AI hiding for a whole Google service, or control individual features separately.

**On means hide. Off means show.** Your choices apply to supported pages that are already open, including page elements added after the page loads.

The extension checks visible interface labels, titles, tooltips and controls in the browser. It does not disable Google's underlying AI services, change Google account settings or remove AI processing that happens invisibly in the background.

The extension does not send page text, emails, documents, messages, photos or files to an extension server. Preferences are stored by the browser using sync storage when available, with local extension storage as a fallback.

Hide Gemini in Google Workspace is an independent project and is not affiliated with Google.

## Single purpose

Hide visible, recognisable AI controls and labelled AI panels on the supported Google websites, so users can choose which AI entry points remain visible.

## Permission explanation

- **storage:** save the user's service and feature switch preferences.
- **Website access:** run the content script only on the Google websites and the limited Google Search routes listed in `manifest.json`, so it can identify and hide visible AI controls and panels there.

The extension has no background service worker, does not load remote code and does not send website text to a project server.

## Privacy policy

`https://github.com/conz20/Hide-Gemini-in-Google-Workspace/blob/main/PRIVACY.md`

## Supported browser distribution

The Google Chrome Web Store is the only planned listing. Intended Chromium desktop browsers are Chrome, Microsoft Edge, Brave, Vivaldi and Opera. Opera's official instructions require its **Install Chrome extensions** add-on before installing Chrome Web Store items. Opera GX is included as an intended Chromium target but must be manually tested separately. Do not claim a browser is supported until testing is recorded.

- Microsoft Edge: https://support.microsoft.com/en-us/edge/add-turn-off-or-remove-extensions-in-microsoft-edge
- Brave: https://support.brave.app/hc/en-us/articles/360017909112-How-can-I-add-extensions-to-Brave
- Vivaldi: https://help.vivaldi.com/desktop/appearance-customization/extensions/
- Opera: https://help.opera.com/en/latest/customization/

## Required store images still to capture

The extension icon set is included in the repository. Store screenshots must be captured from a real, tested browser session before submission:

1. Toolbar popup showing the master, service and feature controls.
2. Full options page showing the grouped service and individual feature settings.
3. A supported Google page showing a clearly labelled AI control hidden while ordinary page actions remain available.

Do not use synthetic Google pages or fabricated testimonials as Chrome Web Store screenshots.
