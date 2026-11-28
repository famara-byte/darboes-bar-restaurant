The `/menu` route is a separate, standalone digital menu. Scan the printed QR code to visit `/menu` and choose a language. The restaurant homepage does not show the QR code; its top-right language selector opens the separate menu in the selected language.

## QR code setup

After deploying the site, the QR image URL is:

`https://api.qrserver.com/v1/create-qr-code/?size=600x600&format=png&margin=12&data=https%3A%2F%2FYOUR-DEPLOYED-DOMAIN%2Fmenu`

Replace `YOUR-DEPLOYED-DOMAIN` with the production domain, then download and print the QR image. The QR should point directly to the standalone `/menu` page so guests can choose their language.
