#!/bin/bash
# Monta o APK: android/monta.sh CHAVE.jks SAIDA.apk
# Precisa (Ubuntu): openjdk, aapt, apksigner, zipalign, dalvik-exchange, android-sdk-platform-23
set -e; cd "$(dirname "$0")/.."; CHAVE=$(realpath "$1"); SAIDA=$(realpath -m "$2"); SENHA=${SENHA:-quartadescida}
JAR=/usr/lib/android-sdk/platforms/android-23/android.jar; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
CODIGO=$(cat android/versao.txt); mkdir -p "$T/assets/site" "$T/gen" "$T/cls" "$T/res"
cp -r index.html versao.json css js img nuvem "$T/assets/site/"; cp -r android/fontes "$T/assets/fontes"; cp -r android/res/. "$T/res/"
echo "<resources><string name=\"montagem\">$CODIGO-$(sed 's/.*"v" *: *"\([a-z0-9]*\)".*/\1/' versao.json | tr -d '\n')</string></resources>" > "$T/res/values/montagem.xml"
aapt package -f -m -J "$T/gen" -M android/AndroidManifest.xml -S "$T/res" -A "$T/assets" -I $JAR --min-sdk-version 26 --target-sdk-version 34 --version-code "$CODIGO" --version-name "1.$((CODIGO - 1))" -F "$T/a.apk"
javac -nowarn -encoding UTF-8 --release 8 -classpath $JAR -d "$T/cls" $(find android/src "$T/gen" -name '*.java') 2>&1 | grep -v 'Picked up\|warning\|Note' || true
dalvik-exchange --dex --min-sdk-version=26 --output="$T/classes.dex" "$T/cls"
(cd "$T" && aapt add a.apk classes.dex > /dev/null); mkdir -p "$(dirname "$SAIDA")"; zipalign -f 4 "$T/a.apk" "$T/b.apk"
apksigner sign --ks "$CHAVE" --ks-pass "pass:$SENHA" --min-sdk-version 26 --out "$SAIDA" "$T/b.apk"; rm -f "$SAIDA.idsig"; apksigner verify --min-sdk-version 26 "$SAIDA"; ls -l "$SAIDA"
