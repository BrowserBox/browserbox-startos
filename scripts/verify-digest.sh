#!/usr/bin/env bash
# Fail unless the GHCR tag 21.1.9 still resolves to the pinned multi-arch index digest.
set -euo pipefail
want=sha256:8289b0fd747e4108b55c324d6d6c0d35a1743a83926688e4f2040ad7a11dac92
tok=$(curl -fsS "https://ghcr.io/token?scope=repository:browserbox/browserbox:pull" | python3 -c 'import json,sys;print(json.load(sys.stdin)["token"])')
got=$(curl -fsSI -H "Authorization: Bearer $tok" \
  -H "Accept: application/vnd.oci.image.index.v1+json" \
  https://ghcr.io/v2/browserbox/browserbox/manifests/21.1.9 | tr -d '\r' | awk -F': ' 'tolower($1)=="docker-content-digest"{print $2}')
[ "$got" = "$want" ] || { echo "digest mismatch: got $got want $want" >&2; exit 1; }
echo "ok $got"
