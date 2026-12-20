#!/usr/bin/env bash
# Fail unless the GHCR tag 21.1.2 still resolves to the pinned multi-arch index digest.
set -euo pipefail
want=sha256:b115f1dee7a9b3339f097deddafa562f801c8fc336df0c467aab0db7bab0f337
tok=$(curl -fsS "https://ghcr.io/token?scope=repository:browserbox/browserbox:pull" | python3 -c 'import json,sys;print(json.load(sys.stdin)["token"])')
got=$(curl -fsSI -H "Authorization: Bearer $tok" \
  -H "Accept: application/vnd.oci.image.index.v1+json" \
  https://ghcr.io/v2/browserbox/browserbox/manifests/21.1.2 | tr -d '\r' | awk -F': ' 'tolower($1)=="docker-content-digest"{print $2}')
[ "$got" = "$want" ] || { echo "digest mismatch: got $got want $want" >&2; exit 1; }
echo "ok $got"
