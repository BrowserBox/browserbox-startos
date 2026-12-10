import { configJson } from './fileModels/config.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import { mainPort, mounts } from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  const config = await configJson.read().const(effects)
  if (!config?.licenseKey || !config.hostname) {
    // BrowserBox stops at its license check without a key; fail with the
    // fix in the message instead of starting a container that exits.
    throw new Error(i18n('Run the "Set License and Hostname" action first'))
  }

  console.info(i18n('Starting BrowserBox'))

  const env: Record<string, string> = {
    LICENSE_KEY: config.licenseKey,
    BBX_TEST_AGREEMENT: 'true',
    BBX_HOSTNAME: config.hostname,
    BBX_TLS_MODE: 'external',
    PORT: String(mainPort),
  }
  if (config.loginToken) env.LOGIN_TOKEN = config.loginToken

  return sdk.Daemons.of(effects).addDaemon('primary', {
    subcontainer: await sdk.SubContainer.of(
      effects,
      { imageId: 'browserbox' },
      mounts,
      'browserbox-sub',
    ),
    // The image entrypoint (tini -> bbx-container-root) seeds /home/bbuser as
    // root, then drops to bbuser.
    exec: {
      command: sdk.useEntrypoint(),
      runAsInit: true,
      env,
      sigtermTimeout: 300_000,
    },
    ready: {
      display: i18n('Web Interface'),
      gracePeriod: 180_000,
      fn: () =>
        sdk.healthCheck.checkPortListening(effects, mainPort, {
          successMessage: i18n('The web interface is ready'),
          errorMessage: i18n('The web interface is not ready'),
        }),
    },
    requires: [],
  })
})
