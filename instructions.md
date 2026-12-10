# BrowserBox (BYOL)

BrowserBox is commercial software: you need your own license key. Get a license or a 7-day evaluation at https://browserbox.io.

## Set up

1. Open the **Actions** tab and run **Set License and Hostname**.
2. Enter your license key and the hostname you will open BrowserBox at (the `.local` or clearnet address of the **Web UI** interface, without `https://` or a port).
3. Start the service. The first start takes a few minutes while BrowserBox sets up its home folder.
4. Open the **Web UI** interface.

## Notes

- BrowserBox needs 4 GB of RAM or more.
- Audio, documents and DevTools are separate interfaces on neighbouring ports; the main UI links to them on the same hostname.
- Settings and the browser profile live in the service's home volume and are included in backups.
