#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VERSION="$(node -p "require(\"$ROOT_DIR/manifest.json\").version")"
OUTPUT_DIR="$ROOT_DIR/dist"
STAGE_DIR="$OUTPUT_DIR/extension"
ARCHIVE="$OUTPUT_DIR/hide-gemini-in-google-workspace-$VERSION.zip"

command -v zip >/dev/null 2>&1 || { echo "The zip command is required." >&2; exit 1; }
command -v unzip >/dev/null 2>&1 || { echo "The unzip command is required." >&2; exit 1; }
rm -rf "$OUTPUT_DIR"
mkdir -p "$STAGE_DIR/src"

cp "$ROOT_DIR/manifest.json" "$ROOT_DIR/popup.html" "$ROOT_DIR/popup.css" "$ROOT_DIR/popup.js" "$ROOT_DIR/options.html" "$ROOT_DIR/options.css" "$STAGE_DIR/"
cp "$ROOT_DIR/src/storage.js" "$ROOT_DIR/src/gemini-matcher.js" "$ROOT_DIR/src/content.js" "$ROOT_DIR/src/hide-gemini.css" "$STAGE_DIR/src/"
cp -R "$ROOT_DIR/icons" "$STAGE_DIR/icons"

(cd "$STAGE_DIR" && zip -q -r "$ARCHIVE" .)
unzip -tq "$ARCHIVE"

for required in manifest.json popup.html popup.js options.html options.css src/storage.js src/gemini-matcher.js src/content.js src/hide-gemini.css icons/icon-16.png icons/icon-32.png icons/icon-48.png icons/icon-128.png; do
  unzip -Z1 "$ARCHIVE" | grep -Fxq "$required" || { echo "Package is missing $required" >&2; exit 1; }
done

if unzip -Z1 "$ARCHIVE" | grep -Eq "(^|/)(tests|scripts|node_modules|\.github)/|^README\.md$"; then
  echo "The release package contains development-only files." >&2
  exit 1
fi

echo "Created and verified: $ARCHIVE"
