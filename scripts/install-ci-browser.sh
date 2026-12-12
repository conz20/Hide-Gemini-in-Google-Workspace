#!/usr/bin/env bash
set -euo pipefail

BROWSER="${1:-}"
if [[ -z "$BROWSER" ]]; then
  echo "Usage: bash scripts/install-ci-browser.sh <chrome|edge|brave|vivaldi|opera-one|opera-gx>" >&2
  exit 2
fi

sudo apt-get update -qq
sudo apt-get install -y --no-install-recommends ca-certificates curl gnupg wget zip unzip xvfb gsettings-desktop-schemas dbus-daemon dbus-x11 fonts-liberation fonts-noto-color-emoji

install_key() {
  local url="$1"
  local destination="$2"
  curl -fsSL "$url" | gpg --dearmor | sudo tee "$destination" >/dev/null
  sudo chmod 0644 "$destination"
}

case "$BROWSER" in
  chrome)
    # The workflow installs Google's official Chrome for Testing build below.
    # Do not install retail Chrome here; command-line extension loading is blocked there.
    echo "Chrome for Testing will be installed by the validation workflow."
    ;;
  edge)
    install_key https://packages.microsoft.com/keys/microsoft.asc /usr/share/keyrings/microsoft-edge.gpg
    echo "deb [arch=amd64 signed-by=/usr/share/keyrings/microsoft-edge.gpg] https://packages.microsoft.com/repos/edge stable main" |
      sudo tee /etc/apt/sources.list.d/microsoft-edge.list >/dev/null
    sudo apt-get update -qq
    sudo apt-get install -y microsoft-edge-stable
    ;;
  brave)
    curl -fsSL https://brave-browser-apt-release.s3.brave.com/brave-browser-archive-keyring.gpg |
      sudo tee /usr/share/keyrings/brave-browser-archive-keyring.gpg >/dev/null
    sudo chmod 0644 /usr/share/keyrings/brave-browser-archive-keyring.gpg
    curl -fsSL https://brave-browser-apt-release.s3.brave.com/brave-browser.sources |
      sudo tee /etc/apt/sources.list.d/brave-browser-release.sources >/dev/null
    sudo apt-get update -qq
    sudo apt-get install -y brave-browser
    ;;
  vivaldi)
    install_key https://repo.vivaldi.com/archive/linux_signing_key.pub /usr/share/keyrings/vivaldi-browser.gpg
    echo "deb [arch=amd64 signed-by=/usr/share/keyrings/vivaldi-browser.gpg] https://repo.vivaldi.com/archive/deb/ stable main" |
      sudo tee /etc/apt/sources.list.d/vivaldi-browser.list >/dev/null
    sudo apt-get update -qq
    sudo apt-get install -y vivaldi-stable
    ;;
  opera-one)
    install_key https://deb.opera.com/archive.key /usr/share/keyrings/opera-browser.gpg
    echo "deb [arch=amd64 signed-by=/usr/share/keyrings/opera-browser.gpg] https://deb.opera.com/opera-stable/ stable non-free" |
      sudo tee /etc/apt/sources.list.d/opera-browser.list >/dev/null
    sudo apt-get update -qq
    sudo apt-get install -y opera-stable
    ;;
  opera-gx)
    install_key https://deb.opera.com/archive.key /usr/share/keyrings/opera-browser.gpg
    echo "deb [arch=amd64 signed-by=/usr/share/keyrings/opera-browser.gpg] https://deb.opera.com/opera-gx-stable/ stable non-free" |
      sudo tee /etc/apt/sources.list.d/opera-gx.list >/dev/null
    sudo apt-get update -qq
    sudo apt-get install -y opera-gx-stable
    ;;
  *)
    echo "Unsupported CI browser: $BROWSER" >&2
    exit 2
    ;;
esac
