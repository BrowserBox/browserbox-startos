# AGENTS.md

StartOS package for BrowserBox (BYOL). Read `README.md` for the technical reference and `instructions.md` for the end-user text; keep both in sync with changes.

- The image is referenced by tag (`start-cli` inspects by tag); the digest pin lives in `scripts/verify-digest.sh` and the manifest comment. Bump both together.
- Never put a license key in this repo or the manifest: it comes from the `config` volume at run time.
- Build and check: `npx tsc --noEmit`, then `make aarch64` inside a workspace made by `start-cli s9pk init-workspace`.
