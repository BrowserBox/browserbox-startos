# BrowserBox (BYOL) for StartOS

**Installed on StartOS and need a key?** [**Get your product key**](https://browserbox.io/go/gh-startos-readme-key?to=truenas). The service will not start until a valid key is set. Commercial is $119/seat/year. To try it first: $20/seat for 7 days with any email (refunded when you buy), or $5 for 14 days with a company domain.

StartOS package of BrowserBox, commercial remote browser isolation software (bring your own license). Package version `21.1.1:0`, upstream release 21.1.1.

## License

The packaging files in this repository (the StartOS wrapper) are MIT licensed, see `LICENSE`. The BrowserBox container image they run, `ghcr.io/browserbox/browserbox`, is not covered by that licence: it is commercial bring-your-own-license software under https://dosaygo.com/terms.txt and needs a valid BrowserBox license key.

## Details

- Image: `ghcr.io/browserbox/browserbox:21.1.1`, multi-arch OCI index `sha256:b587f49e48d33f01d5a97f1a87fd2342eb6dfa4186dd20cb886b6d8bee08677f` (amd64 + arm64). `scripts/verify-digest.sh` fails if the tag stops resolving to that digest.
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
