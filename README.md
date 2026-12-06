# M J Metal Studio - Brochure Presenter (MVP)

A static website (plain HTML, CSS and JavaScript). No server, no build step.

## Features
1. Full-screen brochure presenter: arrow keys, buttons, thumbnails, swipe, `F` for full screen, progress bar.
2. "Get a quote" button: opens WhatsApp or email, pre-filled with the page being viewed.

3. Clickable hotspots (gold outlined areas): QR codes and contact lines open WhatsApp, Instagram, email or the website; each size on page 10 opens a size panel.
4. Gloss vs Matte finish explorer: a drag slider, opened from the finish photo on page 10 or from a size panel.

5. Home / Business view: the header switch (or the `M` key) shows only the pages that suit each audience. Home skips page 8; Business skips pages 6 and 7. The quote button wording changes with the view. Edit the `modes` list in `js/content.js` to change this.
6. Client link: the "Client link" button builds a link such as `https://yoursite/?client=Acme+Hotel&mode=business`. That client sees a "Prepared for Acme Hotel" welcome, and the name is added to their WhatsApp and email messages. Create links from the deployed site, not from a local file.

7. More hotspots: page 4 (comparison table rows open a larger table), page 5 (collections), page 7 (room photos open larger; room labels), page 8 (audience list), page 9 (craftsmanship steps open a step-by-step panel). Panels use the brochure's own wording.

## Add or move hotspots
In `js/content.js`, each page can have a `hotspots` list. A `box` is `[left, top, right, bottom]` measured on a 924 x 1308 page. Actions: `whatsapp`, `email`, `url`, `size`, `finish`, `enquire`, `compare`, `step`, `photo`. Press H on the site to hide or show the outlines.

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
