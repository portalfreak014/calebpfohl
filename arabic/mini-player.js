// Mini audio player (same look and controls as the Area Studies podcast pill): play/pause, current time,
// scrubber with buffer, total time, mute and volume. Works on any HTMLAudioElement, so transcript syncing keeps working.
const STYLE = `
  .mp{display:flex;align-items:center;gap:12px;box-sizing:border-box;min-height:64px;margin:14px 0 6px;padding:12px 14px;border-radius:15px;background:var(--primary-container,var(--pc,#e9ddff));color:var(--on-primary-container,var(--opc,#21005d));}
  .mp .material-symbols-rounded{font-size:22px;}
  .mp-btn{display:inline-grid;place-items:center;flex:none;width:40px;height:40px;padding:0;border:0;border-radius:50%;background:var(--primary,var(--p,#6750a4));color:var(--on-primary,#fff);box-shadow:0 2px 6px rgb(0 0 0 / .28);cursor:pointer;}
  html[data-theme=dark] .mp-btn{color:#381e72;}
  .mp-btn:hover{filter:brightness(1.08);}
  .mp-line{display:flex;align-items:center;flex:1 1 0;gap:8px;min-width:0;}
  .mp-time{flex:none;min-width:30px;font-size:.7rem;font-variant-numeric:tabular-nums;opacity:.9;}
  .mp-time.r{text-align:right;}
  .mp-track{position:relative;flex:1 1 0;min-width:0;height:20px;}
  .mp-bar,.mp-buf,.mp-prog{position:absolute;left:0;top:50%;height:4px;margin-top:-2px;border-radius:2px;pointer-events:none;}
  .mp-bar{width:100%;background:currentColor;opacity:.2;}
  .mp-buf{width:0;background:currentColor;opacity:.38;}
  .mp-prog{width:0;background:var(--primary,var(--p,#6750a4));}
  .mp-range{position:absolute;inset:0;z-index:1;width:100%;height:20px;margin:0;background:transparent;cursor:pointer;-webkit-appearance:none;appearance:none;}
  .mp-range::-webkit-slider-runnable-track{height:20px;background:transparent;}
  .mp-range::-moz-range-track{height:20px;background:transparent;}
  .mp-range::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;margin-top:3px;border:0;border-radius:50%;background:var(--primary,var(--p,#6750a4));box-shadow:0 0 0 2px var(--primary-container,var(--pc,#e9ddff));}
  .mp-range::-moz-range-thumb{width:14px;height:14px;border:0;border-radius:50%;background:var(--primary,var(--p,#6750a4));box-shadow:0 0 0 2px var(--primary-container,var(--pc,#e9ddff));}
  .mp-volgrp{display:flex;align-items:center;flex:0 1 auto;gap:2px;}
  .mp-mute{display:grid;place-items:center;flex:none;width:28px;height:28px;padding:0;border:0;border-radius:50%;background:transparent;color:inherit;cursor:pointer;}
  .mp-mute:hover{background:rgb(127 127 127 / .22);}
  .mp-mute .material-symbols-rounded{font-size:20px;}
  .mp-vol{flex:0 0 clamp(52px,15vw,104px);width:clamp(52px,15vw,104px);}
  @media (max-width:440px){.mp-vol{display:none;}}
  .mp-btn:focus-visible,.mp-mute:focus-visible,.mp-range:focus-visible{outline:3px solid var(--primary,var(--p,#6750a4));outline-offset:3px;}
`;

const DEFAULT_VOLUME = 0.7;
const VOLUME_KEY = 'fursa-pod-vol';
const fmt = s => (!isFinite(s) || s < 0) ? '0:00' : Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
const icon = name => { const s = el('span', 'material-symbols-rounded', name); s.setAttribute('aria-hidden', 'true'); return s; };

function makeTrack(max) {
  const wrap = el('div', 'mp-track');
  const buf = el('div', 'mp-buf'), prog = el('div', 'mp-prog');
  const input = document.createElement('input');
  input.type = 'range'; input.className = 'mp-range'; input.min = 0; input.max = max; input.step = 1; input.value = 0;
  wrap.append(el('div', 'mp-bar'), buf, prog, input);
  return { wrap, buf, prog, input };
}

