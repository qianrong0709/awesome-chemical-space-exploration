/* Run: node scripts/check_site.cjs — no network, packages or test fixtures. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const core = require(path.join(root, 'assets/catalog-core.js'));
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'data/papers.json'), 'utf8'));
const state = { query: '', category: '', year: '', reading: '', tag: '', savedOnly: false, sort: 'year-desc' };
const filter = (changes = {}, saved = new Set()) => core.filterPapers(catalog.papers, { ...state, ...changes }, saved);
assert.equal(filter().length, 8);
assert.deepEqual(filter({ category: 'target_conditioning', year: '2026' }).map(p => p.short_name), ['ConGen']);
assert.deepEqual(filter({ query: 'PROTEIN contrastive' }).map(p => p.short_name), ['ConGen']);
assert.equal(filter({ query: '10.1039/d0sc06805e' })[0].short_name, 'MolPAL');
assert.equal(filter({ tag: 'chemical-language-model' }).length, 2);
assert.equal(filter({ reading: 'metadata_only' })[0].id, 'CS-0004');
assert.equal(filter({ category: 'space_foundations' }).length, 0);
assert.equal(filter({ year: '2020' }).length, 0);
assert.deepEqual(filter({ savedOnly: true }, new Set(['CS-0003'])).map(p => p.short_name), ['MolPAL']);
assert.equal(filter({ sort: 'year-asc' })[0].year, 2018);
const matrix = core.counts(catalog.papers, Object.keys(catalog.categories), Array.from({ length: 9 }, (_, i) => 2018 + i));
assert.equal(Object.values(matrix).flatMap(Object.values).reduce((a, b) => a + b, 0), catalog.papers.length);
assert.equal(matrix.generation_navigation[2026], 1);
const csv = core.toCSV(filter({ year: '2026' }), catalog.categories);
assert.ok(csv.startsWith('\ufeff'));
assert.equal(csv.split('\r\n').length, 4); // Header + two records + final newline.
assert.ok(csv.includes('10.1002/minf.70038'));
assert.ok(!csv.includes('10.1039/d0sc06805e'));
const escaped = core.toCSV([{ ...catalog.papers[0], title: '=1+1', relevance_note: 'a,"b"' }], catalog.categories);
assert.ok(escaped.includes('"\'=1+1"'));
assert.ok(escaped.includes('"a,""b"""'));
const pages = { 'index.html': ['home', 'hero-stats'], 'map.html': ['map', 'heatmap'], 'papers.html': ['papers', 'paper-grid'], 'about.html': ['about', 'method'] };
for (const [filename, [pageName, mainId]] of Object.entries(pages)) {
  const html = fs.readFileSync(path.join(root, filename), 'utf8');
  assert.ok(html.includes('data-page="' + pageName + '"'), 'Missing page identity: ' + filename);
  assert.ok(html.includes('id="' + mainId + '"'), 'Missing page content: ' + filename);
  const active = Array.from(html.matchAll(/<a[^>]*aria-current="page"[^>]*>/g));
  assert.equal(active.length, 1, 'One current navigation link per page');
  const ids = Array.from(html.matchAll(/\bid="([^"]+)"/g), m => m[1]);
  assert.equal(ids.length, new Set(ids).size, 'Unique IDs: ' + filename);
  for (const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
    if (match[1].startsWith('data:')) continue;
    const target = new URL(match[1].replace(/&amp;/g, '&'), 'http://local.test/' + filename);
    assert.equal(target.origin, 'http://local.test', 'No automatically loaded remote resources');
    assert.ok(fs.existsSync(path.join(root, decodeURIComponent(target.pathname))), 'Missing local asset: ' + match[1]);
  }
  assert.equal(html.includes('src="assets/hero.js?v=20261203-2"'), pageName === 'home', 'Only home loads globe');
  if (pageName !== 'home') assert.ok(!html.includes('id="home"'), 'Home content is not hidden in subpages');
}
console.log('OK: catalogue operations, four static pages, native links, page identity and local assets.');
