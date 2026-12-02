# M J Metal Studio - Brochure Presenter (MVP)

A static website (plain HTML, CSS and JavaScript). No server, no build step.

## Features
1. Full-screen brochure presenter: arrow keys, buttons, thumbnails, swipe, `F` for full screen, progress bar.
2. "Get a quote" button: opens WhatsApp or email, pre-filled with the page being viewed.

## Edit your details
Open `js/content.js` to change the WhatsApp number, email, quote message or page titles.

## Run locally
- Double-click `index.html`, or
- In this folder run `python -m http.server 8000` and open http://localhost:8000

## Deploy to GitHub Pages
1. Create a repository and push the contents of this folder to the `main` branch.
2. Repository Settings > Pages > Deploy from a branch > `main` / `(root)` > Save.
3. Your site appears at `https://<user>.github.io/<repo>/`.

## Deploy to AWS S3
1. Create a bucket and upload everything in this folder (keep the folder structure).
2. Bucket > Properties > Static website hosting > Enable, index document `index.html`.
3. Turn off "Block public access" and add a public-read bucket policy for `s3:GetObject`.
4. Open the bucket website endpoint. For HTTPS and a custom domain, put CloudFront in front of the bucket.

## Replace the brochure
Export each page as `images/pages/p01.webp`, `p02.webp`... and small versions to `images/thumbs/`, then update the `pages` list in `js/content.js`.
