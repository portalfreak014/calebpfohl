import { loadManifest, getEpisode, isPublished, safeUrl, dataUrl, esc, chapterTotal, publishedChapters } from './podcast.js';
import { createMiniPlayer } from './mini-player.js';

const $ = id => document.getElementById(id);
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = {
  get(key) { try { return localStorage.getItem(key); } catch (error) { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch (error) {} }
};

let manifest = null;
let total = 50;
let current = null;
let audio = null;
let timed = [];
let active = -1;
let raf = 0;
let lastSave = 0;
let follow = true;

function chapterInfo(n) {
  try {
    const units = window.UnitsManifest;
    if (!units) return null;
    for (const id of units.listUnits()) {
      const unit = units.getUnit(id);
      const chapter = (unit.chapters || []).find(item => item.id === 'ch' + n);
      if (chapter) return { unitId: id, unitTitle: unit.title, chapterId: chapter.id, title: chapter.title, available: chapter.available };
    }
  } catch (error) {}
  return null;
}

function externalLink(url, label) {
  return `<a href='${esc(url)}' target='_blank' rel='noopener noreferrer'>${label}</a>`;
}

function httpLink(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : null;
  } catch (error) {
    return null;
  }
}

function renderCredit(series) {
  const credit = (series && series.credit) || {};
  const license = (series && series.license) || {};
  const who = credit.creatorName ? esc(credit.creatorName) : 'a teacher';
  const creatorUrl = safeUrl(credit.creatorUrl);
  const name = creatorUrl ? externalLink(creatorUrl, who) : who;
  const role = credit.creatorName && credit.creatorRole ? ', ' + esc(credit.creatorRole) : '';
  const parts = ['Created by ' + name + role + '.'];
  if (license.name) {
    const licenseUrl = safeUrl(license.url);
    parts.push('Licensed under ' + (licenseUrl ? externalLink(licenseUrl, esc(license.name)) : esc(license.name)) + '.');
  }
  if (license.text) parts.push(esc(license.text));
  if (credit.sourceNote) parts.push(esc(credit.sourceNote));
  const pdfs = (Array.isArray(credit.transcriptLinks) ? credit.transcriptLinks : [])
    .map(item => {
      const href = item && httpLink(item.url);
      return href && item.label ? externalLink(href, esc(item.label)) : '';
    })
    .filter(Boolean);
  if (pdfs.length) parts.push('Transcripts (PDF): ' + pdfs.join(' \u00b7 ') + '.');
  const show = safeUrl(series && series.podbeanShowUrl, 'podbean.com');
  parts.push(show ? 'Hosted on ' + externalLink(show, 'Podbean') + '.' : 'Hosted on Podbean.');
  $('credit').innerHTML = parts.join(' ');
}

function renderPicker(selected) {
  let html = '';
  for (let n = 1; n <= total; n++) {
    const live = isPublished(getEpisode(manifest, n));
    const here = n === selected;
    html += live
      ? `<a class='ep${here ? ' current' : ''}' href='#ch${n}'${here ? " aria-current='page'" : ''} aria-label='Chapter ${n} episode'>${n}</a>`
      : `<span class='ep soon${here ? ' current' : ''}' title='Chapter ${n}: coming soon' aria-label='Chapter ${n}, coming soon'>${n}</span>`;
  }
  $('picker').innerHTML = html;
}

function cleanWord(word) {
  if (!word || typeof word.text !== 'string') return null;
  const start = Number(word.start);
  const end = Number(word.end);
  return { text: word.text, start: word.start == null || !Number.isFinite(start) ? null : start, end: word.end == null || !Number.isFinite(end) ? null : end };
}

function normalize(data) {
  let lines = [];
  if (data && Array.isArray(data.lines)) {
    lines = data.lines.map(line => {
      let words = Array.isArray(line.words) ? line.words.map(cleanWord).filter(Boolean) : [];
      if (!words.length && typeof line.text === 'string') {
        words = line.text.split(/\s+/).filter(Boolean).map(text => ({ text, start: null, end: null }));
      }
      return { translation: typeof line.translation === 'string' ? line.translation : '', words };
    });
  } else if (data && Array.isArray(data.words)) {
    const groups = new Map();
    data.words.forEach((word, index) => {
      const clean = cleanWord(word);
      if (!clean) return;
      const key = Number.isInteger(word.line) ? word.line : Math.floor(index / 12);
      if (!groups.has(key)) groups.set(key, { translation: '', words: [] });
      groups.get(key).words.push(clean);
    });
    lines = [...groups.entries()].sort((a, b) => a[0] - b[0]).map(entry => entry[1]);
    if (Array.isArray(data.translations)) lines.forEach((line, index) => { line.translation = data.translations[index] || ''; });
  }
  return lines.filter(line => line.words.length);
}

