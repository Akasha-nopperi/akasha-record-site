# Akasha RECORD

Static portfolio website for GitHub Pages.

## Preview
Open `index.html` in a browser. No build process or dependencies.

## Update content
- Edit text and sections in `index.html`.
- Theme settings are in `css/style.css`, interactions in `js/main.js`.
  After editing either, bump the `?v=` query in `index.html` so browsers
  pick up the new version instead of a cached copy.
- Images live in `assets/images/`. Gallery thumbnails are the smaller
  copies in `assets/images/thumbs/`; the files directly under
  `assets/images/` are the full-size versions shown in the lightbox.
  When adding a work, add both and point `data-lightbox` at the full size.
- SNS icons are self-hosted in `assets/icons/` (64px PNGs).
- Favicons and the web manifest are in `assets/favicon/`.

## Publish
Push these files to `main`. In repository Settings → Pages, select Deploy from a branch, `main`, `/ (root)`, then Save. Expected project URL: `https://akasha-nopperi.github.io/akasha-record-site/` after deployment succeeds.
