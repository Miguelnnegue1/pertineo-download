# Pertineo — Official Downloads

Independent, responsive download landing page for Pertineo. This repository is separate from the main Pertineo application.

## Preview locally

No build step is required. Open `index.html` in a browser, or serve this folder with any static web server.

## Deploy

### Cloudflare Pages
1. Create a Pages project and connect this repository.
2. Select **Direct Upload** or Git integration.
3. Set the build command to empty and the output directory to `/` (repository root).
4. Deploy.

### Vercel
1. Import this repository.
2. Choose **Other** as the framework preset.
3. Leave the build command empty.
4. Set the output directory to `.`.
5. Deploy.

## Before publishing app downloads

The Android and Windows buttons are intentionally placeholders until the signed, production-ready APK and Windows installer are uploaded. Update the links in `index.html` and remove the placeholder handler in `app.js` when the final files are available.

## Domain

Recommended custom domain: `download.pertineo.com`. Configure its DNS in the hosting provider after the first deployment.

## Brand

The current mark is an original temporary vector interpretation for this independent landing page. Replace `assets/pertineo-mark.svg` with the approved official Pertineo logo when available.