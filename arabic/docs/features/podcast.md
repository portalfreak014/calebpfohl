# Podcast

One episode per chapter (chapters 1 to 50), hosted on Podbean, with a follow-along transcript that highlights the word being spoken.

## Status

The backend is built and shows "Coming soon" everywhere until an episode is marked published. No audio, timestamps, creator name or license are in the repository yet. Nothing here has been tested in a browser.

## Where things show up

- Home page: a Podcast section directly below Area Studies (added at load time by `arabic/podcast.js`).
- Glossary: a small Podcast chip beside each "Chapter N" heading. It links to the episode when published and reads "Podcast · Soon" otherwise.
- `arabic/podcast.html`: credit, a 1 to 50 episode picker, the player and the transcript. Open an episode directly with `podcast.html#ch26`.

## Files

- `arabic/data/podcast/podcast.json`: series details, credit, license and one entry per published episode.
- `arabic/data/podcast/transcripts/chN.json`: word timestamps for one episode (format in that folder's README).
- `arabic/podcast.js`: shared helpers plus the home and glossary additions. Loaded by `theme.js`.
- `arabic/podcast-player.js` and `arabic/podcast.html`: the episode page.

## Publishing an episode

1. Upload the audio to Podbean. Copy the direct audio (mp3) link and, optionally, the Podbean embed link and episode page link.
2. Add `data/podcast/transcripts/chN.json`.
3. In `podcast.json`, add an entry under `episodes` keyed `chN`, for example:

```json
"ch26": {
  "status": "published",
  "title": "Chapter 26",
  "duration": "12 min",
  "audioUrl": "https://.../episode.mp3",
  "embedUrl": null,
  "podbeanUrl": "https://....podbean.com/e/...",
  "transcript": "data/podcast/transcripts/ch26.json"
}
```

An episode counts as published only when `status` is `published` and it has at least one HTTPS link. Word highlighting needs `audioUrl`. With only `embedUrl` or `podbeanUrl`, the page shows the Podbean player or link and an unsynced transcript. `embedUrl` and `podbeanUrl` must be on podbean.com; other links are ignored.

## Credit and license

The creator is a teacher. The page says "Created by a teacher" until `series.credit.creatorName` is filled in. Fill in `creatorName`, `creatorRole`, `creatorUrl`, `license.name`, `license.url` and `sourceNote` as soon as they are known, and confirm the license actually permits reuse before launch. Treating the show as open source here is a working assumption, not a verified license.

## Not built yet

- A Podcast link in the pill nav or menu drawer.
- Per-account listening progress (position is saved on the device only).
- Anything that creates the transcript timestamps; that comes from your other tool.
