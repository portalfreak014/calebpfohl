import { readFile, writeFile } from 'node:fs/promises';

// Applies arabic/data/glossary-corrections.json to the build copy of the glossary Markdown
// (the committed book-derived files are never edited) and loads book-notes.js on the
// glossary and quiz pages. Problems are reported as warnings so the site still builds.
// Arabic vowel marks are ignored when matching entries.
const clean = value => String(value).replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/\s+/g, ' ').trim();
let corrections = [];
try {
  corrections = JSON.parse(await readFile('arabic/data/glossary-corrections.json', 'utf8')).corrections || [];
} catch (error) {
  console.warn('Glossary corrections unavailable:', error.message);
}

const byUnit = new Map();
for (const correction of corrections) {
  if (!byUnit.has(correction.unit)) byUnit.set(correction.unit, []);
  byUnit.get(correction.unit).push(correction);
}

for (const [unit, list] of byUnit) {
  const file = `arabic/data/glossary/unit${unit}-glossary.md`;
  let lines;
  try {
    lines = (await readFile(file, 'utf8')).split('\n');
  } catch (error) {
    console.warn(`Could not read ${file}:`, error.message);
    continue;
  }
  let chapter = null;
  lines = lines.map(line => {
    const heading = line.match(/^##\s+Chapter\s+(\d+)\s*$/i);
    if (heading) { chapter = Number(heading[1]); return line; }
    if (chapter === null || !/^\|.*\|\s*$/.test(line)) return line;
    const cells = line.split('|').slice(1, -1).map(cell => cell.trim());
    if (cells.length < 2) return line;
    const match = list.find(item => !item.applied && item.chapter === chapter && clean(item.arabic) === clean(cells[0]));
    if (!match) return line;
    if (clean(cells[1]) !== clean(match.book)) console.warn(`Book text differs for ${match.arabic}: found "${cells[1]}", expected "${match.book}"`);
    cells[1] = match.en;
    match.applied = true;
    return '| ' + cells.join(' | ') + ' |' + (line.endsWith('\r') ? '\r' : '');
  });
  await writeFile(file, lines.join('\n'));
}
for (const correction of corrections) {
  if (!correction.applied) console.warn(`Correction not applied (entry not found): unit ${correction.unit} ch ${correction.chapter} ${correction.arabic}`);
}

for (const page of ['arabic/glossary.html', 'arabic/quiz.html']) {
  try {
    let html = await readFile(page, 'utf8');
    if (!/book-notes\.js/.test(html) && /<\/body>/i.test(html)) {
      html = html.replace(/<\/body>/i, '<script src="book-notes.js" defer></script>\n</body>');
      await writeFile(page, html);
    }
  } catch (error) {
    console.warn(`Could not add book notes to ${page}:`, error.message);
  }
}
console.log(`Applied ${corrections.filter(item => item.applied).length} of ${corrections.length} glossary corrections.`);
