(() => {
  'use strict';
  if (window.__bookNotes) return;
  window.__bookNotes = true;
  // Vowel marks are ignored so entries match however the glossary spells them.
  const clean = value => String(value || '').replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/\s+/g, ' ').trim();
  const keyOf = (unit, chapter, arabic) => unit + '|' + chapter + '|' + clean(arabic);
  const notes = new Map();
  let counter = 0;

  const style = document.createElement('style');
  style.textContent = `
    .book-note-btn {position:relative;display:inline-grid;place-items:center;width:24px;height:24px;margin:0 0 0 8px;padding:0;border:1px solid var(--outline-variant,var(--ov,#cac4d0));border-radius:50%;background:transparent;color:var(--primary,var(--p,#6750a4));font:italic 700 .8rem/1 Georgia,'Times New Roman',serif;vertical-align:middle;cursor:pointer;}
    .book-note-btn::after {content:'';position:absolute;inset:-10px;}
    .book-note-btn:hover,.book-note-btn[aria-expanded=true] {background:var(--primary-container,var(--pc,#e9ddff));color:var(--on-primary-container,var(--opc,#21005d));}
    .book-note-btn:focus-visible {outline:3px solid var(--primary,var(--p,#6750a4));outline-offset:3px;}
    .book-note {display:block;margin:8px 0 2px;padding:10px 12px;border:1px solid var(--outline-variant,var(--ov,#cac4d0));border-radius:12px;background:var(--surface-container,var(--surface-low,var(--sl,#f7f2fa)));color:var(--text,var(--on-surface,var(--ink,#1c1b1f)));font:400 .78rem/1.5 'Noto Sans',system-ui,sans-serif;text-align:left;direction:ltr;}
    .book-note[hidden] {display:none;}
    .book-note-title {margin:0 0 6px;color:var(--muted,var(--variant,var(--v,#49454f)));font-size:.68rem;font-weight:800;letter-spacing:.07em;text-transform:uppercase;}
    .book-note dl {display:grid;grid-template-columns:auto minmax(0,1fr);gap:3px 12px;margin:0;}
    .book-note dt {color:var(--muted,var(--variant,var(--v,#49454f)));font-weight:700;}
    .book-note dd {margin:0;overflow-wrap:anywhere;}
    .book-note a {color:var(--primary,var(--p,#6750a4));}
    #book-note-wrap {margin-top:10px;}
    #book-note-wrap .book-note-btn {margin:0;}
  `;
  document.head.append(style);

  function makeNote(entry, id) {
    const box = document.createElement('div');
    box.className = 'book-note';
    box.id = id;
    box.hidden = true;
    box.setAttribute('role', 'note');
    const title = document.createElement('p');
    title.className = 'book-note-title';
    title.textContent = 'Book note';
    const list = document.createElement('dl');
    const row = (label, valueNode) => {
      const dt = document.createElement('dt');
      dt.textContent = label;
      const dd = document.createElement('dd');
      dd.append(valueNode);
      list.append(dt, dd);
    };
    const text = value => document.createTextNode(value);
    row('In the book', text(entry.book));
    row('Shown here', text(entry.en));
    if (entry.note) row('Why', text(entry.note));
    if (entry.sources && entry.sources.length) {
      const frag = document.createDocumentFragment();
      entry.sources.forEach((source, index) => {
        if (index) frag.append(text(' \u00b7 '));
        if (/^https?:\/\//.test(source.url || '')) {
          const link = document.createElement('a');
          link.href = source.url;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.textContent = source.label;
          frag.append(link);
        } else frag.append(text(source.label));
      });
      row('Sources', frag);
    }
    if (entry.reportedBy) row('Reported by', text(entry.reportedBy));
    box.append(title, list);
    return box;
  }

  function makeButton(entry, noteId) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'book-note-btn';
    button.textContent = 'i';
    button.title = 'Book note';
    button.setAttribute('aria-label', 'Book note: the textbook says "' + entry.book + '"');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', noteId);
    button.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      const box = document.getElementById(noteId);
      if (!box) return;
      const open = box.hidden;
      box.hidden = !open;
      button.setAttribute('aria-expanded', String(open));
    });
    return button;
  }

  function ownText(cell) {
    return [...cell.childNodes].filter(node => node.nodeType === 3).map(node => node.textContent).join('');
  }

  function unitOf(section) {
    const unitSection = section.parentElement && section.parentElement.closest('section[id^="unit-"]');
    if (unitSection) return Number(unitSection.id.replace('unit-', ''));
    const active = document.querySelector('.unit-tab.active');
    return active ? Number(active.dataset.unit) : NaN;
  }

  function decorateGlossary(content) {
    content.querySelectorAll('section.chapter h4.chapter-title').forEach(heading => {
      const match = heading.textContent.trim().match(/^Chapter\s+(\d+)$/i);
      if (!match) return;
      const section = heading.closest('section.chapter');
      const unit = unitOf(section);
      section.querySelectorAll('tbody tr').forEach(row => {
        if (row.dataset.bookNote) return;
        const arabic = row.querySelector('td.arabic');
        const english = row.querySelector('td:not(.arabic)');
        if (!arabic || !english) return;
        row.dataset.bookNote = '1';
        const entry = notes.get(keyOf(unit, Number(match[1]), ownText(arabic)));
        if (!entry) return;
        // If the build step has not already swapped in the corrected meaning, do it here.
        const textNode = [...english.childNodes].find(node => node.nodeType === 3 && clean(node.textContent));
        if (textNode && clean(textNode.textContent) === clean(entry.book)) textNode.textContent = entry.en;
        const id = 'book-note-' + (++counter);
        english.append(makeButton(entry, id), makeNote(entry, id));
      });
    });
  }

  function quizEntry() {
    if (typeof state === 'undefined' || typeof unit === 'undefined') return null;
    const question = state.questions && state.questions[state.index];
    if (!question) return null;
    const unitNumber = Number(String(unit).replace(/\D/g, ''));
    const chapterNumber = Number(String(question.chapterId || state.chapterId || '').replace(/\D/g, ''));
    return { entry: notes.get(keyOf(unitNumber, chapterNumber, question.arabic)), id: question.id || question.arabic };
  }

  function syncQuiz() {
    const feedback = document.getElementById('feedback');
    if (!feedback) return;
    const existing = document.getElementById('book-note-wrap');
    const found = feedback.classList.contains('show') ? quizEntry() : null;
    if (!found || !found.entry) { if (existing) existing.remove(); return; }
    if (existing && existing.dataset.qid === String(found.id)) return;
    if (existing) existing.remove();
    const wrap = document.createElement('div');
    wrap.id = 'book-note-wrap';
    wrap.dataset.qid = String(found.id);
    const noteId = 'book-note-' + (++counter);
    wrap.append(makeButton(found.entry, noteId), makeNote(found.entry, noteId));
    feedback.after(wrap);
  }

  function init() {
    const content = document.getElementById('content');
    if (content && document.getElementById('unit-tabs')) {
      let queued = false;
      const run = () => { queued = false; decorateGlossary(content); };
      new MutationObserver(() => { if (!queued) { queued = true; requestAnimationFrame(run); } }).observe(content, { childList: true, subtree: true });
      decorateGlossary(content);
    }
    const feedback = document.getElementById('feedback');
    if (feedback && document.getElementById('prompt')) {
      new MutationObserver(syncQuiz).observe(feedback, { attributes: true, attributeFilter: ['class'], childList: true });
      syncQuiz();
    }
  }

  fetch('data/glossary-corrections.json', { cache: 'no-cache' })
    .then(response => response.ok ? response.json() : { corrections: [] })
    .then(data => {
      (data.corrections || []).forEach(entry => notes.set(keyOf(entry.unit, entry.chapter, entry.arabic), entry));
      console.info('[book-notes] loaded ' + notes.size + ' correction(s)');
      if (notes.size) init();
    })
    .catch(error => console.warn('[book-notes] could not load corrections:', error));
})();
