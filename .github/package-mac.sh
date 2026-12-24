#!/usr/bin/env bash
set -euo pipefail
arch="$1"
case "$arch" in
  arm64) cpu=arm64 ;;
  x64) cpu=x86_64 ;;
  *) exit 2 ;;
esac
out="dist/package-$arch"
mkdir -p installers
npx --no-install electron-builder --mac --dir "--$arch" --publish never "--config.directories.output=$out"
bundle=$(find "$out" -type d -name Relay.app -print -quit)
test -n "$bundle"
lipo "$bundle/Contents/MacOS/Relay" -verify_arch "$cpu"
codesign --force --deep --sign - "$bundle"
codesign --verify --deep --strict "$bundle"
staging=$(mktemp -d)
ditto "$bundle" "$staging/Relay.app"
ln -s /Applications "$staging/Applications"
image="installers/Relay-mac-$arch.dmg"
hdiutil create -volname Relay -srcfolder "$staging" -format UDZO "$image"
hdiutil verify "$image"
