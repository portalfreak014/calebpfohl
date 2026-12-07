import { readFile, writeFile } from 'node:fs/promises';

// Loads area-studies-options.js right after the question bank on the Area Studies pages.
const tag = '<script src="area-studies-data.js"></script>';
for (const page of ['arabic/area-studies.html', 'arabic/area-studies-quiz.html']) {
  try {
    let html = await readFile(page, 'utf8');
    if (html.includes('area-studies-options.js')) continue;
    if (!html.includes(tag)) { console.warn(`Question bank tag not found in ${page}; options not added.`); continue; }
    html = html.replace(tag, tag + '\n  <script src="area-studies-options.js"></script>');
    await writeFile(page, html);
  } catch (error) {
    console.warn(`Could not add Area Studies options to ${page}:`, error.message);
  }
}
console.log('Prepared Area Studies options.');
