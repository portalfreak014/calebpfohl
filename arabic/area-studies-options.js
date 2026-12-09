(() => {
  'use strict';
  // Quiz page only: no credits/disclaimer footer for now (footer.js only fills elements that still exist).
  if (/area-studies-quiz/.test(location.pathname)) document.querySelectorAll('[data-study-footer]').forEach(host => host.remove());
  // Module list page: Learn pills, study-guide popup and its Arabic word lists.
  if (document.getElementById('mods')) {
    import('./area-studies-learn.js').catch(() => {});
    import('./area-studies-words.js').catch(() => {});
  }

  const D = window.AS2;
  if (!Array.isArray(D) || window.__as2Options) return;
  window.__as2Options = true;

  const KEY = 'as2-fill';
  const readFill = () => { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } };
  const fillOn = readFill();

  // Multiple-choice questions that repeat a fact asked elsewhere (same module or another module).
  const REPEATS = new Set([
    'In what year was Al Jazeera launched?',
    'Which country is part of the Maghreb?',
    'Which is a major Arabic dialect group?',
    'Which route do ships take to bypass Suez and Bab el-Mandeb?',
    'Which chokepoint is at the southern end of the Red Sea?',
    'The Strait of Hormuz is described as the world\'s most important what?',
    'Which Saudi project plans a linear city called The Line?',
    'Which Gulf approach is common in diversifying away from oil?'
  ]);

  const escapeRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  D.forEach(m => {
    if (m.pack) return; // question packs keep their own mix of true/false and fill-in questions
    m.mc = m.mc.filter(x => !REPEATS.has(x[0]));
    if (fillOn) {
      // With fill-in on, drop any multiple-choice question that asks about a fill-in answer:
      // the fill-in answer (or an accepted variant) appears as a whole word in its question or correct answer.
      const patterns = [];
      m.fb.forEach(x => {
        new Set([x[1]].concat(x[2] || [])).forEach(a => {
          const term = String(a).trim().toLowerCase();
          if (term.length >= 3 || /^\d+$/.test(term)) patterns.push(new RegExp('(^|[^a-z0-9])' + escapeRe(term) + '($|[^a-z0-9])'));
        });
      });
      m.mc = m.mc.filter(x => {
        const text = (String(x[0]) + ' ' + String(x[1])).toLowerCase();
        return !patterns.some(p => p.test(text));
      });
    } else {
      m.fb = [];
    }
  });

  const hero = [...document.querySelectorAll('.hero p')].find(p => /fill in the blank/i.test(p.textContent));
  const general = document.querySelector('.general');
  if (!hero || !general) return;

  hero.textContent = 'Fursa Briefs, quizzes and flashcards by module. Quizzes are multiple choice by default; you can add fill-in-the-blank questions in the quiz box. Comprehension checks (M5, M8, M12) are not included.';

  const style = document.createElement('style');
  style.textContent = '.as2-fill{display:flex;align-items:center;justify-content:center;gap:12px;margin:4px auto 16px;padding:0;max-width:100%;color:var(--ink,#1c1b1f);font-size:.88rem;font-weight:700;text-align:left;cursor:pointer;}.as2-fill input{width:20px;height:20px;margin:0;accent-color:var(--p,#6750a4);flex-shrink:0;cursor:pointer;}.as2-fill small{display:block;margin-top:1px;color:var(--v,#49454f);font-size:.74rem;font-weight:500;}';
  document.head.append(style);

  const label = document.createElement('label');
  label.className = 'as2-fill';
  const box = document.createElement('input');
  box.type = 'checkbox';
  box.checked = fillOn;
  const text = document.createElement('span');
  text.textContent = 'Include fill-in-the-blank questions';
  const hint = document.createElement('small');
  hint.textContent = 'Off by default. Changes the question counts.';
  text.append(hint);
  label.append(box, text);
  box.addEventListener('change', () => {
    try { localStorage.setItem(KEY, box.checked ? '1' : '0'); } catch (e) {}
    location.reload();
  });
  // Tucked inside the quiz/flashcards box, just above the start buttons.
  const acts = document.getElementById('gen-acts');
  if (acts && general.contains(acts)) acts.before(label);
  else general.append(label);
})();
