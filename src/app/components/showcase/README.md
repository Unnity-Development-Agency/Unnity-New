# Showcase content

Edit `showcase-data.json`; no component changes are needed for ordinary content updates.

- `categories`: keep `all`; category IDs must match project `categoryIds`.
- `brand`, `title`, `description`: card and preview text. Cards show up to three description lines; previews show the full text.
- `thumbnail`: local path under `public`, for example `/images/showcase/my-project.webp`.
- `imageAlt`, `imageFit`, `imagePosition`: accessible description and thumbnail framing.
- `workUrl`: optional case-study URL for the thumbnail's **View work** action. Empty opens the built-in preview.
- `liveUrl`: optional live website URL for **Explore more**. Empty opens the built-in preview, so there are no dead links.
- `videoUrl`: optional video file URL; the preview uses a video player when present.
- `isConcept`: sample entries are fictional concepts. Set false when replaced with your real approved projects.
- `imageSource`: stock attribution/reference information, not displayed on cards.

Sample photography: architecture by Zsófia Fehér, https://www.pexels.com/photo/exterior-of-modern-building-9411998/ ; skincare by ANVA Marketing, https://www.pexels.com/photo/skincare-products-in-bottles-14438270/ . Used as concept imagery, not as completed Unnity client work. Performance images are existing workspace assets.

- `scrollPreview: true`: show a full-page screenshot from the top, scroll to its bottom on hover or keyboard focus, and return on exit. Reduced motion keeps the screenshot still.
- `scrollDuration`: full hover scroll duration in seconds (default 14).
- `keywords`: editorial search phrases for future copy updates, not measured rankings or search-volume claims.
- Cupid monthly sales is owner-supplied; Don Miller product terminology references https://www.donmiller.in/collections/all .
