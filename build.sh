#!/usr/bin/env bash
# Rebuild with the Kotlin compiler bundled in IntelliJ IDEA or the matching standalone kit.
set -euo pipefail
cd "$(dirname "$0")"
: "${KOTLIN_HOME:?Set KOTLIN_HOME to the kotlinc directory}"
jdk=java
if [[ -n "${JAVA_HOME:-}" ]]; then jdk="$JAVA_HOME/bin/java"; fi
std="$KOTLIN_HOME/lib/kotlin-stdlib-js.klib"
test -r "$std"
mkdir -p build/ir build/js
kotlinc_js() {
  "$jdk" -Xms64m -Xmx1200m -Dkotlin.home="$KOTLIN_HOME" -cp "$KOTLIN_HOME/lib/*" org.jetbrains.kotlin.cli.js.K2JSCompiler "$@"
}
kotlinc_js -Xir-produce-klib-file -ir-output-dir "$PWD/build/ir" -ir-output-name Rallybeaks -libraries "$std" -Werror src/*.kt
kotlinc_js -Xir-produce-js -Xir-dce -Xinclude="$PWD/build/ir/Rallybeaks.klib" -ir-output-dir "$PWD/build/js" -ir-output-name Rallybeaks -target es2015 -module-kind plain -libraries "$std" -Werror
cp build/js/Rallybeaks.js web/Rallybeaks.js
python3 -B pack.py
node --test test/rules.cjs

