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
      // Release 21.1.11, multi-arch OCI index
      // sha256:a8633c583095c104ba36498c1e17426a00ee7c7f506d345ab1044e0bb7af812e
      // (linux/amd64 + linux/arm64). start-cli resolves images by tag, so the
      // digest is checked at build time (scripts/verify-digest.sh), not in the ref.
      source: { dockerTag: 'ghcr.io/browserbox/browserbox:21.1.11' },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