export function createMiniPlayer(audio, label) {
  if (!document.getElementById('mini-player-styles')) {
    const style = document.createElement('style');
    style.id = 'mini-player-styles';
    style.textContent = STYLE;
    document.head.append(style);
  }

  let vol = NaN;
  try { vol = parseFloat(localStorage.getItem(VOLUME_KEY)); } catch (e) {}
  if (!(vol >= 0 && vol <= 1)) vol = DEFAULT_VOLUME;
  audio.volume = vol;

  const root = el('div', 'mp');
  root.setAttribute('role', 'group');
  root.setAttribute('aria-label', label + ' player');

  const btn = el('button', 'mp-btn');
  btn.type = 'button';
  const playIcon = icon('play_arrow');
  btn.append(playIcon);
  btn.addEventListener('click', () => { if (audio.paused) audio.play().catch(() => {}); else audio.pause(); });

  const line = el('div', 'mp-line');
  const cur = el('span', 'mp-time', '0:00');
  const dur = el('span', 'mp-time r', '0:00');
  const scrub = makeTrack(1000);
  scrub.input.setAttribute('aria-label', 'Seek');
  let drag = false, volDrag = false;
  scrub.input.addEventListener('pointerdown', () => { drag = true; });
  ['pointerup', 'pointercancel', 'change', 'blur'].forEach(type => scrub.input.addEventListener(type, () => { drag = false; refresh(); }));
  scrub.input.addEventListener('input', () => {
    const d = audio.duration;
    if (isFinite(d) && d > 0) audio.currentTime = scrub.input.value / 1000 * d;
    refresh();
  });
  line.append(cur, scrub.wrap, dur);

  const volGrp = el('div', 'mp-volgrp');
  const mute = el('button', 'mp-mute');
  mute.type = 'button';
  mute.setAttribute('aria-label', 'Mute');
  const muteIcon = icon('volume_up');
  mute.append(muteIcon);
  mute.addEventListener('click', () => { audio.muted = !audio.muted; });
  const volume = makeTrack(100);
  volume.buf.remove();
  volume.wrap.classList.add('mp-vol');
  volume.input.setAttribute('aria-label', 'Volume');
  volume.input.addEventListener('pointerdown', () => { volDrag = true; });
  ['pointerup', 'pointercancel', 'change', 'blur'].forEach(type => volume.input.addEventListener(type, () => { volDrag = false; refresh(); }));
  volume.input.addEventListener('input', () => {
    const v = Math.min(1, Math.max(0, Number(volume.input.value) / 100));
    audio.muted = false;
    audio.volume = v;
    try { localStorage.setItem(VOLUME_KEY, String(v)); } catch (e) {}
    refresh();
  });
  volGrp.append(mute, volume.wrap);

  root.append(btn, line, volGrp);

  function refresh() {
    const d = audio.duration, ok = isFinite(d) && d > 0, t = audio.currentTime, playing = !audio.paused;
    playIcon.textContent = playing ? 'pause' : 'play_arrow';
    btn.setAttribute('aria-label', (playing ? 'Pause ' : 'Play ') + label);
    cur.textContent = fmt(t);
    dur.textContent = ok ? fmt(d) : '0:00';
    const pct = ok ? Math.min(100, t / d * 100) : 0;
    if (!drag) scrub.input.value = Math.round(pct * 10);
    scrub.prog.style.width = (drag ? scrub.input.value / 10 : pct) + '%';
    let end = 0;
    const b = audio.buffered;
    for (let i = 0; i < b.length; i++) { if (b.start(i) <= t + 0.5 && b.end(i) >= t) { end = b.end(i); break; } }
    scrub.buf.style.width = (ok ? Math.min(100, end / d * 100) : 0) + '%';
    const level = audio.muted ? 0 : audio.volume;
    const lv = Math.round(level * 100);
    if (!volDrag) volume.input.value = lv;
    volume.prog.style.width = (volDrag ? volume.input.value : lv) + '%';
    muteIcon.textContent = level === 0 ? 'volume_off' : level < 0.5 ? 'volume_down' : 'volume_up';
  }
  ['timeupdate', 'durationchange', 'loadedmetadata', 'progress', 'seeked', 'volumechange', 'play', 'pause', 'ended', 'emptied'].forEach(type => audio.addEventListener(type, refresh));
  refresh();
  return root;
}
