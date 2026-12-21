# Madame DeVaux - Free E-Book Landing Page

One-page lead magnet for the free manifestation e-book. Styled to match the [madamedevaux.com](https://madamedevaux.com) theme (pink gradient, lime pill buttons, rounded cards).

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page markup and copy |
| `styles.css` | Styling; colors are CSS variables at the top |
| `script.js` | Countdown timer and signup form |
| `reviews.js` | Scrollable reviews carousel (arrows, dots, swipe, autoplay) |
| `TODO.md` | Remaining launch tasks |

## Run locally

Open `index.html` in a browser, or run `python -m http.server` in this folder.

## Edit

- Colors: `:root` variables in `styles.css`.
- Reviews: the `REVIEWS` array at the top of `reviews.js`.
- Signup: set `FORM_ENDPOINT` in `script.js` to your email provider's form URL.

## Notes

- The countdown resets at local midnight each day.
- Reviews come from madamedevaux.com.
