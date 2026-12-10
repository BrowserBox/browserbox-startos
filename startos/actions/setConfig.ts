import { configJson } from '../fileModels/config.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const { InputSpec, Value } = sdk

export const inputSpec = InputSpec.of({
  licenseKey: Value.text({
    name: i18n('License Key'),
    description: i18n(
      'Your BrowserBox license key (bring your own license). Get a license or a 7-day evaluation at https://browserbox.io',
    ),
    required: true,
    default: null,
    masked: true,
    patterns: [
      {
        regex: '^[A-Za-z0-9]{4}(-[A-Za-z0-9]{4}){7}$',
        description: i18n(
          'Eight groups of four letters or digits, joined by dashes',
        ),
      },
    ],
  }),
  hostname: Value.text({
    name: i18n('Hostname'),
    description: i18n(
      "The hostname you open BrowserBox at, without https:// or a port, for example the .local or clearnet address shown on this service's Web UI interface.",
    ),
    required: true,
    default: null,
    masked: false,
  }),
  loginToken: Value.text({
    name: i18n('Login Token (optional)'),
    description: i18n(
      'Leave empty to let BrowserBox generate its own login link. Set a value to fix the login token.',
    ),
    required: false,
    default: null,
    masked: true,
  }),
})

export const setConfig = sdk.Action.withInput(
  // id
  'set-config',

  // metadata
  async () => ({
    name: i18n('Set License and Hostname'),
    description: i18n(
      'Enter your BrowserBox license key and the hostname you reach this service at',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  // form input specification
  inputSpec,

  // pre-fill from the stored values
  async () => {
    const config = await configJson.read().once()
    if (!config) return null
    return {
      licenseKey: config.licenseKey || undefined,
      hostname: config.hostname || undefined,
      loginToken: config.loginToken || undefined,
    }
  },

  // the execution function
  async ({ effects, input }) => {
    await configJson.write(effects, {
      licenseKey: input.licenseKey.trim(),
      hostname: input.hostname
        .trim()
        .replace(/^https?:\/\//, '')
        .replace(/[/:].*$/, ''),
      loginToken: (input.loginToken ?? '').trim(),
    })
  },
)
