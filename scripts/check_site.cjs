/* Run: node scripts/check_site.cjs — no network, packages or test fixtures. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const core = require(path.join(root, 'assets/catalog-core.js'));
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'data/papers.json'), 'utf8'));
const state = { query: '', category: '', year: '', reading: '', tag: '', savedOnly: false, sort: 'year-desc' };
const filter = (changes = {}, saved = new Set()) => core.filterPapers(catalog.papers, { ...state, ...changes }, saved);
assert.equal(filter().length, catalog.papers.length);
assert.deepEqual(filter({ query: 'MolCRAFT', category: 'target_conditioning', year: '2024' }).map(p => p.short_name), ['MolCRAFT']);
assert.deepEqual(filter({ query: '10.1002/minf.70038' }).map(p => p.short_name), ['ConGen']);
assert.equal(filter({ query: '10.1039/d0sc06805e' })[0].short_name, 'MolPAL');
assert.deepEqual(filter({ query: 'arxiv:2205.07249' }).map(p => p.short_name), ['Pocket2Mol']);
assert.ok(filter({ query: 'Sergey Sosnin' }).some(p => p.short_name === 'Visual navigation · Sosnin'));
assert.equal(filter({ reading: 'metadata_only' })[0].id, 'CS-0004');
assert.equal(filter({ year: '2020' }).length, 0);
assert.deepEqual(filter({ savedOnly: true }, new Set(['CS-0003'])).map(p => p.short_name), ['MolPAL']);
assert.equal(filter({ sort: 'year-asc' })[0].year, 2018);
const matrix = core.counts(catalog.papers, Object.keys(catalog.categories), Array.from({ length: 9 }, (_, i) => 2018 + i));
assert.equal(Object.values(matrix).flatMap(Object.values).reduce((a, b) => a + b, 0), catalog.papers.length);
const csv = core.toCSV(filter({ year: '2018' }), catalog.categories);
assert.ok(csv.startsWith('\ufeff'));
assert.equal(csv.split('\r\n').length, 3); // Header + Chemical VAE + final newline.
assert.ok(csv.includes('10.1021/acscentsci.7b00572'));
assert.ok(!csv.includes('10.1039/d0sc06805e'));
assert.equal(core.sourceURL(catalog.papers.find(p => p.short_name === 'MolCRAFT')), 'https://proceedings.mlr.press/v235/qu24a.html');
assert.equal(core.sourceURL(catalog.papers.find(p => p.short_name === 'ConGen')), 'https://doi.org/10.1002/minf.70038');
const preprint = catalog.papers.find(p => p.short_name === 'SpaceGFN');
assert.equal(preprint.publication_status, 'preprint');
assert.ok(core.toCSV([preprint], catalog.categories).includes('preprint'));
for (const paper of catalog.papers) {
  assert.ok(paper.translations.en.relevance_note && paper.translations.en.reading_question, 'Complete English notes: ' + paper.id);
}
const englishCSV = core.toCSV([catalog.papers[0]], { representation_latent: 'Representations and latent spaces' }, 'en');
assert.ok(englishCSV.includes('Publication year'));
assert.ok(englishCSV.includes(catalog.papers[0].translations.en.relevance_note));
assert.ok(!/[\u4e00-\u9fff]/.test(englishCSV), 'English CSV has no Chinese interface text');
assert.deepEqual(filter({ query: 'invalid decoding' }).filter(p => p.id === 'CS-0001').map(p => p.id), ['CS-0001']);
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
    if (target.origin !== 'http://local.test') {
      assert.equal(target.href, 'https://github.com/qianrong0709/awesome-chemical-space-exploration', 'Only the explicit repository link is external');
      continue;
    }
    assert.ok(fs.existsSync(path.join(root, decodeURIComponent(target.pathname))), 'Missing local asset: ' + match[1]);
  }
  assert.equal(html.includes('src="assets/hero.js?v=20261203-4"'), pageName === 'home', 'Only home loads globe');
  if (pageName !== 'home') assert.ok(!html.includes('id="home"'), 'Home content is not hidden in subpages');
}
console.log('OK: catalogue operations, four static pages, native links, page identity and local assets.');
