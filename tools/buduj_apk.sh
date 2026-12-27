#!/bin/bash
# Buduje dist/Sesja.apk. Pakiety Ubuntu: aapt apksigner zipalign libandroid-23-java dalvik-exchange, JDK.
# Klucz android/klucz.jks musi zostać ten sam: bez niego nowa wersja nie zainstaluje się na starą.
set -euo pipefail
: "${HASLO:?Ustaw haslo do klucza: HASLO=... bash tools/buduj_apk.sh NUMER NAZWA}"
cd "$(dirname "$0")/.."
WERSJA=${1:-1}; # drugi argument: nazwa wersji, np. 2.0
 JAR=/usr/lib/android-sdk/platforms/android-23/android.jar; T=$(mktemp -d); A=android
node tools/buduj.mjs; mkdir -p "$T/assets" "$T/gen" "$T/kl"; cp dist/sesja.html "$T/assets/"
aapt package -f -m -J "$T/gen" -M $A/AndroidManifest.xml -S $A/res -I $JAR -A "$T/assets" --min-sdk-version 24 --target-sdk-version 34 --version-code "$WERSJA" --version-name "${2:-$WERSJA}" -F "$T/a.apk"
javac -nowarn -Xlint:-options -source 8 -target 8 -encoding UTF-8 -bootclasspath $JAR -d "$T/kl" "$T"/gen/pl/sesja/nauka/R.java $A/java/pl/sesja/nauka/Glowna.java
dalvik-exchange --dex --min-sdk-version=24 --output="$T/classes.dex" "$T/kl"
(cd "$T" && aapt add a.apk classes.dex >/dev/null)
[ -f $A/klucz.jks ] || keytool -genkeypair -keystore $A/klucz.jks -storepass "$HASLO" -alias sesja -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Sesja" 2>/dev/null
zipalign -f 4 "$T/a.apk" "$T/b.apk"
apksigner sign --ks $A/klucz.jks --ks-pass "pass:$HASLO" --out dist/Sesja.apk "$T/b.apk"; rm -f dist/Sesja.apk.idsig
apksigner verify --verbose dist/Sesja.apk | grep -E '^Verifies|v[123] '; aapt dump badging dist/Sesja.apk | grep -E 'package|sdk|Sdk|permission|launchable|label:'; ls -la dist/Sesja.apk
