#!/usr/bin/env bash
# Fail unless the GHCR tag 21.1.1 still resolves to the pinned multi-arch index digest.
set -euo pipefail
want=sha256:b587f49e48d33f01d5a97f1a87fd2342eb6dfa4186dd20cb886b6d8bee08677f
tok=$(curl -fsS "https://ghcr.io/token?scope=repository:browserbox/browserbox:pull" | python3 -c 'import json,sys;print(json.load(sys.stdin)["token"])')
got=$(curl -fsSI -H "Authorization: Bearer $tok" \
  -H "Accept: application/vnd.oci.image.index.v1+json" \
  https://ghcr.io/v2/browserbox/browserbox/manifests/21.1.1 | tr -d '\r' | awk -F': ' 'tolower($1)=="docker-content-digest"{print $2}')
[ "$got" = "$want" ] || { echo "digest mismatch: got $got want $want" >&2; exit 1; }
echo "ok $got"
