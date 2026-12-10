import { FileHelper, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

// Written by the "Set License and Hostname" action. The license key is
// revocable (license.dosaygo.com validates it), and it lives in the
// `config` volume, not in the package or the manifest.
const shape = z.object({
  licenseKey: z.string().catch(''),
  hostname: z.string().catch(''),
  loginToken: z.string().catch(''),
})

export const configJson = FileHelper.json(
  { base: sdk.volumes.config, subpath: 'config.json' },
  shape,
)
