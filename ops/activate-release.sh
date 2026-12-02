#!/usr/bin/env bash
set -euo pipefail
base="${1:?}";release="${2:?}"
[[ "$base" == "/var/www/blutkompass.com" ]] || exit 2
[[ "$release" =~ ^[a-f0-9]{40}-[0-9]+-[0-9]+$ ]] || exit 2
[[ ! -L "$base" && ! -L "$base/shared" && ! -L "$base/releases" ]] || exit 2
mkdir -p "$base/shared" "$base/releases"
archive="$base/shared/$release.tar.gz"
expected="$(cat "$base/shared/$release.sha256")"
[[ "$expected" =~ ^[a-f0-9]{64}$ ]] || exit 2
printf '%s  %s\n' "$expected" "$archive" | sha256sum -c -
if tar -tzf "$archive" | grep -Eq '(^/|(^|/)\.\.(/|$))'; then exit 2; fi
target="$base/releases/$release";mkdir "$target"
tar -xzf "$archive" -C "$target" --no-same-owner --no-same-permissions
test -s "$target/index.html";test -s "$target/datenschutz.html";test -s "$target/impressum.html"
chmod -R u=rwX,go=rX "$target"
if [[ -e "$base/current" && ! -L "$base/current" ]]; then exit 2; fi
ln -s "releases/$release" "$base/.current-$release"
mv -Tf "$base/.current-$release" "$base/current"
