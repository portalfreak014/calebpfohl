# Podcast transcripts

One JSON file per episode, named after the chapter: `ch1.json`, `ch2.json`, ... `ch50.json`.
See `arabic/docs/features/podcast.md` for how to publish an episode.

## Format

Times are in seconds from the start of the audio. `translation` is optional.

```json
{
  "schemaVersion": 1,
  "episode": "ch26",
  "language": "ar",
  "lines": [
    {
      "translation": "Hello, everyone.",
      "words": [
        { "text": "مرحبا", "start": 0.52, "end": 0.98 },
        { "text": "بكم", "start": 1.02, "end": 1.40 }
      ]
    }
  ]
}
```

A flat list is also accepted: `"words": [{ "text": "...", "start": 0.5, "end": 0.9, "line": 0 }]`.
Words with the same `line` number are grouped into one line; without `line`, every 12 words start a new line.
Words that have no `start`/`end` still show in the transcript but are not highlighted.
