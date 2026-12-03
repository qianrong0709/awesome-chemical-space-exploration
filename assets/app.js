(function () {
  'use strict';
  const config = window.SITE_CONFIG;
  const core = window.CatalogCore;
  const $ = function (selector) { return document.querySelector(selector); };
  const escape = function (value) { return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  const safeURL = function (value) { try { const u = new URL(value); return u.protocol === 'https:' ? escape(u.href) : '#'; } catch (_) { return '#'; } };
  const sourceURL = function (paper) { return safeURL(core.sourceURL(paper)); };
  const icon = function (name) { return '<svg class="icon" aria-hidden="true" focusable="false"><use href="#i-' + name + '"></use></svg>'; };
  const readingLabels = { metadata_only: '已核对元数据', abstract_checked: '已核对摘要', fulltext_reviewed: '已读全文' };
  const page = document.body.dataset.page || 'home';
  const params = new URLSearchParams(location.search);
  const legacyRoutes = { landscape: 'map.html', library: 'papers.html', method: 'about.html', about: 'about.html' };
  function redirectLegacyHome() {
    if (page !== 'home') return false;
    const oldParams = new URLSearchParams(location.search);
    const legacyTarget = legacyRoutes[location.hash.slice(1)];
    const hasPaperFilters = ['q', 'category', 'year', 'reading', 'tag', 'saved', 'sort', 'view'].some(function (key) { return oldParams.has(key); });
    if (!legacyTarget && !hasPaperFilters) return false;
    const target = new URL(legacyTarget || 'papers.html', location.href);
    target.search = location.search;
    location.replace(target.href);
    return true;
  }
  if (redirectLegacyHome()) return;
  if (page === 'home') window.addEventListener('hashchange', redirectLegacyHome);
  const state = { query: params.get('q') || '', category: params.get('category') || '', year: params.get('year') || '', reading: params.get('reading') || '', tag: params.get('tag') || '', savedOnly: params.get('saved') === '1', sort: params.get('sort') || 'year-desc', view: params.get('view') === 'list' ? 'list' : 'cards' };
  let catalog, papers = [], categories = {}, current = [], saved = new Set(), compare = new Set(), storageAvailable = true, toastTimer;

  function showToast(message) { const toast = $('#toast'); toast.textContent = message; toast.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(function () { toast.hidden = true; }, 2800); }
  function categoryConfig(id) { return config.categories[id] || { short: categories[id] || id, en: id.toUpperCase(), color: '#71866d', description: '' }; }
  function topicStyle(id) { const color = categoryConfig(id).color; return /^#[0-9a-f]{6}$/i.test(color) ? '--topic-color:' + color : ''; }
  function loadSaved() {
    try { const value = JSON.parse(localStorage.getItem(config.storageKey) || '[]'); if (Array.isArray(value)) saved = new Set(value.filter(function (id) { return papers.some(function (p) { return p.id === id; }); })); }
    catch (_) { storageAvailable = false; }
  }
  function persistSaved() { try { localStorage.setItem(config.storageKey, JSON.stringify(Array.from(saved))); } catch (_) { storageAvailable = false; } }
  function replaceContents(container, html) {
    const focused = document.activeElement;
    const buttons = Array.from(container.querySelectorAll('button'));
    const index = buttons.indexOf(focused);
    const attribute = index < 0 ? null : ['data-category', 'data-save', 'data-compare', 'data-detail', 'data-tag', 'data-remove', 'data-reset'].find(function (name) { return focused.hasAttribute(name); });
    const value = attribute ? focused.getAttribute(attribute) : null;
    const card = index < 0 ? null : focused.closest('[data-paper-id]');
    const cardIndex = card ? Array.from(container.querySelectorAll('[data-paper-id]')).indexOf(card) : -1;
    container.innerHTML = html;
    if (index < 0) return;
    const replacements = Array.from(container.querySelectorAll('button'));
    let next = attribute ? replacements.find(function (button) {
      const parent = button.closest('[data-paper-id]');
      return button.getAttribute(attribute) === value && (!card || (parent && parent.dataset.paperId === card.dataset.paperId));
    }) : null;
    if (!next && card) {
      const cards = container.querySelectorAll('[data-paper-id]');
      const nextCard = cards[Math.min(cardIndex, cards.length - 1)];
      next = nextCard ? nextCard.querySelector('[' + attribute + ']') : container.querySelector('[data-reset]');
    }
    if (!next && attribute === 'data-remove') next = replacements[Math.min(index, replacements.length - 1)];
    (next || $('#search')).focus({ preventScroll: true });
  }
  function restoreURL() {
    const restored = new URLSearchParams(location.search);
    state.query = restored.get('q') || '';
    state.category = restored.get('category') || '';
    state.year = restored.get('year') || '';
    state.reading = restored.get('reading') || '';
    state.tag = restored.get('tag') || '';
    state.savedOnly = restored.get('saved') === '1';
    state.sort = restored.get('sort') || 'year-desc';
    state.view = restored.get('view') === 'list' ? 'list' : 'cards';
    if (!categories[state.category]) state.category = '';
    if (state.year && !/^\d{4}$/.test(state.year)) state.year = '';
    if (!['year-desc', 'year-asc', 'name'].includes(state.sort)) state.sort = 'year-desc';
    if (state.reading && !readingLabels[state.reading]) state.reading = '';
    if (state.year && !Array.from($('#year-filter').options).some(function (option) { return option.value === state.year; })) {
      const option = document.createElement('option'); option.value = state.year; option.textContent = state.year; $('#year-filter').appendChild(option);
    }
    update();
  }
  function syncURL() {
    const url = new URL(location.href);
    ['q', 'category', 'year', 'reading', 'tag', 'saved', 'sort', 'view'].forEach(function (key) { url.searchParams.delete(key); });
    if (state.query) url.searchParams.set('q', state.query);
    ['category', 'year', 'reading', 'tag'].forEach(function (key) { if (state[key]) url.searchParams.set(key, state[key]); });
    if (state.savedOnly) url.searchParams.set('saved', '1');
    if (state.sort !== 'year-desc') url.searchParams.set('sort', state.sort);
    if (state.view === 'list') url.searchParams.set('view', 'list');
    history.replaceState(null, '', url);
  }
  function renderStats() {
    const years = papers.map(function (p) { return p.year; });
    const span = years.length ? Math.min(...years) + '—' + Math.max(...years) : '—';
    if ($('#hero-stats')) $('#hero-stats').innerHTML = '<div><strong>' + String(papers.length).padStart(2, '0') + '</strong><span>收录文献</span></div><div><strong>' + String(Object.keys(categories).length).padStart(2, '0') + '</strong><span>研究维度</span></div><div><strong>' + span + '</strong><span>发表年份跨度</span></div><div><strong>' + escape(catalog.updated_on.slice(5).replace('-', '.')) + '</strong><span>' + escape(catalog.updated_on.slice(0, 4)) + ' 最近核对</span></div>';
    if ($('#footer-update')) $('#footer-update').textContent = '最近核对 ' + catalog.updated_on + ' · ' + papers.length + ' 篇收录文献';
  }
  function paperURL(filters) {
    const query = new URLSearchParams();
    Object.keys(filters).forEach(function (key) { if (filters[key] !== '' && filters[key] != null) query.set(key, filters[key]); });
    return 'papers.html' + (query.size ? '?' + query.toString() : '');
  }
  function renderMap() {
    const ids = Object.keys(categories);
    const values = papers.map(function (p) { return p.year; });
    const min = values.length ? Math.min(...values) : Number(catalog.updated_on.slice(0, 4));
    const max = values.length ? Math.max(...values) : min;
    const years = Array.from({ length: max - min + 1 }, function (_, i) { return min + i; });
    const counts = core.counts(papers, ids, years);
    $('#heatmap').style.setProperty('--year-count', years.length);
    let html = '<span class="heat-year">研究主题 / YEAR</span>' + years.map(function (year) { return '<span class="heat-year">' + year + '</span>'; }).join('');
    ids.forEach(function (id) {
      html += '<span class="heat-row-label" style="' + topicStyle(id) + '"><i></i>' + escape(categories[id]) + '</span>';
      years.forEach(function (year) {
        const n = counts[id][year];
        html += '<a class="heat-cell" href="' + escape(paperURL({ category: id, year: year })) + '" data-category="' + escape(id) + '" data-year="' + year + '" data-count="' + Math.min(n, 2) + '" aria-label="查看' + escape(categories[id]) + '，' + year + ' 年，' + n + ' 篇文献" title="' + escape(categories[id]) + ' · ' + year + ' · ' + n + ' 篇">' + (n || '·') + '</a>';
      });
    });
    $('#heatmap').innerHTML = html;
    $('#topic-grid').innerHTML = ids.map(function (id) {
      const topic = categoryConfig(id), n = papers.filter(function (p) { return p.primary_category === id; }).length;
      return '<a class="topic-card" href="' + escape(paperURL({ category: id })) + '" style="' + topicStyle(id) + '"><span class="topic-top"><span class="topic-symbol" aria-hidden="true">' + icon(topic.icon || 'compass') + '</span><span class="topic-count">' + String(n).padStart(2, '0') + ' 篇</span></span><strong>' + escape(categories[id]) + '</strong><p>' + escape(topic.description) + '</p><span class="topic-arrow" aria-hidden="true">' + icon('arrow-up-right') + '</span></a>';
    }).join('');
  }
  function renderFilters() {
    function button(id, label, count) { return '<button class="category-filter" type="button" data-category="' + escape(id) + '" style="' + topicStyle(id) + '" aria-pressed="' + (state.category === id) + '"><span><i class="filter-dot"></i>' + escape(label) + '</span><span>' + String(count).padStart(2, '0') + '</span></button>'; }
    replaceContents($('#category-filters'), button('', '全部文献', papers.length) + Object.keys(categories).map(function (id) { return button(id, categoryConfig(id).short, papers.filter(function (p) { return p.primary_category === id; }).length); }).join(''));
    $('#year-filter').value = state.year;
    $('#reading-filter').value = state.reading;
    if ($('#search').value !== state.query) $('#search').value = state.query;
    $('#sort').value = state.sort;
    $('#saved-filter').setAttribute('aria-pressed', state.savedOnly);
    $('#saved-count').textContent = saved.size;
    $('#view-cards').setAttribute('aria-pressed', state.view === 'cards');
    $('#view-list').setAttribute('aria-pressed', state.view === 'list');
    const filters = [];
    if (state.category) filters.push(['category', categories[state.category]]);
    if (state.year) filters.push(['year', state.year + ' 年']);
    if (state.reading) filters.push(['reading', readingLabels[state.reading]]);
    if (state.tag) filters.push(['tag', state.tag]);
    if (state.savedOnly) filters.push(['savedOnly', '我的待读']);
    if (state.query) filters.push(['query', '搜索：' + state.query]);
    replaceContents($('#active-filters'), filters.map(function (entry) { return '<button type="button" class="filter-chip" data-remove="' + entry[0] + '" aria-label="移除筛选：' + escape(entry[1]) + '">' + escape(entry[1]) + icon('close') + '</button>'; }).join(''));
  }
  function paperCard(p) {
    const topic = categoryConfig(p.primary_category);
    const tags = p.tags.slice(0, 3).map(function (tag) { return '<button type="button" class="tag" data-tag="' + escape(tag) + '">' + escape(tag) + '</button>'; }).join('') + (p.tags.length > 3 ? '<button type="button" class="tag tag-more" data-detail="' + escape(p.id) + '" aria-label="查看 ' + escape(p.short_name) + ' 的完整标签">另 ' + (p.tags.length - 3) + ' 项</button>' : '');
    return '<article class="paper-card" data-paper-id="' + escape(p.id) + '" style="' + topicStyle(p.primary_category) + '"><div class="paper-top"><span class="paper-category">' + escape(categories[p.primary_category]) + '</span><button class="save-button" type="button" data-save="' + escape(p.id) + '" aria-pressed="' + saved.has(p.id) + '" aria-label="' + (saved.has(p.id) ? '移出待读：' : '加入待读：') + escape(p.short_name) + '" title="' + (saved.has(p.id) ? '移出待读' : '加入待读') + '">' + icon(saved.has(p.id) ? 'bookmark-filled' : 'bookmark') + '</button></div><h3 class="paper-title"><button type="button" data-detail="' + escape(p.id) + '">' + escape(p.short_name) + '</button></h3><p class="paper-subtitle">' + escape(p.title) + '</p><div class="paper-meta"><span>' + p.year + '</span><span>' + escape(p.venue) + '</span>' + (p.publication_status === 'preprint' ? '<span>预印本</span>' : '') + '</div><p class="paper-description">' + escape(p.relevance_note) + '</p><div class="paper-tags">' + tags + '</div><div class="paper-bottom"><span><i class="status-dot"></i>' + escape(readingLabels[p.reading_status] || p.reading_status) + '</span><div class="paper-actions"><button type="button" data-compare="' + escape(p.id) + '" aria-pressed="' + compare.has(p.id) + '" aria-label="' + (compare.has(p.id) ? '取消比较：' : '加入比较：') + escape(p.short_name) + '">' + icon(compare.has(p.id) ? 'check' : 'plus') + (compare.has(p.id) ? '已选' : '比较') + '</button><button type="button" class="detail-button" data-detail="' + escape(p.id) + '" aria-label="阅读入口：' + escape(p.short_name) + '">阅读入口 ' + icon('arrow-up-right') + '</button></div></div></article>';
  }
  function renderResults() {
    current = core.filterPapers(papers, state, saved);
    const resultCount = '显示 ' + current.length + ' / ' + papers.length + ' 篇文献';
    if ($('#result-count').textContent !== resultCount) $('#result-count').textContent = resultCount;
    const grid = $('#paper-grid');
    grid.classList.toggle('list-view', state.view === 'list');
    replaceContents(grid, current.length ? current.map(paperCard).join('') : '<div class="empty-state"><span aria-hidden="true">' + icon('compass') + '</span><h3>这里还没有匹配的文献</h3><p>' + (state.savedOnly ? '可先返回全部文献，再用卡片上的待读按钮保存论文。' : '可以调整筛选条件；试试其他关键词、分类或年份。') + '</p><button type="button" data-reset>清除筛选，返回全部文献 ' + icon('arrow-right') + '</button></div>');
  }
  function renderTray() { $('#compare-tray').hidden = compare.size === 0; $('#compare-count').textContent = compare.size; $('#open-compare').disabled = compare.size < 2; }
  function update() { renderFilters(); renderResults(); renderTray(); syncURL(); document.querySelectorAll('.heat-cell').forEach(function (cell) { const active = cell.dataset.category === state.category && cell.dataset.year === String(state.year); cell.classList.toggle('is-active', active); cell.setAttribute('aria-pressed', active); }); }
  function toLibrary() { $('#library').scrollIntoView({ behavior: 'instant' }); }
  function reset() { state.query = ''; state.category = ''; state.year = ''; state.reading = ''; state.tag = ''; state.savedOnly = false; update(); }
  function openDetail(id) {
    const p = papers.find(function (paper) { return paper.id === id; });
    if (!p) return;
    const yearLabel = p.publication_status === 'published' ? '正式发表年份' : '预印本年份';
    const online = p.online_date ? '<time datetime="' + escape(p.online_date) + '">' + escape(p.online_date) + '</time>' : '待补充';
    const sources = p.sources.map(function (source, index) {
      const host = new URL(source.url).hostname;
      return '<a href="' + safeURL(source.url) + '" target="_blank" rel="noopener noreferrer">来源 ' + (index + 1) + ' · ' + escape(host) + ' ' + icon('arrow-up-right') + '</a>';
    }).join('');
    const evidence = p.evidence_review_status === 'reviewed' ? '全文证据已复核；请结合阅读卡中的证据位置与适用范围理解。' : '全文证据待复核。当前记录用于定位与阅读，尚未提取确定的实验结论；此状态不代表论文没有实验。';
    $('#detail-content').innerHTML = '<div class="detail-body"><h2 id="detail-heading">' + escape(p.title) + '</h2><p class="detail-full-title">简称：' + escape(p.short_name) + ' · ' + escape(categories[p.primary_category]) + '</p><div class="detail-metadata"><p>' + yearLabel + '：<time datetime="' + p.year + '">' + p.year + '</time> · ' + escape(p.venue) + '</p><p>首次在线：' + online + '</p><p>' + escape(readingLabels[p.reading_status]) + ' · 元数据核对：<time datetime="' + escape(p.metadata_verified_on) + '">' + escape(p.metadata_verified_on) + '</time></p></div><div class="detail-block"><h3>为什么收录</h3><p>' + escape(p.relevance_note) + '</p></div><div class="question-box"><h3>带着这个问题阅读</h3><p>' + escape(p.reading_question) + '</p></div><div class="paper-tags">' + p.tags.map(function (tag) { return '<span class="tag">' + escape(tag) + '</span>'; }).join('') + '</div><div class="evidence-note">' + evidence + '</div><div class="source-links"><a href="' + sourceURL(p) + '" target="_blank" rel="noopener noreferrer">原始论文 ' + icon('arrow-up-right') + '</a>' + sources + '</div><div class="detail-doi">' + (p.doi ? 'DOI / ' + escape(p.doi) : '标识 / ' + escape(p.related_identifiers.join(' · '))) + '</div></div>';
    $('#detail-dialog').showModal();
    $('#detail-dialog').scrollTop = 0;
  }
  function openComparison() {
    if (compare.size < 2) return;
    const selected = Array.from(compare).map(function (id) { return papers.find(function (p) { return p.id === id; }); });
    const fields = [
      ['题名', function (p) { return p.title; }], ['发表年份', function (p) { return p.year + (p.online_date ? '（首次在线 ' + p.online_date + '）' : ''); }], ['研究主题', function (p) { return categories[p.primary_category]; }], ['出处', function (p) { return p.venue; }], ['发表状态', function (p) { return p.publication_status === 'preprint' ? '预印本' : '正式发表'; }], ['收录理由', function (p) { return p.relevance_note; }], ['阅读问题', function (p) { return p.reading_question; }], ['方法标签', function (p) { return p.tags.join(' · '); }], ['核查进度', function (p) { return readingLabels[p.reading_status]; }], ['全文证据', function (p) { return p.evidence_review_status === 'reviewed' ? '已复核，详见阅读卡' : '待复核'; }]
    ];
    $('#compare-content').innerHTML = '<div class="comparison-body"><h2 id="compare-heading">把研究放在一起看。</h2><div class="comparison-scroll" tabindex="0" role="region" aria-label="文献比较表，可横向滚动"><table class="comparison-table"><caption class="sr-only">已选 ' + selected.length + ' 篇文献比较</caption><thead><tr><th scope="col">比较维度</th>' + selected.map(function (p) { return '<th scope="col">' + escape(p.short_name) + '</th>'; }).join('') + '</tr></thead><tbody>' + fields.map(function (entry) { return '<tr><th scope="row">' + entry[0] + '</th>' + selected.map(function (p) { return '<td>' + escape(entry[1](p)) + '</td>'; }).join('') + '</tr>'; }).join('') + '<tr><th scope="row">原始来源</th>' + selected.map(function (p) { return '<td><a href="' + sourceURL(p) + '" target="_blank" rel="noopener noreferrer">查看论文 ' + icon('arrow-up-right') + '</a></td>'; }).join('') + '</tr></tbody></table></div><p class="comparison-note">比较表展示当前编目与阅读导向。性能、预算、数据划分和实验结果需完成全文复核后再补充。</p></div>';
    $('#compare-dialog').showModal();
  }
  function setUpEvents() {
    document.addEventListener('click', function (event) {
      const target = event.target.closest('button');
      if (!target) return;
      if (target.hasAttribute('data-category')) {
        state.category = target.dataset.category;
        update();
      } else if (target.hasAttribute('data-save')) {
        loadSaved();
        const id = target.dataset.save; if (saved.has(id)) saved.delete(id); else saved.add(id);
        persistSaved(); update(); if (!storageAvailable) showToast('浏览器未允许存储，待读标记仅在本次浏览中保留。');
      } else if (target.hasAttribute('data-detail')) openDetail(target.dataset.detail);
      else if (target.hasAttribute('data-tag')) { state.tag = target.dataset.tag; update(); }
      else if (target.hasAttribute('data-compare')) {
        const id = target.dataset.compare;
        if (compare.has(id)) compare.delete(id); else if (compare.size < 3) compare.add(id); else { showToast('最多比较 3 篇，请先取消一篇。'); return; }
        renderResults(); renderTray();
      } else if (target.hasAttribute('data-remove')) { const key = target.dataset.remove; state[key] = key === 'savedOnly' ? false : ''; update(); }
      else if (target.hasAttribute('data-reset') || target.id === 'reset-filters') { reset(); if (target.hasAttribute('data-reset')) { toLibrary(); $('#search').focus({ preventScroll: true }); } }
    });
    $('#search').addEventListener('input', function (event) { state.query = event.target.value; update(); });
    $('#year-filter').addEventListener('change', function (event) { state.year = event.target.value; update(); });
    $('#reading-filter').addEventListener('change', function (event) { state.reading = event.target.value; update(); });
    $('#sort').addEventListener('change', function (event) { state.sort = event.target.value; update(); });
    $('#saved-filter').addEventListener('click', function () { state.savedOnly = !state.savedOnly; update(); });
    $('#view-cards').addEventListener('click', function () { state.view = 'cards'; update(); });
    $('#view-list').addEventListener('click', function () { state.view = 'list'; update(); });
    $('#clear-compare').addEventListener('click', function () { compare.clear(); renderResults(); renderTray(); ($('#paper-grid [data-compare]') || $('#search')).focus(); });
    $('#open-compare').addEventListener('click', openComparison);
    window.addEventListener('popstate', restoreURL);
    window.addEventListener('hashchange', restoreURL);
    window.addEventListener('storage', function (event) { if (event.key === config.storageKey || event.key === null) { loadSaved(); update(); } });
    $('#export-csv').addEventListener('click', function () {
      const url = URL.createObjectURL(new Blob([core.toCSV(current, categories)], { type: 'text/csv;charset=utf-8' }));
      const link = document.createElement('a'); link.href = url; link.download = 'chemical-space-' + catalog.updated_on + '.csv'; document.body.appendChild(link); link.click(); link.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 1000); showToast('已导出当前 ' + current.length + ' 篇文献。');
    });
    document.querySelectorAll('dialog').forEach(function (dialog) {
      dialog.querySelector('.dialog-close').addEventListener('click', function () { dialog.close(); });
      dialog.addEventListener('click', function (event) { const rect = dialog.getBoundingClientRect(); if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close(); });
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !event.target.closest('input,textarea,select,[contenteditable="true"]') && !document.querySelector('dialog[open]')) { event.preventDefault(); toLibrary(); $('#search').focus({ preventScroll: true }); }
    });
    window.addEventListener('pageshow', function (event) { if (event.persisted) { loadSaved(); restoreURL(); } });
  }
  async function init() {
    try {
      const response = await fetch(config.dataUrl, { cache: 'no-cache' });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      catalog = await response.json();
      if (!Array.isArray(catalog.papers) || !catalog.categories || !catalog.updated_on) throw new Error('Invalid catalogue');
      papers = catalog.papers; categories = catalog.categories;
      renderStats();
      if (page === 'map') renderMap();
      if (page === 'papers') {
        const paperYears = papers.map(function (p) { return p.year; });
        const maxYear = paperYears.length ? Math.max(...paperYears) : Number(catalog.updated_on.slice(0, 4));
        const minYear = paperYears.length ? Math.min(...paperYears) : maxYear;
        const years = Array.from({ length: maxYear - minYear + 1 }, function (_, index) { return maxYear - index; });
        $('#year-filter').innerHTML = '<option value="">全部年份</option>' + years.map(function (year) { return '<option value="' + year + '">' + year + '</option>'; }).join('');
        loadSaved(); setUpEvents(); restoreURL();
      }
    } catch (error) {
      if ($('#result-count')) $('#result-count').textContent = '文献数据未能加载';
      if ($('#paper-grid')) $('#paper-grid').innerHTML = '<div class="empty-state"><span aria-hidden="true">' + icon('compass') + '</span><h3>文献数据暂时未能读取</h3><p>请确认本地预览服务正在运行并刷新页面。也可打开项目中的 docs/PAPERS.md 文献目录。</p><button type="button" data-reload>重新加载</button></div>';
      if ($('#heatmap')) $('#heatmap').innerHTML = '<p>文献数据未能读取，请刷新页面或确认本地预览服务正在运行。</p>';
      const retry = document.querySelector('[data-reload]');
      if (retry) retry.addEventListener('click', function () { location.reload(); });
      if ($('#hero-stats')) $('#hero-stats').textContent = '文献统计暂时不可用，请刷新页面。';
      console.error('Catalogue failed to load:', error);
    }
  }
  init();
})();
