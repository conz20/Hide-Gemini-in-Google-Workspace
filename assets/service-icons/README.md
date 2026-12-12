# Bundled Google product artwork

The popup uses local SVG artwork so icons are available offline and the extension makes no image requests.

## Sources

- **theSVG** — icon assets copied from [glincker/thesvg](https://github.com/glincker/thesvg), source revision `51565f7a05e6cd7f53af6a75781110b4a3848ab5`. The relevant icon library files are covered by the repository's MIT licence. The full upstream licence is in `THIRD_PARTY_NOTICES/THESVG-MIT-LICENSE.txt`.
- **gilbarbara/logos** — The Google Developers logo is copied from [gilbarbara/logos](https://github.com/gilbarbara/logos), released under CC0-1.0. The Google G symbol is from the theSVG icon library. The upstream licence is in `THIRD_PARTY_NOTICES/GILBARBARA-LOGOS-CC0.txt`.

## Mapping

| Extension service | Local icon file | Source asset |
|---|---|---|
| Shared Workspace controls | `google-workspace.svg` | `google-workspace-2026` |
| Google Search | `google.svg` | `google` |
| Gmail | `gmail-2026.svg` | `gmail-2026` |
| Google Drive | `drive-2026.svg` | `google-drive-2026` |
| Google Docs | `docs-2026.svg` | `google-docs-2026` |
| Google Sheets | `sheets-2026.svg` | `google-sheets-2026` |
| Google Slides | `slides-2026.svg` | `google-slides-2026` |
| Google Calendar | `calendar-2026.svg` | `google-calendar-2026` |
| Google Meet | `meet-2026.svg` | `google-meet-2026` |
| Google Chat | `chat-2026.svg` | `google-chat-2026` |
| Google Keep | `keep-2026.svg` | `google-keep-2026` |
| Google Sites | `sites-2026.svg` | `google-sites-2026` |
| Google Forms | `forms-2026.svg` | `google-forms-2026` |
| YouTube | `youtube.svg` | `youtube` |
| YouTube Studio | `youtube-studio.svg` | `youtube-studio` |
| Google Maps | `maps.svg` | `google-maps` |
| Google Photos | `photos.svg` | `google-photos` |
| Google Ads | `ads.svg` | `google-ads` |
| Google Cloud Console | `cloud.svg` | `google-cloud` |
| Google Developers | `google-developers.svg` | `google-developers` |
| Google Analytics | `analytics.svg` | `google-analytics` |
| Google Vids | `vids-2026.svg` | `google-vids-2026` |
| Gemini | `gemini.svg` | `gemini-google` |
| Gemini Notebook | `notebooklm.svg` | `notebooklm` |
| Google AI Studio | `ai-studio.svg` | `ai-studio-google` |
| Jules | `jules.svg` | `google-jules` |
| Firebase Studio | `firebase-studio.svg` | `firebase-studio` |
| Google Voice | `voice-2026.svg` | `google-voice-2026` |
| Workspace Studio | `google-workspace.svg` | parent Workspace identity |
| Google Colab | `colab.svg` | `colab-google` |

## Services without a verified individual mark

The remaining service rows retain their original neutral monogram fallback. This avoids displaying a different Google product's logo as though it belonged to a Labs experiment or other service. These rows are Google Shopping, Pomelli, Stitch, Opal, Google Labs, Google Flow, Google Flow Music, Project Genie, Stax, Learn Your Way, Vantage, Pillowfort, Tabletop, Disco, Playground, Play with Putty, Google Labs Science tools, Stitch Loop and the CC family agent.

No remote URLs are used by the popup for any icon. Adjacent service names remain the accessible labels; the images are decorative and hidden from assistive technology.

## Trademark and permission note

Google LLC owns or controls the relevant Google product marks, and YouTube marks are owned by Google LLC; the visual marks remain subject to their respective trademark rights. The project owner stated on 12 December 2026 that written permission for the extension's intended Google mark usage had been obtained. The approval document itself is not included in this repository, so the owner must retain it and ensure its scope covers public distribution of this extension.
