#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
python3 scripts/check_site.py --release
base="/var/www/blutkompass.com"
[[ ! -L "$base" ]] || exit 2
sha="$(git rev-parse --verify HEAD)"
release="$sha-manual-$(date -u +%Y%m%d%H%M%S)"
mkdir -p "$base/releases";target="$base/releases/$release";mkdir "$target"
cp -a site/. "$target/";chmod -R u=rwX,go=rX "$target"
test -s "$target/index.html"
if [[ -e "$base/current" && ! -L "$base/current" ]];then exit 2;fi
ln -s "releases/$release" "$base/.current-$release"
mv -Tf "$base/.current-$release" "$base/current"
echo "Activated $release"
