#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
[[ $(uname -s) == Darwin ]] || { echo "macOS 13+ required" >&2; exit 1; }
[[ $# == 0 || ( $# == 1 && $1 == --dmg ) ]] || { echo "Usage: bash scripts/build.sh [--dmg]" >&2; exit 1; }
export MACOSX_DEPLOYMENT_TARGET=13.0
mkdir -p build
tmp=$(mktemp -d "$PWD/build/stage.XXXXXXXX")
app="$tmp/ChopChop.app"
if [[ ${1:-} == --dmg ]]; then
  trap 'rm -rf "$tmp"' EXIT
fi
res="$app/Contents/Resources"
mkdir -p "$res/web" "$app/Contents/MacOS" "$tmp/AppIcon.iconset"
cp web/{index.html,style.css,recipes.js,art.js,app.js} "$res/web/"
cp native/Info.plist "$app/Contents/"
plutil -lint "$app/Contents/Info.plist"
for size in 16 32 128 256 512; do
  for scale in 1 2; do
    suffix=""
    if [[ $scale == 2 ]]; then suffix="@2x"; fi
    sips -z "$((size*scale))" "$((size*scale))" native/AppIcon.png --out "$tmp/AppIcon.iconset/icon_${size}x${size}${suffix}.png" >/dev/null
  done
done
iconutil -c icns "$tmp/AppIcon.iconset" -o "$res/AppIcon.icns"
binary="$app/Contents/MacOS/ChopChop"
compile() {
  xcrun swiftc -swift-version 5 -O native/main.swift -framework AppKit -framework WebKit -framework CoreGraphics "$@"
}
if [[ ${1:-} == --dmg ]]; then
  for arch in arm64 x86_64; do
    compile -target "$arch-apple-macosx$MACOSX_DEPLOYMENT_TARGET" -o "$tmp/$arch"
  done
  xcrun lipo -create "$tmp/arm64" "$tmp/x86_64" -output "$binary"
  xcrun lipo "$binary" -verify_arch arm64
  xcrun lipo "$binary" -verify_arch x86_64
else
  compile -o "$binary"
fi
codesign --force --options runtime --sign "${SIGN_IDENTITY:--}" "$app"
codesign --verify --strict --verbose "$app"
if [[ ${1:-} == --dmg ]]; then
  "$binary" --smoke-test
  mkdir "$tmp/volume"
  mv "$app" "$tmp/volume/"
  ln -s /Applications "$tmp/volume/Applications"
  hdiutil create -quiet -volname ChopChop -srcfolder "$tmp/volume" -format UDZO "$tmp/ChopChop.dmg"
  hdiutil verify -quiet "$tmp/ChopChop.dmg"
  mv "$tmp/ChopChop.dmg" build/ChopChop-local.dmg
  shasum -a 256 build/ChopChop-local.dmg
  exit 0
fi
if [[ -e build/ChopChop.app ]]; then mv build/ChopChop.app "$tmp/previous.app"; fi
mv "$app" build/
echo "Built build/ChopChop.app"
