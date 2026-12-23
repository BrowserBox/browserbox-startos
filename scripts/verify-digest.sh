#!/usr/bin/env bash
# Fail unless the GHCR tag 21.1.11 still resolves to the pinned multi-arch index digest.
set -euo pipefail
want=sha256:a8633c583095c104ba36498c1e17426a00ee7c7f506d345ab1044e0bb7af812e
tok=$(curl -fsS "https://ghcr.io/token?scope=repository:browserbox/browserbox:pull" | python3 -c 'import json,sys;print(json.load(sys.stdin)["token"])')
got=$(curl -fsSI -H "Authorization: Bearer $tok" \
  -H "Accept: application/vnd.oci.image.index.v1+json" \
  https://ghcr.io/v2/browserbox/browserbox/manifests/21.1.11 | tr -d '\r' | awk -F': ' 'tolower($1)=="docker-content-digest"{print $2}')
[ "$got" = "$want" ] || { echo "digest mismatch: got $got want $want" >&2; exit 1; }
echo "ok $got"
