# Madame DeVaux - Free E-Book Landing Page

One-page lead magnet for the free manifestation e-book. Styled to match the [madamedevaux.com](https://madamedevaux.com) theme (pink gradient, lime pill buttons, rounded cards).

## Files

| File | Purpose |
|------|---------|
| `index.html` | Static page markup and copy |
| `shopify/page.madame-landing.liquid` | Same page as a Shopify page template (saves emails as customers, auto-downloads the PDF) |
| `styles.css` | Main styling; colors are CSS variables at the top |
| `marquee.css` | Top banner scroll, book cover mockup, post-download link |
| `script.js` | Signup form, download, and next-step link |
| `reviews.js` | Scrollable reviews carousel (arrows, dots, swipe, autoplay) |
| `TODO.md` | Remaining launch tasks |

## Edit

- Colors: `:root` variables in `styles.css`.
- Reviews: the `REVIEWS` array at the top of `reviews.js`.
- Shopify PDF: set `ebook_filename` in the Liquid template to the file name in Content > Files.

## Notes

- No fake urgency: the banner says what the offer is, and nothing counts down.
- Reviews come from madamedevaux.com.
