(() => {
  const quizzes = document.getElementById('chapter-quizzes');
  if (!quizzes || !window.UnitsManifest || document.getElementById('chapter-flashcards')) return;

  const style = document.createElement('style');
  style.textContent = `
    /* Direction selector, chapter quizzes and flashcards share one tinted panel; Area Studies sits apart below a muted line. */
    .practice-group {display:flex;flex-direction:column;gap:16px;margin-top:34px;padding:16px;border:1px solid var(--ov);border-radius:28px;background:var(--sl);}
    .practice-group > .section {margin-top:0;}
    .practice-tag {display:flex;align-items:center;gap:8px;margin:0;color:var(--v);font-size:.72rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;}
    .practice-tag::after {content:'';flex:1;height:1px;background:var(--ov);}
    .muted-divider {display:flex;align-items:center;gap:12px;margin:30px 4px 0;color:var(--v);opacity:.7;font-size:.7rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;}
    .muted-divider::before,.muted-divider::after {content:'';flex:1;height:1px;background:var(--ov);}
    .muted-divider + .section {margin-top:22px;}

    #chapter-flashcards .flashcard-all {display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;margin:0 0 12px;padding:0 18px;border-radius:999px;background:var(--pc);color:var(--opc);font-size:.84rem;font-weight:800;text-decoration:none;}
    #chapter-flashcards .flashcard-all:hover {filter:brightness(.96);}
    #chapter-flashcards .flashcard-all .material-symbols-rounded {font-size:20px;}
    #chapter-flashcards .flashcard-units {display:grid;gap:10px;}
    #chapter-flashcards .fc-unit {border:1px solid var(--ov);border-radius:20px;background:var(--s);overflow:hidden;}
    #chapter-flashcards .fc-unit summary {display:grid;grid-template-columns:40px minmax(0,1fr) auto;align-items:center;gap:12px;min-height:64px;padding:11px 14px;cursor:pointer;list-style:none;}
    #chapter-flashcards .fc-unit summary::-webkit-details-marker {display:none;}
    #chapter-flashcards .fc-unit[open] summary {background:var(--sl);}
    #chapter-flashcards .fc-badge {display:grid;place-items:center;width:40px;height:40px;border-radius:14px;background:var(--pc);color:var(--opc);font-weight:800;}
    #chapter-flashcards .fc-title {display:block;font-size:.92rem;font-weight:800;}
    #chapter-flashcards .fc-meta {display:block;margin-top:2px;color:var(--v);font-size:.76rem;}
    #chapter-flashcards .fc-unit .chev {color:var(--v);transition:transform .2s ease;}
    #chapter-flashcards .fc-unit[open] .chev {transform:rotate(180deg);}
    #chapter-flashcards .fc-unit.is-soon .fc-badge {background:var(--sh);color:var(--v);}
    #chapter-flashcards .fc-unit.is-soon summary {opacity:.7;}
    #chapter-flashcards .flashcard-chips {display:grid;grid-template-columns:repeat(auto-fill,minmax(66px,1fr));gap:8px;padding:12px 14px 14px;}
    #chapter-flashcards .flashcard-chip {display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-height:60px;border-radius:18px;background:var(--pc);color:var(--opc);text-decoration:none;transition:transform .15s ease,box-shadow .15s ease;}
    #chapter-flashcards .flashcard-chip small {font-size:.58rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;opacity:.7;}
    #chapter-flashcards .flashcard-chip b {font-size:1.2rem;line-height:1.1;}
    #chapter-flashcards a.flashcard-chip:hover {transform:translateY(-2px);box-shadow:0 4px 10px rgb(0 0 0 / .16);}
    #chapter-flashcards .flashcard-chip[aria-disabled=true] {background:var(--sh);color:var(--v);opacity:.55;cursor:default;}
    @media(prefers-reduced-motion:reduce) {#chapter-flashcards .flashcard-chip,#chapter-flashcards .fc-unit .chev {transition:none;}#chapter-flashcards a.flashcard-chip:hover {transform:none;}}
  `;
  document.head.append(style);

  const section = document.createElement('section');
  section.id = 'chapter-flashcards';
  section.className = 'section';
  section.setAttribute('aria-labelledby', 'chapter-flashcards-title');
  section.innerHTML = '<details class="grp"><summary><span class="uicon material-symbols-rounded" aria-hidden="true">style</span><span><span class="utitle" id="chapter-flashcards-title">Flashcards</span><span class="umeta">Pick a unit, then a chapter</span></span><span class="material-symbols-rounded chev" aria-hidden="true">expand_more</span></summary><div class="grp-body"><a class="flashcard-all" href="flashcards.html"><span class="material-symbols-rounded" aria-hidden="true">grid_view</span>Browse all sets</a><div class="flashcard-units"></div></div></details>';
  const list = section.querySelector('.flashcard-units');

  for (const unitId of window.UnitsManifest.listUnits()) {
    const unit = window.UnitsManifest.getUnit(unitId);
    const ready = unit.chapters.filter(chapter => chapter.available).length;
    const details = document.createElement('details');
    details.className = 'fc-unit' + (ready ? '' : ' is-soon');
    const summary = document.createElement('summary');
    const badge = document.createElement('span');
    badge.className = 'fc-badge';
    badge.textContent = unitId.replace('unit', '');
    const text = document.createElement('span');
    const title = document.createElement('span');
    title.className = 'fc-title';
    title.textContent = unit.title;
    const meta = document.createElement('span');
    meta.className = 'fc-meta';
    meta.textContent = ready ? ready + (ready === 1 ? ' chapter' : ' chapters') + ' ready' : 'Coming soon';
    text.append(title, meta);
    const chev = document.createElement('span');
    chev.className = 'material-symbols-rounded chev';
    chev.setAttribute('aria-hidden', 'true');
    chev.textContent = 'expand_more';
    summary.append(badge, text, chev);
    details.append(summary);

    const chips = document.createElement('div');
    chips.className = 'flashcard-chips';
    for (const chapter of unit.chapters) {
      const chip = document.createElement(chapter.available ? 'a' : 'span');
      chip.className = 'flashcard-chip';
      const tag = document.createElement('small');
      tag.textContent = 'Ch';
      const num = document.createElement('b');
      num.textContent = chapter.number;
      chip.append(tag, num);
      const label = unit.title + ', ' + chapter.title + (chapter.available ? ' flashcards' : ' \u2014 coming soon');
      chip.setAttribute('aria-label', label);
      chip.title = label;
      if (chapter.available) chip.href = 'flashcards.html?' + new URLSearchParams({unit:unitId, chapter:chapter.id});
      else chip.setAttribute('aria-disabled', 'true');
      chips.append(chip);
    }
    details.append(chips);
    list.append(details);
  }

  // Flashcards go directly under Chapter Quizzes.
  quizzes.after(section);

  // One panel for the direction selector, quizzes and flashcards; a muted line, then Area Studies.
  const direction = document.querySelector('.mode')?.closest('section');
  const area = document.getElementById('area-studies-group')?.closest('section');
  const icpt = document.getElementById('icpt-202');
  if (direction && direction !== quizzes) {
    const group = document.createElement('div');
    group.className = 'practice-group';
    const tag = document.createElement('p');
    tag.className = 'practice-tag';
    tag.textContent = 'Arabic \u21c4 English practice';
    direction.before(group);
    group.append(tag, direction, quizzes, section);
    // ICPT 202 vocabulary set sits at the bottom of the same panel, under Flashcards.
    if (icpt) group.append(icpt);
  } else if (icpt) {
    section.after(icpt);
  }
  if (area) {
    const divider = document.createElement('div');
    divider.className = 'muted-divider';
    divider.setAttribute('role', 'separator');
    divider.textContent = 'More study tools';
    area.before(divider);
  }
})();
