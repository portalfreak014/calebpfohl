(() => {
  const quizzes = document.getElementById('chapter-quizzes');
  if (!quizzes || !window.UnitsManifest || document.getElementById('chapter-flashcards')) return;
  const anchor = document.getElementById('area-studies-group')?.closest('section') || quizzes;
  const style = document.createElement('style');
  style.textContent = `
    #chapter-flashcards .flashcard-units {display:grid;gap:8px;}
    #chapter-flashcards .flashcard-units details {border:1px solid var(--ov);border-radius:16px;}
    #chapter-flashcards .flashcard-units summary {cursor:pointer;padding:12px 14px;font-size:.9rem;font-weight:700;}
    #chapter-flashcards .flashcard-chips {display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 12px;}
    #chapter-flashcards .flashcard-chip {display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 12px;border:1px solid var(--ov);border-radius:999px;background:var(--sl);color:var(--ink);text-decoration:none;font-size:.78rem;font-weight:600;}
    #chapter-flashcards a.flashcard-chip:hover {background:var(--pc);color:var(--opc);}
    #chapter-flashcards .flashcard-chip[aria-disabled=true] {opacity:.45;cursor:default;}
    #chapter-flashcards .flashcard-all {font-size:.8rem;color:var(--p);white-space:nowrap;}
    #chapter-flashcards .flashcard-all-row {margin:0 0 10px;text-align:right;}
  `;
  document.head.append(style);
  const section = document.createElement('section');
  section.id = 'chapter-flashcards';
  section.className = 'section';
  section.setAttribute('aria-labelledby', 'chapter-flashcards-title');
  section.innerHTML = '<details class="grp"><summary><span class="uicon material-symbols-rounded" aria-hidden="true">style</span><span><span class="utitle" id="chapter-flashcards-title">Flashcards</span><span class="umeta">Pick a unit, then a chapter</span></span><span class="material-symbols-rounded chev" aria-hidden="true">expand_more</span></summary><div class="grp-body"><p class="flashcard-all-row"><a class="flashcard-all" href="flashcards.html">All sets</a></p><div class="flashcard-units"></div></div></details>';
  const list = section.querySelector('.flashcard-units');
  for (const unitId of window.UnitsManifest.listUnits()) {
    const unit = window.UnitsManifest.getUnit(unitId);
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = unit.title;
    details.append(summary);
    const chips = document.createElement('div');
    chips.className = 'flashcard-chips';
    for (const chapter of unit.chapters) {
      const chip = document.createElement(chapter.available ? 'a' : 'span');
      chip.className = 'flashcard-chip';
      chip.textContent = 'Ch ' + chapter.number;
      const label = unit.title + ', ' + chapter.title + (chapter.available ? ' flashcards' : ' — coming soon');
      chip.setAttribute('aria-label', label);
      chip.title = label;
      if (chapter.available) chip.href = 'flashcards.html?' + new URLSearchParams({unit:unitId, chapter:chapter.id});
      else chip.setAttribute('aria-disabled', 'true');
      chips.append(chip);
    }
    details.append(chips);
    list.append(details);
  }
  anchor.after(section);
})();
