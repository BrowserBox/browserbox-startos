import { sdk } from './sdk'

// BrowserBox serves four services from one image. PORT is the main browser
// port; audio, documents and DevTools sit at fixed offsets from it (the same
// layout as the image's 8886-8889 defaults).
export const mainPort = 8080
export const audioPort = mainPort - 2
export const docsPort = mainPort - 1
export const devtoolsPort = mainPort + 1

export const homePath = '/home/bbuser'

export const mounts = sdk.Mounts.of().mountVolume({
  volumeId: 'main',
  subpath: null,
  mountpoint: homePath,
  readonly: false,
})
