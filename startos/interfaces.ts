import { i18n } from './i18n'
import { sdk } from './sdk'
import { audioPort, devtoolsPort, docsPort, mainPort } from './utils'

export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => {
  // BrowserBox builds links to its audio, documents and DevTools services on
  // the same hostname with fixed ports, so each service is exposed on the
  // external port it listens on. StartOS terminates TLS (BBX_TLS_MODE=external).
  const bind = async (id: string, port: number) =>
    sdk.MultiHost.of(effects, id).bindPort(port, {
      protocol: 'http',
      preferredExternalPort: port,
      addSsl: { preferredExternalPort: port },
    })

  const mainOrigin = await bind('main', mainPort)
  const audioOrigin = await bind('audio', audioPort)
  const docsOrigin = await bind('docs', docsPort)
  const devtoolsOrigin = await bind('devtools', devtoolsPort)

  const iface = (
    id: string,
    name: string,
    description: string,
    type: 'ui' | 'api',
  ) =>
    sdk.createInterface(effects, {
      name,
      id,
      description,
      type,
      masked: false,
      schemeOverride: null,
      username: null,
      path: '',
      query: {},
    })

  return [
    await mainOrigin.export([
      iface('ui', i18n('Web UI'), i18n('The BrowserBox browser'), 'ui'),
    ]),
    await audioOrigin.export([
      iface('audio', i18n('Audio'), i18n('BrowserBox audio service'), 'api'),
    ]),
    await docsOrigin.export([
      iface(
        'docs',
        i18n('Documents'),
        i18n('BrowserBox documents service'),
        'api',
      ),
    ]),
    await devtoolsOrigin.export([
      iface(
        'devtools',
        i18n('DevTools'),
        i18n('BrowserBox DevTools service'),
        'api',
      ),
    ]),
  ]
})
