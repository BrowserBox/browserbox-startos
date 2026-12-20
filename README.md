# BrowserBox (BYOL) for StartOS

**Installed on StartOS and need a key?** [**Get your product key**](https://browserbox.io/go/gh-startos-readme-key?to=truenas). The service will not start until a valid key is set. Commercial is $149/seat/year. To try it first: $29/seat for 7 days with any email (refunded when you buy), or $5 for 14 days with a company domain.

StartOS package of BrowserBox, commercial remote browser isolation software (bring your own license). Source package version `21.1.10:0`, upstream release 21.1.10. The published experimental package below remains at 21.1.1 and must be rebuilt and released for this update.

## Install by sideloading (experimental)

This package has not been tested on a live StartOS server. It needs 4 GB of RAM or more; its manifest targets StartOS 0.4.0.2. It is not in the Start9 Community Registry, and Start9 does not support it. The image needs a BrowserBox license key and validates it against BrowserBox servers. The CI builds use temporary signing keys; we have not published an independent signing-key fingerprint for these files. The StartOS signer warning cannot establish our identity.

1. Download the `.s9pk` for your server's architecture from the [21.1.1 experimental release](https://github.com/BrowserBox/browserbox-startos/releases/tag/v21.1.1-startos-experimental): `x86_64` for Intel/AMD, `aarch64` for ARM64.
2. In StartOS, open **Sideload**, select the downloaded file, review its signer and install. If the signer is not trusted, StartOS warns and asks you to confirm the risk. Keep the tab open during upload. See [StartOS sideloading](https://docs.start9.com/start-os/sideloading.html).
3. Open the BrowserBox service and run **Set License and Hostname**. Enter a valid key and the hostname you will use to open the service, then start it and check its health and UI.

Sideloading does not add BrowserBox to a Marketplace registry. Check the releases page for future packages; this install has no BrowserBox registry update feed.

## License

The packaging files in this repository (the StartOS wrapper) are MIT licensed, see `LICENSE`. The BrowserBox container image they run, `ghcr.io/browserbox/browserbox`, is not covered by that licence: it is commercial bring-your-own-license software under https://dosaygo.com/terms.txt and needs a valid BrowserBox license key.

## Details

- Source image: `ghcr.io/browserbox/browserbox:21.1.10`, multi-arch OCI index `sha256:dea4940c2262fd9700903d8d89407ecd088e765731684e4943333a637f883084` (amd64 + arm64). `scripts/verify-digest.sh` fails if the tag stops resolving to that digest.
- Architectures: `x86_64`, `aarch64`.
- Volumes: `main` mounted at `/home/bbuser` (BrowserBox home and profile), `config` (license, hostname, optional login token; `config.json`). Both are backed up.
- Environment set by the package: `LICENSE_KEY`, `BBX_TEST_AGREEMENT=true`, `BBX_HOSTNAME`, `BBX_TLS_MODE=external` (StartOS terminates TLS), `PORT=8080`, optional `LOGIN_TOKEN`.
- Ports (container side, exposed with the same external port): 8078 audio, 8079 documents, 8080 main browser, 8081 DevTools.
- Action `set-config` ("Set License and Hostname"): stores the license key and the hostname you open the service at. Until it has run, the service fails to start and a critical task asks for it.
- Health check: main port listening, 180 s grace period.

## Build

```sh
npm ci
make aarch64   # or: make x86, make (both)
```

Needs `start-cli` >= 3.0.0 inside a packaging workspace and a running Docker daemon with the image pulled for the target platform. Run `scripts/verify-digest.sh` first.

## Known limits

- Not run on a live StartOS host; `tsc --noEmit` and `s9pk pack` (aarch64) pass.
- The upstream container is run with `shm_size: 1gb` and `SYS_NICE` by the other catalogs. StartOS packages cannot set either, so audio renice and large `/dev/shm` use are unverified there.
- `BBX_HOSTNAME` must be the hostname you actually browse to (the `.local` or clearnet address of the Web UI interface); changing it needs a re-run of the action.
