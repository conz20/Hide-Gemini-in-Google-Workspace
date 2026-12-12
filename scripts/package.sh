#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VERSION="$(node -p "require(\"$ROOT_DIR/manifest.json\").version")"
OUTPUT_DIR="$ROOT_DIR/dist"
STAGE_DIR="$OUTPUT_DIR/extension"
ARCHIVE="$OUTPUT_DIR/hide-gemini-in-google-workspace-$VERSION.zip"
ARCHIVE_CONTENTS_FILE="$OUTPUT_DIR/archive-contents.txt"

command -v zip >/dev/null 2>&1 || { echo "The zip command is required." >&2; exit 1; }
command -v unzip >/dev/null 2>&1 || { echo "The unzip command is required." >&2; exit 1; }
rm -rf "$OUTPUT_DIR"
mkdir -p "$STAGE_DIR/src" "$STAGE_DIR/icons" "$STAGE_DIR/assets/service-icons"

cp "$ROOT_DIR/manifest.json" "$ROOT_DIR/popup.html" "$ROOT_DIR/popup.css" "$ROOT_DIR/popup.js" "$ROOT_DIR/options.html" "$ROOT_DIR/options.css" "$STAGE_DIR/"
cp "$ROOT_DIR/src/storage.js" "$ROOT_DIR/src/gemini-matcher.js" "$ROOT_DIR/src/content.js" "$ROOT_DIR/src/hide-gemini.css" "$STAGE_DIR/src/"
cp "$ROOT_DIR"/assets/service-icons/*.svg "$STAGE_DIR/assets/service-icons/"
for icon in google gmail googledrive googledocs googlesheets googleslides googlemeet googlechat googlekeep googleforms youtube youtubestudio googlemaps googlephotos googlecalendar googleads googlecloud googleanalytics googlegemini googlecolab; do
  test -s "$STAGE_DIR/assets/service-icons/$icon.svg" || { echo "Required product icon is missing: assets/service-icons/$icon.svg" >&2; exit 1; }
done

for icon in icon-16.png icon-32.png icon-48.png icon-128.png; do
  source_icon="$ROOT_DIR/icons/$icon"
  test -s "$source_icon" || { echo "Required extension icon is missing or empty: icons/$icon" >&2; exit 1; }
  cp "$source_icon" "$STAGE_DIR/icons/$icon"
done

# Normalise timestamps and archive entry order so repeat builds from the same
# inputs produce a stable ZIP layout. Keep the ZIP timestamp timezone fixed.
export TZ=UTC
find "$STAGE_DIR" -type f -exec touch -t 200001010000 {} +
(
  cd "$STAGE_DIR"
  find . -type f -print |
    sed 's#^\./##' |
    LC_ALL=C sort |
    zip -X -q "$ARCHIVE" -@
)
unzip -tq "$ARCHIVE"
unzip -Z1 "$ARCHIVE" > "$ARCHIVE_CONTENTS_FILE"

for required in manifest.json popup.html popup.js options.html options.css src/storage.js src/gemini-matcher.js src/content.js src/hide-gemini.css icons/icon-16.png icons/icon-32.png icons/icon-48.png icons/icon-128.png assets/service-icons/google.svg assets/service-icons/gmail.svg assets/service-icons/googledrive.svg assets/service-icons/googledocs.svg assets/service-icons/googlesheets.svg assets/service-icons/googleslides.svg assets/service-icons/googlemeet.svg assets/service-icons/googlechat.svg assets/service-icons/googlekeep.svg assets/service-icons/googleforms.svg assets/service-icons/youtube.svg assets/service-icons/youtubestudio.svg assets/service-icons/googlemaps.svg assets/service-icons/googlephotos.svg assets/service-icons/googlecalendar.svg assets/service-icons/googleads.svg assets/service-icons/googlecloud.svg assets/service-icons/googleanalytics.svg assets/service-icons/googlegemini.svg assets/service-icons/googlecolab.svg; do
  grep -Fx "$required" "$ARCHIVE_CONTENTS_FILE" >/dev/null || { echo "Package is missing $required" >&2; exit 1; }
done

if grep -E "(^|/)(tests|scripts|node_modules|\.github)/|^README\.md$" "$ARCHIVE_CONTENTS_FILE" >/dev/null; then
  echo "The release package contains development-only files." >&2
  exit 1
fi

node "$ROOT_DIR/scripts/write-checksum.js" "$ARCHIVE" "$OUTPUT_DIR/SHA256SUMS.txt"

echo "Created and verified: $ARCHIVE"
echo "SHA-256 recorded in: $OUTPUT_DIR/SHA256SUMS.txt"
