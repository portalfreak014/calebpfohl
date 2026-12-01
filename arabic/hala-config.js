// Hala Mode image/GIF pool.
// Just upload images/GIFs to arabic/assets/memes/hala/ - they are detected automatically on each site build
// (scripts/prepare-hala-memes.mjs writes arabic/data/hala-memes.json).
// Allowed: png, jpg, jpeg, webp, avif, gif. Filenames may use letters, numbers, spaces, _ . ( ) -
// HALA_MEME_FILES is an optional manual list for extra files; leave it empty normally.
// If nothing is found, Hala Mode shows the word "peak" instead.
export const HALA_MEME_FILES = [];
export const REACTION_DURATION_MS = 2000;
