export const DEFAULT_LANG = 'en_US'

const dict = {
  'Starting BrowserBox': 0,
  'Web Interface': 1,
  'The web interface is ready': 2,
  'The web interface is not ready': 3,
  'Web UI': 4,
  'The BrowserBox browser': 5,
  Audio: 6,
  'BrowserBox audio service': 7,
  Documents: 8,
  'BrowserBox documents service': 9,
  DevTools: 10,
  'BrowserBox DevTools service': 11,
  'Run the "Set License and Hostname" action first': 12,
  'BrowserBox needs your license key and hostname to start': 13,
  'License Key': 14,
  'Your BrowserBox license key (bring your own license). Get a license or a 7-day evaluation at https://browserbox.io': 15,
  'Eight groups of four letters or digits, joined by dashes': 16,
  Hostname: 17,
  "The hostname you open BrowserBox at, without https:// or a port, for example the .local or clearnet address shown on this service's Web UI interface.": 18,
  'Login Token (optional)': 19,
  'Leave empty to let BrowserBox generate its own login link. Set a value to fix the login token.': 20,
  'Set License and Hostname': 21,
  'Enter your BrowserBox license key and the hostname you reach this service at': 22,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
