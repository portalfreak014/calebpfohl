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

  D.forEach(m => {
    if (m.pack) return; // question packs keep their own mix of questions
    m.mc = m.mc.filter(x => !REPEATS.has(x[0]));
  });

  // Fill-in-the-blank questions are converted to multiple choice in area-studies-packs.js.
  const hero = [...document.querySelectorAll('.hero p')].find(p => /fill in the blank/i.test(p.textContent));
  if (hero) hero.textContent = 'Fursa Briefs, quizzes and flashcards by module. All quizzes are multiple choice. Comprehension checks (M5, M8, M12) are not included.';
})();
