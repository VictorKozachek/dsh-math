#!/usr/bin/env bash
#
# Установка dsh-math в профиль DSH:
#   1) пакет добавляется в dependencies (link:) и в dsh.profile.bundles;
#   2) в node_modules профиля создаётся символическая ссылка;
#   3) package.json профиля правится через node, с резервной копией.
#
# Запускать можно откуда угодно: путь к пакету берётся из расположения скрипта.
# Приложение DSH перед установкой лучше закрыть — граф клиентских модулей
# строится при старте хоста.
set -euo pipefail

PKG_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PKG_NAME="$(node -p "require('${PKG_DIR}/package.json').name")"
PROFILE="${DSH_PROFILE_DIR:-$HOME/.dsh/profiles/desktop}"
MANIFEST="$PROFILE/package.json"

if [ ! -f "$MANIFEST" ]; then
  echo "profile manifest not found: $MANIFEST" >&2
  echo "point DSH_PROFILE_DIR at the profile directory" >&2
  exit 1
fi

STAMP="$(date +%Y%m%d-%H%M%S)"
cp "$MANIFEST" "$MANIFEST.bak.$STAMP"
echo "backup: $MANIFEST.bak.$STAMP"

node - "$MANIFEST" "$PKG_NAME" "$PKG_DIR" <<'NODE'
const [, , manifestPath, name, dir] = process.argv;
const fs = require("node:fs");

const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
manifest.dependencies ??= {};
manifest.dependencies[name] = `link:${dir}`;

manifest.dsh ??= {};
manifest.dsh.profile ??= {};
const bundles = (manifest.dsh.profile.bundles ??= []);
if (!bundles.includes(name)) bundles.push(name);

fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
console.log(`manifest updated: dependencies += ${name}, bundles += ${name}`);
NODE

LINK="$PROFILE/node_modules/$PKG_NAME"
mkdir -p "$(dirname "$LINK")"
rm -f "$LINK"
ln -s "$PKG_DIR" "$LINK"
echo "symlink: $LINK -> $PKG_DIR"

echo
echo "done. Restart the DSH application, then send yourself a message with"
echo "a formula, e.g. 'энергия \$E=mc^2\$ и \\\\(\\\\ket{\\\\psi}\\\\)'."
echo "rollback: $PKG_DIR/uninstall.sh"