function renderTranscript(box, lines) {
  box.innerHTML = lines.map(line =>
    `<p class='tline'><span class='twords' dir='rtl' lang='ar'>${line.words.map(word => `<span class='tw' data-t='${word.start == null ? '' : word.start}'>${esc(word.text)}</span>`).join(' ')}</span>${line.translation ? `<span class='ttrans'>${esc(line.translation)}</span>` : ''}</p>`
  ).join('');
  const elements = box.querySelectorAll('.tw');
  let k = 0;
  timed = [];
  lines.forEach(line => line.words.forEach(word => {
    const element = elements[k++];
    if (word.start != null) timed.push({ el: element, start: word.start, end: word.end });
  }));
  timed.sort((a, b) => a.start - b.start);
  box.onclick = event => {
    const element = event.target.closest('.tw');
    if (!element || !audio || element.dataset.t === '') return;
    audio.currentTime = Number(element.dataset.t);
    audio.play().catch(() => {});
  };
}

function findIndex(t) {
  let lo = 0, hi = timed.length - 1, found = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (timed[mid].start <= t) { found = mid; lo = mid + 1; } else hi = mid - 1;
  }
  if (found >= 0 && timed[found].end != null && t > timed[found].end + 0.6) return -1;
  return found;
}

function keepVisible(element) {
  const rect = element.getBoundingClientRect();
  if (rect.top < 90 || rect.bottom > innerHeight - 150) element.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
}

function setActive(index) {
  if (active >= 0 && timed[active]) timed[active].el.classList.remove('active');
  active = index;
  if (index >= 0 && timed[index]) {
    timed[index].el.classList.add('active');
    if (follow) keepVisible(timed[index].el);
  }
}

function update() {
  if (!audio || !timed.length) return;
  const index = findIndex(audio.currentTime);
  if (index !== active) setActive(index);
}

function tick() {
  update();
  if (audio && !audio.paused) raf = requestAnimationFrame(tick);
}

function teardown() {
  cancelAnimationFrame(raf);
  if (audio) audio.pause();
  audio = null;
  timed = [];
  active = -1;
}

async function loadTranscript(episode, n) {
  const box = $('transcript');
  const path = episode.transcript;
  if (typeof path !== 'string' || !/^[\w\-./]+\.json$/.test(path) || path.includes('..')) {
    box.innerHTML = "<p class='muted'>Transcript coming soon.</p>";
    return;
  }
  try {
    const response = await fetch(dataUrl(path), { cache: 'no-cache' });
    if (!response.ok) throw new Error('Transcript missing');
    const lines = normalize(await response.json());
    if (!lines.length) throw new Error('Transcript empty');
    if (current !== n) return;
    renderTranscript(box, lines);
    update();
  } catch (error) {
    if (current === n) box.innerHTML = "<p class='muted'>Transcript coming soon.</p>";
  }
}

