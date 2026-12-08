// Shared podcast helpers, plus the home-page Podcast section and glossary chapter chips.
// Loaded by theme.js on every page and imported by podcast-player.js. Does nothing on other pages.
const BASE = new URL('./', import.meta.url);
const MANIFEST_URL = new URL('data/podcast/podcast.json', BASE).href;
let manifestPromise = null;

export function loadManifest() {
  if (!manifestPromise) {
    manifestPromise = fetch(MANIFEST_URL, { cache: 'no-cache' })
      .then(response => {
        if (!response.ok) throw new Error('Podcast data unavailable');
        return response.json();
      })
      .catch(error => { manifestPromise = null; throw error; });
  }
  return manifestPromise;
}

export const dataUrl = path => new URL(path, BASE).href;
export const episodeKey = n => 'ch' + n;
export const episodeHref = n => new URL('podcast.html#' + episodeKey(n), BASE).href;

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '\u0022': '&quot;', '\u0027': '&#39;' };
export const esc = value => String(value).replace(/[&<>\u0022\u0027]/g, c => ESC[c]);

export function safeUrl(value, hostSuffix) {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value, BASE);
    if (url.protocol !== 'https:') return null;
    if (hostSuffix && !(url.hostname === hostSuffix || url.hostname.endsWith('.' + hostSuffix))) return null;
    return url.href;
  } catch (error) {
    return null;
  }
}

export function chapterTotal(manifest) {
  return (manifest && manifest.series && Number(manifest.series.chapterCount)) || 50;
}

export function getEpisode(manifest, n) {
  const raw = manifest && manifest.episodes && manifest.episodes[episodeKey(n)];
  return Object.assign({ id: episodeKey(n), chapter: n, status: 'planned' }, raw || {});
}

export function isPublished(episode) {
  return episode.status === 'published' &&
    !!(safeUrl(episode.audioUrl) || safeUrl(episode.embedUrl, 'podbean.com') || safeUrl(episode.podbeanUrl, 'podbean.com'));
}

export function publishedChapters(manifest) {
  const out = [];
  for (let n = 1; n <= chapterTotal(manifest); n++) {
    if (isPublished(getEpisode(manifest, n))) out.push(n);
  }
  return out;
}

function addHomeSection(manifest) {
  if (document.getElementById('podcast-group')) return;
  const area = document.getElementById('area-studies-group');
  const anchor = area && area.closest('section');
  if (!anchor) return;
  const total = chapterTotal(manifest);
  const live = publishedChapters(manifest);
  const rows = live.map(n => {
    const episode = getEpisode(manifest, n);
    return `<a class='chapter' href='${esc(episodeHref(n))}'><span class='num'>${n}</span><span><span class='ctitle'>${esc(episode.title || 'Chapter ' + n)}</span><span class='cmeta'>${esc(episode.duration || 'Podcast episode')}</span></span><span class='status'>Listen</span></a>`;
  }).join('');
  const body = live.length
    ? rows + `<a class='chapter' href='${esc(new URL('podcast.html', BASE).href)}'><span class='num material-symbols-rounded' aria-hidden='true'>podcasts</span><span><span class='ctitle'>All episodes</span><span class='cmeta'>Credit and transcripts</span></span><span class='status'>Open</span></a>`
    : `<div class='chapter disabled' aria-disabled='true'><span class='num material-symbols-rounded' aria-hidden='true'>schedule</span><span><span class='ctitle'>Chapter podcast</span><span class='cmeta'>One short episode per chapter</span></span><span class='pill'>Soon</span></div>`;
  const section = document.createElement('section');
  section.className = 'section';
  section.id = 'podcast';
  section.innerHTML = `<details class='grp' id='podcast-group'><summary><span class='uicon material-symbols-rounded' aria-hidden='true'>podcasts</span><span><span class='utitle'>Podcast</span><span class='umeta'>${live.length ? live.length + ' of ' + total + ' episodes' : 'Coming soon'}</span></span><span class='material-symbols-rounded chev' aria-hidden='true'>expand_more</span></summary><div class='chapters'>${body}</div></details>`;
  anchor.after(section);
}

function addGlossaryChips(manifest) {
  const content = document.getElementById('content');
  if (!content) return;
  const style = document.createElement('style');
  style.textContent = '.podcast-chip{display:inline-flex;align-items:center;gap:4px;margin-inline-start:10px;padding:3px 10px;border:1px solid var(--outline-variant,#cac4d0);border-radius:999px;color:var(--primary,#6750a4);font-size:.72rem;font-weight:700;line-height:1.4;text-decoration:none;vertical-align:middle;}a.podcast-chip:hover{background:var(--primary-container,#e9ddff);}.podcast-chip-soon{opacity:.6;color:var(--muted,#49454f);}.podcast-chip .material-symbols-rounded{font-size:16px;}.podcast-chip:focus-visible{outline:3px solid var(--primary,#6750a4);outline-offset:2px;}';
  document.head.append(style);
  const process = () => {
    content.querySelectorAll('.chapter-title:not([data-podcast])').forEach(title => {
      title.setAttribute('data-podcast', '1');
      const match = /^Chapter\s+(\d+)$/i.exec(title.textContent.trim());
      if (!match) return;
      const n = Number(match[1]);
      const live = isPublished(getEpisode(manifest, n));
      const chip = document.createElement(live ? 'a' : 'span');
      chip.className = live ? 'podcast-chip' : 'podcast-chip podcast-chip-soon';
      if (live) {
        chip.href = episodeHref(n);
        chip.setAttribute('aria-label', 'Listen to the podcast episode for Chapter ' + n);
      }
      chip.innerHTML = `<span class='material-symbols-rounded' aria-hidden='true'>podcasts</span>${live ? 'Podcast' : 'Podcast · Soon'}`;
      title.append(chip);
    });
  };
  process();
  new MutationObserver(process).observe(content, { childList: true, subtree: true });
}

async function enhance() {
  const page = (location.pathname.split('/').pop() || 'arabic').replace(/\.html$/, '');
  const onHome = page === 'arabic';
  const onGlossary = page === 'glossary';
  if (!onHome && !onGlossary) return;
  let manifest = null;
  try { manifest = await loadManifest(); } catch (error) { console.warn('Podcast data could not be loaded.', error); }
  if (onHome) addHomeSection(manifest || {});
  if (onGlossary) addGlossaryChips(manifest || {});
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', enhance, { once: true });
else enhance();
