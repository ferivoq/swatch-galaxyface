#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

# A Watch Face Format APK has resources only. No Java bytecode or Gradle
# plugins are needed to compile it.
cache="${XDG_CACHE_HOME:-$HOME/.cache}/swatch-face"
sdk="${ANDROID_HOME:-$HOME/Android/Sdk}"
platform="${ANDROID_JAR:-$sdk/platforms/android-36/android.jar}"
if [[ ! -f "$platform" && -z "${ANDROID_JAR:-}" ]]; then
    sdk="$cache"
    platform="$cache/android-36/android.jar"
fi
if [[ ! -f "$platform" ]]; then
    echo 'Set ANDROID_JAR to the Android SDK platform android.jar file.' >&2
    exit 1
fi
if [[ -d "$sdk/build-tools" ]]; then
    PATH="$(find "$sdk/build-tools" -mindepth 1 -maxdepth 1 -type d | sort -V | tail -1):$PATH"
fi
for tool in node rsvg-convert aapt2 zipalign apksigner keytool java openssl unzip; do
    command -v "$tool" >/dev/null || { echo "Missing $tool" >&2; exit 1; }
done
mkdir -p build dist
rm -rf build/res
cp -R watch/src/main/res build/res
node tools/render.mjs
validator="${WFF_TOOLS:-$cache}"
if [[ -f "$validator/wff-validator.jar" ]]; then
    java -jar "$validator/wff-validator.jar" 1 build/res/raw/watchface.xml 2>&1 | tee build/validate.log
    if grep -qE "FAILED|SEVERE" build/validate.log; then exit 1; fi
fi
aapt2 compile --dir build/res --no-crunch -o build/flat.zip
aapt2 link -I "$platform" --manifest watch/src/main/AndroidManifest.xml \
    -o build/unsigned.apk build/flat.zip
zipalign -f 4 build/unsigned.apk build/aligned.apk

# Keep one local signing identity for subsequent sideload updates.
keydir="${XDG_DATA_HOME:-$HOME/.local/share}/swatch-galaxyface"
(umask 077; mkdir -p "$keydir")
if [[ ! -e "$keydir/local.p12" ]]; then
    (umask 077
     openssl rand -hex 32 > "$keydir/local.pass"
     keytool -genkeypair -keystore "$keydir/local.p12" -storetype PKCS12 \
        -storepass:file "$keydir/local.pass" -alias local -keyalg RSA -keysize 3072 \
        -validity 10000 -dname "CN=Mint Chronograph Local")
fi
apk=dist/Mint-Chronograph.apk
apksigner sign --ks "$keydir/local.p12" --ks-pass "file:$keydir/local.pass" \
    --v4-signing-enabled false --out "$apk" build/aligned.apk
apksigner verify --verbose "$apk"
zipalign -c 4 "$apk"
unzip -p "$apk" res/raw/watchface.xml | cmp - build/res/raw/watchface.xml
if unzip -Z1 "$apk" | grep -E "^classes.*\.dex$"; then exit 1; fi
if [[ -f "$validator/memory-footprint.jar" ]]; then
    java -jar "$validator/memory-footprint.jar" --watch-face "$apk" --schema-version 1
fi
echo "Built $apk"