function openEpisode(n) {
  teardown();
  current = n;
  renderPicker(n);
  const episode = getEpisode(manifest, n);
  const info = chapterInfo(n);
  const title = episode.title || (info && info.title) || 'Chapter ' + n;
  const where = info ? esc(info.unitTitle) + ' \u00b7 ' : '';
  const host = $('episode');
  if (!isPublished(episode)) {
    host.innerHTML = `<article class='card'><p class='eyebrow'>${where}Chapter ${n}</p><h2>${esc(title)}</h2><p class='muted'>This episode is coming soon.</p></article>`;
    return;
  }
  const audioUrl = safeUrl(episode.audioUrl);
  const embedUrl = safeUrl(episode.embedUrl, 'podbean.com');
  const pageUrl = safeUrl(episode.podbeanUrl, 'podbean.com');
  const english = store.get('uad-podcast-english') !== '0';
  let player = '';
  if (audioUrl) {
    player = `<div id='mini-slot'></div><div class='row'><label>Speed <select id='rate'><option value='0.75'>0.75x</option><option value='1' selected>1x</option><option value='1.25'>1.25x</option><option value='1.5'>1.5x</option></select></label><label class='check'><input type='checkbox' id='follow' checked> Auto-scroll</label><label class='check'><input type='checkbox' id='english'${english ? ' checked' : ''}> English</label></div>`;
  } else if (embedUrl) {
    player = `<iframe class='embed' src='${esc(embedUrl)}' title='Podbean player' loading='lazy' allow='autoplay' height='150'></iframe><p class='muted'>Word highlighting needs the direct audio file, so this transcript is not synced.</p>`;
  }
  const links = [];
  if (pageUrl) links.push(`<a class='btn' href='${esc(pageUrl)}' target='_blank' rel='noopener noreferrer'>Open on Podbean</a>`);
  if (info && info.available) links.push(`<a class='btn tonal' href='quiz.html?unit=${encodeURIComponent(info.unitId)}&chapter=${encodeURIComponent(info.chapterId)}'>Chapter quiz</a>`);
  host.innerHTML = `<article class='card'><p class='eyebrow'>${where}Chapter ${n}</p><h2>${esc(title)}</h2>${episode.duration ? `<p class='muted'>${esc(episode.duration)}</p>` : ''}${player}${links.length ? `<div class='row'>${links.join('')}</div>` : ''}<h3>Transcript</h3><div id='transcript' class='transcript${english ? '' : ' no-english'}'><p class='muted'>Loading transcript…</p></div></article>`;
  audio = null;
  const slot = $('mini-slot');
  if (audioUrl && slot) {
    audio = new Audio();
    audio.preload = 'metadata';
    audio.src = audioUrl;
    slot.replaceWith(createMiniPlayer(audio, 'Chapter ' + n + ' podcast'));
  }
  if (audio) {
    const key = 'uad-podcast-pos:ch' + n;
    follow = true;
    audio.addEventListener('play', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); });
    audio.addEventListener('pause', () => { cancelAnimationFrame(raf); update(); });
    audio.addEventListener('ended', () => { cancelAnimationFrame(raf); update(); store.set(key, '0'); });
    audio.addEventListener('seeked', update);
    audio.addEventListener('timeupdate', () => {
      if (audio.paused) update();
      const now = Date.now();
      if (now - lastSave > 5000) { lastSave = now; store.set(key, String(Math.floor(audio.currentTime))); }
    });
    audio.addEventListener('loadedmetadata', () => {
      const saved = Number(store.get(key));
      if (saved > 5 && audio.duration && saved < audio.duration - 5) audio.currentTime = saved;
    });
    $('rate').addEventListener('change', event => { audio.playbackRate = Number(event.target.value); });
    $('follow').addEventListener('change', event => { follow = event.target.checked; });
    $('english').addEventListener('change', event => {
      store.set('uad-podcast-english', event.target.checked ? '1' : '0');
      $('transcript').classList.toggle('no-english', !event.target.checked);
    });
  }
  loadTranscript(episode, n);
}

function route() {
  const match = /^#ch(\d+)$/.exec(location.hash);
  const n = match ? Number(match[1]) : 0;
  if (n < 1 || n > total) {
    teardown();
    current = null;
    renderPicker(null);
    $('episode').innerHTML = publishedChapters(manifest).length
      ? "<p class='card muted'>Choose a chapter above to start listening.</p>"
      : "<p class='card muted'>Episodes are coming soon.</p>";
    return;
  }
  openEpisode(n);
}

(async () => {
  try {
    manifest = await loadManifest();
  } catch (error) {
    console.warn('Podcast data could not be loaded.', error);
    $('episode').innerHTML = "<p class='card muted'>Podcast data could not be loaded. Please try again later.</p>";
    return;
  }
  total = chapterTotal(manifest);
  const series = manifest.series || {};
  if (series.title) $('series-title').textContent = series.title;
  if (series.description) $('series-desc').textContent = series.description;
  renderCredit(series);
  route();
  addEventListener('hashchange', route);
})();
