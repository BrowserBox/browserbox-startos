import { configJson } from '../fileModels/config.json'
import { setConfig } from '../actions/setConfig'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

// Ask for the license key until one is stored.
export const taskSetConfig = sdk.setupOnInit(async (effects) => {
  const config = await configJson.read().once()
  if (!config?.licenseKey || !config.hostname) {
    await sdk.action.createOwnTask(effects, setConfig, 'critical', {
      reason: i18n('BrowserBox needs your license key and hostname to start'),
    })
  }
})
