#!/usr/bin/env python3
"""Extract Arabic words and their audio from an Anki .apkg on your own computer.

Usage:  python3 anki-audio-extract.py MyDeck.apkg [--out audio-out] [--bitrate 40k]

Output (in --out):
  files/<id>.mp3     small mono MP3 per word (needs ffmpeg; otherwise the original file is copied)
  anki-index.json    small index: normalized Arabic -> audio file (this is the only file to share)

Export the deck from Anki with: File > Export > Anki Deck Package (.apkg), include media, and tick
"Support older Anki versions" so the deck uses the older format this script can read.
"""
import argparse, hashlib, html, json, re, shutil, sqlite3, subprocess, sys, tempfile, zipfile
from pathlib import Path

ARABIC = re.compile(r'[\u0600-\u06FF]')
DIACRITICS = re.compile(r'[\u064B-\u065F\u0670\u0640]')
SOUND = re.compile(r'\[sound:([^\]]+)\]')
TAGS = re.compile(r'<[^>]+>')


def norm(text):
    return re.sub(r'\s+', ' ', DIACRITICS.sub('', text)).strip()


def plain(field):
    return html.unescape(TAGS.sub(' ', SOUND.sub(' ', field))).replace('\xa0', ' ').strip()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('apkg')
    parser.add_argument('--out', default='audio-out')
    parser.add_argument('--bitrate', default='40k')
    args = parser.parse_args()

    archive = zipfile.ZipFile(args.apkg)
    names = set(archive.namelist())
    db_name = next((n for n in ('collection.anki21', 'collection.anki2') if n in names), None)
    if not db_name:
        sys.exit('Could not read this deck (new format). In Anki: File > Export, tick "Support older Anki versions", and export again.')

    work = Path(tempfile.mkdtemp())
    archive.extract(db_name, work)
    media_map = json.loads(archive.read('media').decode('utf-8')) if 'media' in names else {}
    number_for = {name: number for number, name in media_map.items()}

    out = Path(args.out)
    files_dir = out / 'files'
    files_dir.mkdir(parents=True, exist_ok=True)
    has_ffmpeg = shutil.which('ffmpeg') is not None
    if not has_ffmpeg:
        print('ffmpeg not found: copying original audio without compressing (install ffmpeg to shrink files).')

    db = sqlite3.connect(str(work / db_name))
    entries, seen, skipped = [], set(), 0
    for note_id, flds in db.execute('select id, flds from notes'):
        fields = flds.split('\x1f')
        sounds = [s for f in fields for s in SOUND.findall(f)]
        arabic = next((plain(f) for f in fields if ARABIC.search(plain(f))), '')
        if not sounds or not arabic:
            skipped += 1
            continue
        key = norm(arabic)
        sound = next((s for s in sounds if s in number_for), None)
        if not sound or key in seen:
            skipped += 1
            continue
        seen.add(key)
        digest = hashlib.sha1(key.encode('utf-8')).hexdigest()[:12]
        source = work / ('media-' + number_for[sound])
        with archive.open(number_for[sound]) as src, open(source, 'wb') as dst:
            shutil.copyfileobj(src, dst)
        target = files_dir / (digest + '.mp3')
        if has_ffmpeg:
            result = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(source), '-ac', '1', '-ar', '22050', '-b:a', args.bitrate, str(target)])
            if result.returncode != 0:
                skipped += 1
                continue
        else:
            target = files_dir / (digest + Path(sound).suffix.lower())
            shutil.copyfile(source, target)
        source.unlink()
        entries.append({'arabic': arabic, 'key': key, 'file': target.name, 'note': note_id})

    (out / 'anki-index.json').write_text(json.dumps({'entries': entries}, ensure_ascii=False, indent=1), encoding='utf-8')
    size = sum(p.stat().st_size for p in files_dir.iterdir()) / 1_000_000
    print(f'{len(entries)} words with audio, {skipped} notes skipped, audio folder {size:.1f} MB')
    for entry in entries[:5]:
        print('  sample:', entry['arabic'], '->', entry['file'])
    shutil.rmtree(work, ignore_errors=True)


if __name__ == '__main__':
    main()
