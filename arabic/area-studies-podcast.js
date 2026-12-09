(() => {
  'use strict';
  const mods = document.getElementById('mods');
  if (!mods) return;

  // Podcast files in arabic/audio/. Key = module number in lowercase, plus 'overall'.
  const FILES = {
    overall: 'Arab_Youth_Between_Tradition_and_AI.m4a',
    m1: 'How_Classrooms_and_Facebook_Sparked_Arab_Revolutions.m4a',
    m2: 'Arab_Regional_Traditions_Exam_Guide.m4a',
    m3: 'Arab_Demographics_Women_s_Rights_and_Migration.m4a',
    m4: 'How_Arabs_Mix_Fusha_Dialects_and_Arabizi.m4a',
    m6: 'How_Borders_and_Oil_Shaped_Arab_Geopolitics.m4a',
    m7: 'How_Arab_Chokepoints_Dictate_Global_Trade.m4a',
    m9: 'Arab_Science_from_Algebra_to_AI.m4a',
    m10: 'From_Gulf_Oil_to_Vision_2030.m4a',
    m11: 'From_Pan-Arabism_to_Fragile_Republics.m4a'
  };
  const src = key => FILES[key] ? 'audio/' + encodeURIComponent(FILES[key]) : '';
  // Scripts: put a text file per podcast in arabic/audio/scripts/ named m1.txt, m2.txt ... m11.txt, overall.txt (.md also works).
  const scriptUrls = key => ['audio/scripts/' + key + '.txt', 'audio/scripts/' + key + '.md'];
  const keyOf = n => String(n || '').trim().toLowerCase();
  const DEFAULT_VOLUME = 0.7;

  const style = document.createElement('style');
  style.textContent = `
    .pod-row{display:flex;align-items:center;flex-wrap:wrap;gap:0 12px;box-sizing:border-box;min-height:64px;margin:0 0 14px;padding:12px 14px;border-radius:15px;background:var(--pc,#e9ddff);color:var(--opc,#21005d);}
    .pod-row .material-symbols-rounded{font-size:22px;}
    .pod-btn{display:inline-grid;place-items:center;flex:none;width:40px;height:40px;padding:0;border:0;border-radius:50%;background:var(--p,#6750a4);color:#fff;box-shadow:0 2px 6px rgb(0 0 0 / .28);}
    html[data-theme=dark] .pod-btn{color:#381e72;}
    .pod-btn:hover{filter:brightness(1.08);}
    .pod-body{display:grid;flex:1 1 0;min-width:0;}
    .pod-body > *{grid-area:1 / 1;align-self:center;min-width:0;}
    .pod-info b{display:block;font-size:.92rem;}
    .pod-info small{display:block;margin-top:2px;font-size:.76rem;opacity:.85;}
    .pod-info{transition:opacity .28s ease,transform .28s ease,visibility 0s 0s;}
    .pod-row.open .pod-info{opacity:0;transform:translateY(-6px);visibility:hidden;pointer-events:none;transition:opacity .28s ease,transform .28s ease,visibility 0s .28s;}
    .pod-ctl{display:grid;gap:0;opacity:0;transform:translateY(6px);visibility:hidden;pointer-events:none;transition:opacity .28s ease,transform .28s ease,visibility 0s .28s;}
    .pod-row.open .pod-ctl{opacity:1;transform:none;visibility:visible;pointer-events:auto;transition:opacity .28s ease .08s,transform .28s ease .08s,visibility 0s 0s;}
    .pod-line{display:flex;align-items:center;gap:8px;min-width:0;}
    .pod-time{flex:none;min-width:30px;font-size:.7rem;font-variant-numeric:tabular-nums;opacity:.9;}
    .pod-time.r{text-align:right;}
    .pod-track{position:relative;flex:1 1 0;min-width:0;height:20px;}
    .pod-bar,.pod-buf,.pod-prog{position:absolute;left:0;top:50%;height:4px;margin-top:-2px;border-radius:2px;pointer-events:none;}
    .pod-bar{width:100%;background:currentColor;opacity:.2;}
    .pod-buf{width:0;background:currentColor;opacity:.38;}
    .pod-prog{width:0;background:var(--p,#6750a4);}
    .pod-range{position:absolute;inset:0;z-index:1;width:100%;height:20px;margin:0;background:transparent;cursor:pointer;-webkit-appearance:none;appearance:none;}
    .pod-range::-webkit-slider-runnable-track{height:20px;background:transparent;}
    .pod-range::-moz-range-track{height:20px;background:transparent;}
    .pod-range::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;margin-top:3px;border:0;border-radius:50%;background:var(--p,#6750a4);box-shadow:0 0 0 2px var(--pc,#e9ddff);}
    .pod-range::-moz-range-thumb{width:14px;height:14px;border:0;border-radius:50%;background:var(--p,#6750a4);box-shadow:0 0 0 2px var(--pc,#e9ddff);}
    .pod-volgrp{display:flex;align-items:center;flex:0 1 auto;gap:2px;max-width:0;overflow:hidden;opacity:0;visibility:hidden;transition:max-width .28s ease,opacity .2s ease,visibility 0s .28s;}
    .pod-row.open .pod-volgrp{max-width:170px;opacity:1;visibility:visible;margin-right:2px;transition:max-width .28s ease,opacity .28s ease .08s,visibility 0s 0s;}
    .pod-mute{display:grid;place-items:center;flex:none;width:28px;height:28px;padding:0;border:0;border-radius:50%;background:transparent;color:inherit;}
    .pod-mute .material-symbols-rounded{font-size:20px;}
    .pod-vol{flex:0 0 clamp(52px,15vw,104px);width:clamp(52px,15vw,104px);}
    @media (max-width:440px){.pod-vol{display:none;}}
    .pod-script-btn{display:grid;place-items:center;flex:none;width:36px;height:36px;padding:0;border:0;border-radius:50%;background:transparent;color:inherit;opacity:.9;}
    .pod-script-btn:hover,.pod-mute:hover{background:rgb(127 127 127 / .22);}
    .pod-script-btn[aria-expanded=true]{background:rgb(127 127 127 / .28);}
    .pod-script{display:grid;flex:0 0 100%;grid-template-rows:0fr;transition:grid-template-rows .3s ease;}
    .pod-script.on{grid-template-rows:1fr;}
    .pod-script-in{min-height:0;overflow:hidden;}
    .pod-script-txt{box-sizing:border-box;max-height:220px;margin-top:12px;padding-top:10px;border-top:1px solid rgb(127 127 127 / .35);overflow:auto;font-size:.85rem;line-height:1.55;white-space:pre-wrap;user-select:text;-webkit-user-select:text;}
    .pod-msg{position:fixed;left:50%;bottom:120px;z-index:90;max-width:calc(100vw - 32px);padding:10px 16px;border-radius:14px;background:var(--ink,#1c1b1f);color:var(--s,#fffbfe);font-size:.85rem;font-weight:600;transform:translateX(-50%);opacity:0;pointer-events:none;transition:opacity .2s ease;}
    .pod-msg.on{opacity:1;}
    @media (prefers-reduced-motion:reduce){.pod-info,.pod-ctl,.pod-volgrp,.pod-row.open .pod-info,.pod-row.open .pod-ctl,.pod-row.open .pod-volgrp,.pod-script{transition:none !important;}}
  `;
  document.head.append(style);

  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const icon = name => { const s = el('span', 'material-symbols-rounded', name); s.setAttribute('aria-hidden', 'true'); return s; };
  const fmt = s => (!isFinite(s) || s < 0) ? '0:00' : Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');

  const audio = new Audio();
  audio.preload = 'none';
  let vol = NaN;
  try { vol = parseFloat(localStorage.getItem('fursa-pod-vol')); } catch (e) {}
  if (!(vol >= 0 && vol <= 1)) vol = DEFAULT_VOLUME;
  audio.volume = vol;
  let current = null;
  const rows = new Set();

  const msg = el('div', 'pod-msg');
  msg.setAttribute('role', 'status');
  document.body.append(msg);
  let msgTimer = 0;
  const say = text => { msg.textContent = text; msg.classList.add('on'); clearTimeout(msgTimer); msgTimer = setTimeout(() => msg.classList.remove('on'), 3500); };

  function refresh() {
    // Drop rows only after they have been on the page and then removed (a brand new row is not attached yet).
    rows.forEach(r => { if (r.el.isConnected) r.seen = true; else if (r.seen) rows.delete(r); });
    const d = audio.duration, ok = isFinite(d) && d > 0, t = audio.currentTime;
    rows.forEach(r => {
      const mine = r.key === current;
      const playing = mine && !audio.paused;
      r.el.classList.toggle('open', mine);
      r.icon.textContent = playing ? 'pause' : 'play_arrow';
      r.btn.setAttribute('aria-label', (playing ? 'Pause ' : 'Play ') + r.label);
      const level = audio.muted ? 0 : audio.volume;
      const lv = Math.round(level * 100);
      if (!r.volDrag) r.vol.input.value = lv;
      r.vol.prog.style.width = (r.volDrag ? r.vol.input.value : lv) + '%';
      r.muteIcon.textContent = level === 0 ? 'volume_off' : level < 0.5 ? 'volume_down' : 'volume_up';
      if (!mine) return;
      r.cur.textContent = fmt(t);
      r.dur.textContent = ok ? fmt(d) : '0:00';
      const pct = ok ? Math.min(100, t / d * 100) : 0;
      if (!r.drag) r.scrub.input.value = Math.round(pct * 10);
      r.scrub.prog.style.width = (r.drag ? r.scrub.input.value / 10 : pct) + '%';
      let end = 0;
      const b = audio.buffered;
      for (let i = 0; i < b.length; i++) { if (b.start(i) <= t + 0.5 && b.end(i) >= t) { end = b.end(i); break; } }
      r.scrub.buf.style.width = (ok ? Math.min(100, end / d * 100) : 0) + '%';
    });
  }
  ['timeupdate', 'durationchange', 'loadedmetadata', 'progress', 'seeked', 'volumechange', 'play', 'pause', 'ended', 'emptied'].forEach(type => audio.addEventListener(type, refresh));
  audio.addEventListener('error', () => { say('That podcast could not be played.'); current = null; refresh(); });

  function stop() {
    audio.pause();
    current = null;
    audio.removeAttribute('src');
    audio.load();
    refresh();
  }

  function toggle(key) {
    if (current === key) { if (audio.paused) audio.play().catch(() => {}); else audio.pause(); return; }
    const url = src(key);
    if (!url) { say('That podcast has not been added yet.'); return; }
    current = key;
    audio.src = url;
    audio.play().catch(() => {});
    refresh();
  }

  function makeTrack(max) {
    const wrap = el('div', 'pod-track');
    const buf = el('div', 'pod-buf'), prog = el('div', 'pod-prog');
    const input = document.createElement('input');
    input.type = 'range'; input.className = 'pod-range'; input.min = 0; input.max = max; input.step = 1; input.value = 0;
    wrap.append(el('div', 'pod-bar'), buf, prog, input);
    return { wrap, buf, prog, input };
  }

  const scriptCache = {};
  async function loadScript(key) {
    if (scriptCache[key]) return scriptCache[key];
    for (const url of scriptUrls(key)) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        if (/html/i.test(res.headers.get('content-type') || '')) continue;
        const text = (await res.text()).trim();
        if (text) { scriptCache[key] = text; return text; }
      } catch (e) {}
    }
    return null;
  }

  function row(key, label, title, sub) {
    const r = { key, label, drag: false, volDrag: false, seen: false };
    r.el = el('div', 'pod-row');

    r.btn = el('button', 'pod-btn');
    r.btn.type = 'button';
    r.btn.title = 'Podcast: ' + label;
    r.icon = icon('play_arrow');
    r.btn.append(r.icon);
    r.btn.addEventListener('click', e => { e.stopPropagation(); toggle(key); });

    const info = el('div', 'pod-info');
    info.append(el('b', '', title), el('small', '', sub));

    const ctl = el('div', 'pod-ctl');
    const line1 = el('div', 'pod-line');
    r.cur = el('span', 'pod-time', '0:00');
    r.dur = el('span', 'pod-time r', '0:00');
    r.scrub = makeTrack(1000);
    r.scrub.input.setAttribute('aria-label', 'Seek');
    r.scrub.input.addEventListener('pointerdown', () => { r.drag = true; });
    ['pointerup', 'pointercancel', 'change', 'blur'].forEach(type => r.scrub.input.addEventListener(type, () => { r.drag = false; refresh(); }));
    r.scrub.input.addEventListener('input', () => {
      const d = audio.duration;
      if (isFinite(d) && d > 0) audio.currentTime = r.scrub.input.value / 1000 * d;
      refresh();
    });
    line1.append(r.cur, r.scrub.wrap, r.dur);
    ctl.append(line1);

    const body = el('div', 'pod-body');
    body.append(info, ctl);

    // Volume sits between the scrubber and the script button.
    const volGrp = el('div', 'pod-volgrp');
    r.mute = el('button', 'pod-mute');
    r.mute.type = 'button';
    r.mute.setAttribute('aria-label', 'Mute');
    r.muteIcon = icon('volume_up');
    r.mute.append(r.muteIcon);
    r.mute.addEventListener('click', () => { audio.muted = !audio.muted; });
    r.vol = makeTrack(100);
    r.vol.buf.remove();
    r.vol.wrap.classList.add('pod-vol');
    r.vol.input.setAttribute('aria-label', 'Volume');
    r.vol.input.addEventListener('pointerdown', () => { r.volDrag = true; });
    ['pointerup', 'pointercancel', 'change', 'blur'].forEach(type => r.vol.input.addEventListener(type, () => { r.volDrag = false; refresh(); }));
    r.vol.input.addEventListener('input', () => {
      const v = Math.min(1, Math.max(0, Number(r.vol.input.value) / 100));
      audio.muted = false;
      audio.volume = v;
      try { localStorage.setItem('fursa-pod-vol', String(v)); } catch (e) {}
      refresh();
    });
    volGrp.append(r.mute, r.vol.wrap);

    r.scriptBtn = el('button', 'pod-script-btn');
    r.scriptBtn.type = 'button';
    r.scriptBtn.title = 'Script';
    r.scriptBtn.setAttribute('aria-label', 'Show script');
    r.scriptBtn.setAttribute('aria-expanded', 'false');
    r.scriptBtn.append(icon('description'));

    const panel = el('div', 'pod-script');
    const inner = el('div', 'pod-script-in');
    const txt = el('div', 'pod-script-txt');
    inner.append(txt);
    panel.append(inner);
    r.scriptBtn.addEventListener('click', async () => {
      const open = !panel.classList.contains('on');
      r.scriptBtn.setAttribute('aria-expanded', String(open));
      r.scriptBtn.setAttribute('aria-label', open ? 'Hide script' : 'Show script');
      if (!open) { panel.classList.remove('on'); return; }
      if (!txt.textContent) txt.textContent = 'Loading script...';
      panel.classList.add('on');
      const text = await loadScript(key);
      txt.textContent = text || 'The script for this podcast has not been added yet.';
    });

    r.el.append(r.btn, body, volGrp, r.scriptBtn, panel);
    rows.add(r);
    refresh();
    return r.el;
  }

  mods.before(row('overall', 'the overall Area Studies podcast', 'Overall podcast', 'One discussion covering all the Area Studies modules.'));
  refresh();

  // Inside each brief popup: the podcast pill sits at the top and turns into a mini player when played.
  // Closing the popup stops its podcast.
  new MutationObserver(list => {
    list.forEach(rec => {
      rec.removedNodes.forEach(node => {
        if (!(node instanceof HTMLElement) || !node.classList.contains('lm-back')) return;
        if (node.dataset.podKey && current === node.dataset.podKey) stop();
      });
      rec.addedNodes.forEach(node => {
        if (!(node instanceof HTMLElement) || !node.classList.contains('lm-back')) return;
        const card = node.querySelector('.lm-card');
        const body = node.querySelector('.lm-body');
        if (!card || !body || body.querySelector('.pod-row')) return;
        const n = (card.getAttribute('aria-label') || '').split(' ')[0];
        if (!/^M\d+$/i.test(n)) return;
        node.dataset.podKey = keyOf(n);
        body.prepend(row(keyOf(n), n + ' podcast', 'Listen to the ' + n + ' podcast', 'A short discussion of this module.'));
        refresh();
      });
    });
  }).observe(document.body, { childList: true });
})();
