import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'browserbox',
  title: 'BrowserBox (BYOL)',
  license: 'LicenseRef-Proprietary',
  packageRepo: 'https://github.com/BrowserBox/browserbox-startos',
  upstreamRepo: 'https://github.com/BrowserBox/BrowserBox',
  marketingUrl: 'https://browserbox.io',
  donationUrl: null,
  description: { short, long },
  volumes: ['main', 'config'],
  images: {
    browserbox: {
      // Release 21.2.1, multi-arch OCI index
      // sha256:385fa3a261f06fb613d2d774cbe0bdc605b26a5c57c99dfdc2b0bfe60dfb2108
      // (linux/amd64 + linux/arm64). start-cli resolves images by tag, so the
      // digest is checked at build time (scripts/verify-digest.sh), not in the ref.
      source: { dockerTag: 'ghcr.io/browserbox/browserbox:21.2.1' },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
