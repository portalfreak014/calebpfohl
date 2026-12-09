(() => {
  'use strict';
  const mods = document.getElementById('mods');
  if (!mods) return;

  // Podcast audio lives in arabic/audio/briefs/. Name each file after its module id:
  //   m1.mp3, m2.mp3, m3.mp3, m4.mp3, m6.mp3, m7.mp3, m9.mp3, m10.mp3, m11.mp3 and overall.mp3
  const src = key => 'audio/briefs/' + key + '.mp3';
  const core = () => window.AS2_CORE || window.AS2 || [];

  const style = document.createElement('style');
  style.textContent = `
    .pod-btn{display:inline-grid;place-items:center;flex:none;width:40px;height:40px;padding:0;border:0;border-radius:50%;background:var(--p,#6750a4);color:#fff;box-shadow:0 2px 6px rgb(0 0 0 / .28);}
    html[data-theme=dark] .pod-btn{color:#381e72;}
    .pod-btn:hover{filter:brightness(1.08);}
    .pod-btn.playing{outline:3px solid var(--pc,#e9ddff);outline-offset:2px;}
    .mod .pod-btn{position:absolute;top:12px;right:112px;}
    .mod > span:nth-child(2){padding-right:158px !important;}
    .pod-row{display:flex;align-items:center;gap:12px;margin:0 0 14px;padding:12px 14px;border-radius:15px;background:var(--pc,#e9ddff);color:var(--opc,#21005d);}
    .pod-row b{display:block;font-size:.92rem;}
    .pod-row small{display:block;margin-top:2px;font-size:.76rem;opacity:.85;}
    .pod-msg{position:fixed;left:50%;bottom:120px;z-index:90;max-width:calc(100vw - 32px);padding:10px 16px;border-radius:14px;background:var(--ink,#1c1b1f);color:var(--s,#fffbfe);font-size:.85rem;font-weight:600;transform:translateX(-50%);opacity:0;pointer-events:none;transition:opacity .2s ease;}
    .pod-msg.on{opacity:1;}
  `;
  document.head.append(style);

  const audio = new Audio();
  audio.preload = 'none';
  let current = null;
  const btns = new Set();

  const msg = document.createElement('div');
  msg.className = 'pod-msg';
  msg.setAttribute('role', 'status');
  document.body.append(msg);
  let msgTimer = 0;
  const say = text => { msg.textContent = text; msg.classList.add('on'); clearTimeout(msgTimer); msgTimer = setTimeout(() => msg.classList.remove('on'), 3500); };

  function sync() {
    btns.forEach(b => { if (!b.isConnected) btns.delete(b); });
    btns.forEach(b => {
      const on = b.dataset.key === current && !audio.paused;
      b.classList.toggle('playing', on);
      b.setAttribute('aria-label', (on ? 'Pause ' : 'Play ') + b.dataset.label);
      b.firstChild.textContent = on ? 'pause' : 'play_arrow';
    });
  }
  ['play', 'pause', 'ended'].forEach(type => audio.addEventListener(type, sync));
  audio.addEventListener('error', () => { say('That podcast has not been added yet.'); current = null; sync(); });

  function toggle(key) {
    if (current === key) { if (audio.paused) audio.play().catch(() => {}); else audio.pause(); return; }
    current = key;
    audio.src = src(key);
    audio.play().catch(() => {});
    sync();
  }

  function makeBtn(key, label) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pod-btn';
    b.dataset.key = key;
    b.dataset.label = label;
    b.title = 'Podcast: ' + label;
    const icon = document.createElement('span');
    icon.className = 'material-symbols-rounded';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = 'play_arrow';
    b.append(icon);
    b.addEventListener('click', e => { e.stopPropagation(); toggle(key); });
    btns.add(b);
    sync();
    return b;
  }

  function row(key, label, title, sub) {
    const r = document.createElement('div');
    r.className = 'pod-row';
    const text = document.createElement('div');
    const b = document.createElement('b');
    b.textContent = title;
    const s = document.createElement('small');
    s.textContent = sub;
    text.append(b, s);
    r.append(makeBtn(key, label), text);
    return r;
  }

  mods.before(row('overall', 'the overall Area Studies podcast', 'Overall podcast', 'One discussion covering all the Area Studies modules.'));

  function decorate() {
    mods.querySelectorAll('.mod').forEach(card => {
      if (card.querySelector('.pod-btn')) return;
      const num = card.querySelector('.num');
      const n = num ? num.textContent.trim() : '';
      const m = core().find(x => x.n === n);
      if (!m) return;
      card.append(makeBtn(m.id, n + ' podcast'));
    });
  }
  new MutationObserver(decorate).observe(mods, { childList: true });
  decorate();

  // Inside each brief: a podcast row at the top.
  new MutationObserver(list => {
    list.forEach(rec => rec.addedNodes.forEach(node => {
      if (!(node instanceof HTMLElement) || !node.classList.contains('lm-back')) return;
      const card = node.querySelector('.lm-card');
      const body = node.querySelector('.lm-body');
      if (!card || !body || body.querySelector('.pod-row')) return;
      const n = (card.getAttribute('aria-label') || '').split(' ')[0];
      const m = core().find(x => x.n === n);
      if (!m) return;
      body.prepend(row(m.id, n + ' podcast', 'Listen to the ' + n + ' podcast', 'A short discussion of this module.'));
    }));
  }).observe(document.body, { childList: true });
})();
