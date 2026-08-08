const pages = {
  overview: { title: 'Сводка', kicker: 'Память проекта', file: 'content/overview.html' },
  canon: {
    title: 'Канон мира', kicker: 'Актуальная версия', file: 'content/canon.html',
    notice: 'Зелёная метка означает закреплённый канон. Жёлтая — рабочее решение. Красная — вопрос, который ещё нельзя считать фактом.'
  },
  characters: { title: 'Персонажи', kicker: 'Люди и линии', file: 'content/characters.html' },
  relationships: { title: 'Связи', kicker: 'Отношения и арки', file: 'content/relationships.html' },
  scenes: {
    title: 'Карта сцен', kicker: 'Первая книга', file: 'content/scenes.html',
    notice: 'Актуальная точка на 28 июля 2026 года: сцены 1–38 завершены, сцена 39 пишется. Старый план 33–40 больше не является действующей нумерацией.'
  },
  timeline: { title: 'Хронология', kicker: 'Внутреннее время', file: 'content/timeline.html' },
  duels: {
    title: 'Словесные дуэли', kicker: 'Канон «Открытой души»', file: 'content/duels-overview.html',
    notice: 'Действующая форма — «Открытая душа»: личное определение выбранного греха и ясная грань фиксируются до начала дуэли. Старый регламент «Разбитой души» с тремя ключами перенесён в архивный слой.'
  },
  audit: {
    title: 'Несостыковки', kicker: 'Полный аудит 1–31', file: 'content/audit-full.html',
    notice: 'Аудит выполнен до включения отдельной сцены Сайрена. Старые №30 и №31 сейчас соответствуют №31 и №32. Состояния замечаний можно отмечать прямо на сайте; отметки хранятся только в этом браузере.'
  },
  questions: { title: 'Открытые решения', kicker: 'Что ещё закрепить', file: 'content/questions.html' },
  narveyr: {
    title: 'Нарвейр', kicker: 'Рабочий канон языка', file: 'content/narveyr-full.html',
    notice: 'Нарвейр пока считается рабочим каноном версии 1.0: его можно расширять, но существующие слова и грамматику лучше не менять без отдельного решения.'
  },
  changelog: { title: 'Журнал решений', kicker: 'История канона', file: 'content/changelog.html' },
  archive: {
    title: 'Старые слои', kicker: 'История канона', file: 'content/archive.html',
    notice: 'Этот раздел хранит отменённые и прежние версии только как память. Они не должны автоматически возвращаться в художественный текст.'
  },
  legacyMap: {
    title: 'Карта 1–73 от 11 июля', kicker: 'Архивная рабочая карта', file: 'content/legacy-map-full.html',
    notice: 'Архивная карта создана до отдельной сцены Сайрена и до фактического блока 33–39. Использовать её после сцены 32 можно только как склад будущих сюжетных узлов.'
  }
};

const characterPortraits = Object.freeze({
  // Рабочая общая визуализация: слева направо Фэра, Эрес, Аурэлия, Каэль.
  // Это не окончательный портретный канон; кадрирование выполняется в карточке.
  'фэра-норен': { src: 'assets/characters/main-four-working.webp', position: '0% 24%' },
  'эрес-арден': { src: 'assets/characters/main-four-working.webp', position: '33% 24%' },
  'аурэлия-эстервейн': { src: 'assets/characters/main-four-working.webp', position: '67% 24%' },
  'каэль-рейнгард': { src: 'assets/characters/main-four-working.webp', position: '100% 24%' }
});

const characterTargets = {
  'Эрес': 'char-эрес-арден',
  'Эйра': 'char-эйра',
  'Каэль': 'char-каэль-рейнгард',
  'Фэра': 'char-фэра-норен',
  'Аурэлия': 'char-аурэлия-эстервейн',
  'Дамиан': 'char-дамиан-вельсар',
  'Сайрен': 'char-сайрен-керн',
  'Зарина': 'char-зарина-вейл',
  'Лиора': 'char-лиора-мерис',
  'Ровен': 'char-ровен-лайт',
  'Марен': 'char-марен-тирс',
  'Нерис': 'char-нерис-сорн',
  'Рейнар': 'char-рейнар-лассен',
  'Торен': 'char-торен-грав',
  'Марцелл': 'char-марцелл-аверн',
  'Рейган': 'char-рейган',
  'Северин': 'char-северин-арден',
  'Мирена': 'char-мирена-арден',
  'Лиан': 'char-лиан-арден'
};

const entityLinks = [
  ...Object.entries(characterTargets).map(([label, target]) => ({ variants: [label], href: `#characters?target=${encodeURIComponent(target)}` })),
  { variants: ['Марцелл Аверн', 'Командующий Пятнадцатой', 'командующий Пятнадцатой'], href: '#characters?target=char-марцелл-аверн' },
  { variants: ['загадочная ученица', 'Загадочная ученица'], href: '#characters?target=char-загадочная-ученица' },
  { variants: ['Нингард'], href: '#canon?target=ningard' },
  { variants: ['Дом Поколений', 'Нингардский Дом Поколений'], href: '#canon?target=house' },
  { variants: ['Пятнадцатая дивизия', 'Пятнадцатая Усмирительная дивизия', 'Пятнадцатая'], href: '#canon?target=division' },
  { variants: ['Искусство Равновесия'], href: '#canon?target=arts' },
  { variants: ['Путь Образа и Слова'], href: '#canon?target=word' },
  { variants: ['Лазаретный корпус', 'Лазарет'], href: '#canon?target=medicine' },
  { variants: ['Итлид'], href: '#canon?target=war' },
  { variants: ['Разбитая душа'], href: '#canon?target=disease' },
  { variants: ['Нарвейр'], href: '#narveyr' }
];

const relationNodes = [
  { id: 'severin', label: 'Северин', target: 'char-северин-арден', x: 90, y: 95 },
  { id: 'eres', label: 'Эрес', target: 'char-эрес-арден', x: 205, y: 265 },
  { id: 'kael', label: 'Каэль', target: 'char-каэль-рейнгард', x: 390, y: 105 },
  { id: 'aurelia', label: 'Аурэлия', target: 'char-аурэлия-эстервейн', x: 500, y: 285 },
  { id: 'damian', label: 'Дамиан', target: 'char-дамиан-вельсар', x: 745, y: 225 },
  { id: 'zarina', label: 'Зарина', target: 'char-зарина-вейл', x: 885, y: 390 },
  { id: 'sairen', label: 'Сайрен', target: 'char-сайрен-керн', x: 385, y: 505 },
  { id: 'fera', label: 'Фэра', target: 'char-фэра-норен', x: 160, y: 535 },
  { id: 'reigan', label: 'Рейган', target: 'char-рейган', x: 90, y: 685 },
  { id: 'toren', label: 'Торен', target: 'char-торен-грав', x: 625, y: 555 },
  { id: 'commander', label: 'Марцелл', target: 'char-марцелл-аверн', x: 830, y: 655 }
];

const relations = [
  { from: 'severin', to: 'eres', type: 'family', label: 'отец и сын', working: true },
  { from: 'eres', to: 'kael', type: 'friendship', label: 'дружба' },
  { from: 'eres', to: 'aurelia', type: 'love', label: 'медленное чувство', working: true },
  { from: 'eres', to: 'fera', type: 'love', label: 'будущая любовь', working: true },
  { from: 'aurelia', to: 'damian', type: 'conflict', label: 'соперничество' },
  { from: 'zarina', to: 'damian', type: 'love', label: 'любовь' },
  { from: 'kael', to: 'sairen', type: 'conflict', label: 'гордость и дуэль', working: true },
  { from: 'fera', to: 'reigan', type: 'mentorship', label: 'наставничество' },
  { from: 'toren', to: 'commander', type: 'friendship', label: 'один мастер' }
];

const content = document.querySelector('#pageContent');
const notice = document.querySelector('#pageNotice');
const sectionTitle = document.querySelector('#sectionTitle');
const sectionKicker = document.querySelector('#sectionKicker');
const navigation = document.querySelector('#navigation');
const search = document.querySelector('#siteSearch');
const searchPanel = document.querySelector('#globalSearchPanel');
const searchResults = document.querySelector('#globalSearchResults');
const searchCount = document.querySelector('#searchCount');
const sidebar = document.querySelector('#sidebar');
const scrim = document.querySelector('#scrim');
const menuButton = document.querySelector('#menuButton');
const themeButton = document.querySelector('#themeButton');
const copyLinkButton = document.querySelector('#copyLinkButton');
const readingButton = document.querySelector('#readingButton');
const readingPanel = document.querySelector('#readingPanel');
const readingClose = document.querySelector('#readingClose');
const readingReset = document.querySelector('#readingReset');
const mobileSearchButton = document.querySelector('#mobileSearchButton');
const toTop = document.querySelector('#toTop');
const progress = document.querySelector('#readingProgress');
const toast = document.querySelector('#toast');
const accessGate = document.querySelector('#accessGate');
const accessForm = document.querySelector('#accessForm');
const accessName = document.querySelector('#accessName');
const accessPassword = document.querySelector('#accessPassword');
const accessError = document.querySelector('#accessError');
const cache = new Map();
const searchIndex = [];

let searchIndexReady = false;
let searchIndexPromise = null;
let currentPage = 'overview';
let currentSceneStatus = 'all';
let currentAuditSeverity = 'all';
let currentAuditState = 'all';

function parseRoute() {
  const raw = location.hash.replace(/^#/, '');
  const [candidate, query = ''] = raw.split('?');
  const name = pages[candidate] ? candidate : 'overview';
  const params = new URLSearchParams(query);
  return { name, target: params.get('target') || '' };
}

async function getFragment(file) {
  if (cache.has(file)) return cache.get(file);
  const response = await fetch(file, { cache: 'no-cache' });
  if (!response.ok) throw new Error(`HTTP ${response.status}: ${file}`);
  const fragment = await response.text();
  cache.set(file, fragment);
  return fragment;
}

async function loadPage(name = parseRoute().name) {
  if (document.body.classList.contains('site-locked')) return;
  const route = parseRoute();
  const pageName = pages[name] ? name : route.name;
  const page = pages[pageName] || pages.overview;
  currentPage = pageName;

  document.title = `${page.title} — Разбитая душа`;
  sectionTitle.textContent = page.title;
  sectionKicker.textContent = page.kicker;
  notice.hidden = !page.notice;
  notice.textContent = page.notice || '';

  navigation.querySelectorAll('a').forEach(link => {
    link.classList.toggle('active', link.dataset.page === pageName);
  });

  closeMenu();
  closeSearchPanel();
  content.innerHTML = '<div class="loading"><span></span><p>Открываю память проекта…</p></div>';

  try {
    const files = page.files || [page.file];
    const fragments = await Promise.all(files.map(getFragment));
    content.innerHTML = fragments.join('\n<hr>\n');
    assignAnchors(content);
    enhanceDocument(pageName);

    const target = parseRoute().target;
    if (target) {
      requestAnimationFrame(() => focusTarget(target));
    } else {
      scrollTo({ top: 0, behavior: 'auto' });
    }

    if (!searchIndexReady) buildSearchIndex();
  } catch (error) {
    content.innerHTML = `<div class="callout danger"><h2>Раздел не открылся</h2><p>Обновите страницу. Техническая причина: ${escapeHtml(error.message)}</p></div>`;
  }
}

function assignAnchors(root) {
  const used = new Set();
  root.querySelectorAll('[id]').forEach(node => used.add(node.id));

  root.querySelectorAll('h1, h2, h3, h4').forEach((heading, index) => {
    if (heading.id) return;
    const base = slugify(heading.textContent) || `section-${index + 1}`;
    let id = base;
    let suffix = 2;
    while (used.has(id)) id = `${base}-${suffix++}`;
    heading.id = id;
    used.add(id);
  });

  root.querySelectorAll('.character-card').forEach(card => {
    const name = card.querySelector('h3')?.textContent.trim() || 'Персонаж';
    const slug = slugify(name);
    card.id = `char-${slug}`;
    card.dataset.character = normalize(name);
    card.dataset.portraitSlug = slug;
  });

  root.querySelectorAll('.scene-grid').forEach((grid, index) => {
    grid.querySelectorAll('.scene-card').forEach(card => {
      const numberText = card.querySelector('.scene-number')?.textContent.trim() || '';
      const number = Number.parseInt(numberText, 10);
      if (Number.isFinite(number)) card.id = `scene-${number}`;
      card.dataset.block = String(index + 1);
      card.dataset.characters = normalize(card.textContent);
    });
  });
}

function enhanceDocument(pageName) {
  if (pageName === 'characters') prepareCharacterCards();
  if (pageName === 'scenes') prepareSceneFilters();
  if (pageName === 'overview') prepareWorkbench();
  if (pageName === 'relationships') renderRelationshipGraph('all');
  if (pageName === 'audit') enhanceAudit();
  if (pageName === 'questions') enhanceDecisionCards();

  const foldablePages = new Set(['canon', 'characters', 'scenes', 'timeline', 'relationships', 'duels', 'questions', 'narveyr', 'changelog', 'archive', 'legacyMap']);
  if (foldablePages.has(pageName)) makeSectionsCollapsible(pageName);

  linkifyEntities(content);
}

function prepareCharacterCards() {
  content.querySelectorAll('.character-card').forEach(card => {
    if (card.querySelector('.portrait-frame')) return;
    const name = card.querySelector('h3')?.textContent.trim() || 'Персонаж';
    const oldInitials = card.querySelector('.initials');
    const initials = oldInitials?.textContent.trim() || makeInitials(name);
    oldInitials?.remove();

    const figure = document.createElement('figure');
    figure.className = 'portrait-frame';
    const portrait = characterPortraits[card.dataset.portraitSlug];
    if (portrait) {
      const source = typeof portrait === 'string' ? portrait : portrait.src;
      const position = typeof portrait === 'string' ? 'center top' : portrait.position;
      figure.classList.add('portrait-crop');
      figure.style.setProperty('--portrait-image', `url("${source}")`);
      figure.style.setProperty('--portrait-position', position || 'center top');
      figure.innerHTML = `<span class="sr-only">Рабочий портрет: ${escapeHtml(name)}</span>`;
    } else {
      figure.innerHTML = `<div class="portrait-placeholder" aria-label="Портрет пока не закреплён"><span>${escapeHtml(initials)}</span><small>портрет не закреплён</small></div>`;
    }

    const body = document.createElement('div');
    body.className = 'character-content';
    [...card.childNodes].forEach(node => body.append(node));
    card.append(figure, body);
    card.classList.add('has-portrait');
  });
}

function prepareSceneFilters() {
  currentSceneStatus = 'all';
  applySceneFilters();
}

function applySceneFilters() {
  const character = content.querySelector('[data-scene-character]')?.value || 'all';
  const block = content.querySelector('[data-scene-block]')?.value || 'all';
  let visible = 0;

  content.querySelectorAll('.scene-card').forEach(card => {
    const statusMatch = currentSceneStatus === 'all'
      || (currentSceneStatus === 'written' ? card.dataset.status !== 'planned' : card.dataset.status === currentSceneStatus);
    const characterMatch = character === 'all' || card.dataset.characters.includes(normalize(character));
    const blockMatch = block === 'all' || card.dataset.block === block;
    card.hidden = !(statusMatch && characterMatch && blockMatch);
    if (!card.hidden) visible += 1;
  });

  const counter = content.querySelector('[data-scene-count]');
  if (counter) counter.textContent = `Показано: ${visible}`;
}

function prepareWorkbench() {
  const root = content.querySelector('[data-workbench]');
  if (!root) return;
  const key = `rd-workbench-${root.dataset.workbench || 'current'}`;
  const saved = readJson(key, { stage: 'draft', checks: {}, notes: '' });
  const stage = root.querySelector('[data-workbench-stage]');
  const notes = root.querySelector('[data-workbench-notes]');
  if (stage) stage.value = saved.stage || 'not-started';
  if (notes) notes.value = saved.notes || '';
  root.querySelectorAll('[data-workbench-check]').forEach(box => {
    box.checked = Boolean(saved.checks?.[box.dataset.workbenchCheck]);
  });
  updateWorkbench(root);
}

function saveWorkbench(root) {
  if (!root) return;
  const checks = {};
  root.querySelectorAll('[data-workbench-check]').forEach(box => {
    checks[box.dataset.workbenchCheck] = box.checked;
  });
  localStorage.setItem(`rd-workbench-${root.dataset.workbench || 'current'}`, JSON.stringify({
    stage: root.querySelector('[data-workbench-stage]')?.value || 'not-started',
    notes: root.querySelector('[data-workbench-notes]')?.value || '',
    checks
  }));
  updateWorkbench(root);
}

function updateWorkbench(root) {
  const boxes = [...root.querySelectorAll('[data-workbench-check]')];
  const done = boxes.filter(box => box.checked).length;
  const percent = boxes.length ? Math.round(done / boxes.length * 100) : 0;
  const bar = root.querySelector('[data-workbench-progress]');
  if (bar) {
    bar.style.width = `${percent}%`;
    bar.setAttribute('aria-label', `Готовность опор: ${percent}%`);
  }
}

function makeSectionsCollapsible(pageName) {
  const headings = [...content.children].filter(node => node.tagName === 'H2');
  if (!headings.length) return;

  headings.forEach((heading, index) => {
    const details = document.createElement('details');
    details.className = 'section-fold';
    details.id = heading.id;
    details.open = pageName !== 'legacyMap' && pageName !== 'narveyr' ? true : index === 0;

    const summary = document.createElement('summary');
    summary.innerHTML = `<span>${escapeHtml(heading.textContent)}</span><span class="fold-marker" aria-hidden="true">⌄</span>`;
    const body = document.createElement('div');
    body.className = 'section-fold-body';

    content.insertBefore(details, heading);
    details.append(summary, body);
    let cursor = heading.nextSibling;
    heading.remove();
    while (cursor && !(cursor.nodeType === 1 && (cursor.tagName === 'H1' || cursor.tagName === 'H2'))) {
      const next = cursor.nextSibling;
      body.append(cursor);
      cursor = next;
    }
  });

  const controls = document.createElement('div');
  controls.className = 'fold-controls';
  controls.innerHTML = '<button data-fold-action="open">Развернуть разделы</button><button data-fold-action="close">Свернуть разделы</button>';
  const firstFold = content.querySelector('.section-fold');
  if (firstFold) content.insertBefore(controls, firstFold);
}

function enhanceAudit() {
  currentAuditSeverity = 'all';
  currentAuditState = 'all';
  const headings = [...content.querySelectorAll('h3')].filter(heading => /^[А-ЯЁ]{2}-\d{2}\./.test(heading.textContent.trim()));
  headings.forEach(heading => {
    const code = heading.textContent.trim().split('.')[0];
    const title = heading.textContent.trim().replace(/^[А-ЯЁ]{2}-\d{2}\.\s*/, '');
    const details = document.createElement('details');
    details.className = 'audit-issue';
    details.id = heading.id;

    const body = document.createElement('div');
    body.className = 'audit-issue-body';
    let cursor = heading.nextSibling;
    heading.parentNode.insertBefore(details, heading);
    heading.remove();
    while (cursor && !(cursor.nodeType === 1 && ['H1', 'H2', 'H3'].includes(cursor.tagName))) {
      const next = cursor.nextSibling;
      body.append(cursor);
      cursor = next;
    }

    const blockText = normalize(body.textContent);
    const severity = ['критический', 'высокий', 'средний', 'низкий'].find(value => blockText.includes(value)) || 'средний';
    const stateKey = `rd-audit-state:${code}`;
    const state = localStorage.getItem(stateKey) || 'open';
    details.dataset.severity = severity;
    details.dataset.state = state;
    details.open = severity === 'критический';

    const summary = document.createElement('summary');
    summary.innerHTML = `<span class="audit-code">${escapeHtml(code)}</span><span class="audit-title">${escapeHtml(title)}</span><span class="severity severity-${severity}">${escapeHtml(capitalize(severity))}</span><span class="fold-marker" aria-hidden="true">⌄</span>`;

    const meta = document.createElement('div');
    meta.className = 'audit-meta';
    meta.innerHTML = `<label>Состояние <select data-audit-state="${escapeHtml(code)}"><option value="open">Открыто</option><option value="working">В работе</option><option value="resolved">Решено</option><option value="intentional">Оставлено намеренно</option></select></label><small>Сохраняется на этом устройстве</small>`;
    meta.querySelector('select').value = state;
    body.prepend(meta);
    details.append(summary, body);
  });

  if (!headings.length) return;
  const toolbar = document.createElement('section');
  toolbar.className = 'audit-toolbar';
  toolbar.innerHTML = `
    <div><strong>Реестр замечаний</strong><span data-audit-count>${headings.length} записей</span></div>
    <div class="audit-filter-row">
      <button class="filter-button active" data-audit-severity="all">Все</button>
      <button class="filter-button" data-audit-severity="критический">Критические</button>
      <button class="filter-button" data-audit-severity="высокий">Высокие</button>
      <button class="filter-button" data-audit-severity="средний">Средние</button>
      <button class="filter-button" data-audit-severity="низкий">Низкие</button>
    </div>
    <label>Состояние <select data-audit-state-filter><option value="all">Все состояния</option><option value="open">Открыто</option><option value="working">В работе</option><option value="resolved">Решено</option><option value="intentional">Оставлено намеренно</option></select></label>
    <div class="audit-actions"><button data-audit-action="open">Развернуть показанные</button><button data-audit-action="close">Свернуть показанные</button></div>`;
  content.prepend(toolbar);
  applyAuditFilters();
}

function applyAuditFilters() {
  let visible = 0;
  content.querySelectorAll('.audit-issue').forEach(issue => {
    const severityMatch = currentAuditSeverity === 'all' || issue.dataset.severity === currentAuditSeverity;
    const stateMatch = currentAuditState === 'all' || issue.dataset.state === currentAuditState;
    issue.hidden = !(severityMatch && stateMatch);
    if (!issue.hidden) visible += 1;
  });
  const counter = content.querySelector('[data-audit-count]');
  if (counter) counter.textContent = `${visible} из ${content.querySelectorAll('.audit-issue').length} записей`;
}

function enhanceDecisionCards() {
  content.querySelectorAll('.decision-card').forEach(card => {
    const title = card.querySelector('h3')?.textContent.trim();
    if (!title || card.querySelector('.decision-state')) return;
    const key = `rd-decision-state:${slugify(title)}`;
    const defaultValue = card.querySelector('.tag.canon') ? 'resolved' : 'open';
    const value = localStorage.getItem(key) || defaultValue;
    const footer = document.createElement('label');
    footer.className = 'decision-state';
    footer.innerHTML = `Состояние <select data-decision-state="${escapeHtml(key)}"><option value="open">Открыто</option><option value="thinking">Обдумывается</option><option value="resolved">Решено</option><option value="deferred">Отложено</option></select>`;
    footer.querySelector('select').value = value;
    card.append(footer);
    card.dataset.decisionState = value;
  });
}

function renderRelationshipGraph(filter = 'all') {
  const graph = content.querySelector('#relationGraph');
  if (!graph) return;
  const visibleRelations = filter === 'all' ? relations : relations.filter(relation => relation.type === filter);
  const visibleNodeIds = new Set(visibleRelations.flatMap(relation => [relation.from, relation.to]));
  const nodeMap = new Map(relationNodes.map(node => [node.id, node]));
  const lineMarkup = visibleRelations.map(relation => {
    const from = nodeMap.get(relation.from);
    const to = nodeMap.get(relation.to);
    const mx = (from.x + to.x) / 2;
    const my = (from.y + to.y) / 2;
    return `<g class="relation-edge relation-${relation.type}${relation.working ? ' working' : ''}"><line x1="${from.x}" y1="${from.y}" x2="${to.x}" y2="${to.y}"></line><text x="${mx}" y="${my - 7}" text-anchor="middle">${escapeHtml(relation.label)}</text></g>`;
  }).join('');
  const nodeMarkup = relationNodes.map(node => {
    const dimmed = filter !== 'all' && !visibleNodeIds.has(node.id);
    return `<a class="relation-node${dimmed ? ' dimmed' : ''}" href="#characters?target=${encodeURIComponent(node.target)}"><circle cx="${node.x}" cy="${node.y}" r="42"></circle><text x="${node.x}" y="${node.y + 5}" text-anchor="middle">${escapeHtml(node.label)}</text></a>`;
  }).join('');
  graph.innerHTML = `<svg viewBox="0 0 980 760" aria-hidden="true">${lineMarkup}${nodeMarkup}</svg>`;
  content.querySelectorAll('[data-relation-card]').forEach(card => {
    card.hidden = filter !== 'all' && card.dataset.relationCard !== filter;
  });
}

function applyCardFilter(button) {
  const group = button.closest('.filter-bar');
  const selector = button.dataset.filterTarget;
  const value = button.dataset.filterValue;
  group?.querySelectorAll('.filter-button').forEach(item => item.classList.remove('active'));
  button.classList.add('active');

  if (currentPage === 'scenes' && selector === '.scene-card') {
    currentSceneStatus = value;
    applySceneFilters();
    return;
  }

  content.querySelectorAll(selector).forEach(card => {
    card.hidden = value !== 'all' && card.dataset.status !== value;
  });
}

async function buildSearchIndex() {
  if (searchIndexReady) return searchIndex;
  if (searchIndexPromise) return searchIndexPromise;
  searchIndexPromise = (async () => {
    const parser = new DOMParser();
    const entries = Object.entries(pages);
    for (const [pageName, page] of entries) {
      const files = page.files || [page.file];
      const fragments = await Promise.all(files.map(getFragment));
      const doc = parser.parseFromString(fragments.join('\n<hr>\n'), 'text/html');
      assignAnchors(doc.body);
      const seen = new Set();
      doc.body.querySelectorAll('h1, h2, h3').forEach(heading => {
        const card = heading.closest('.character-card, .scene-card, .decision-card, .card, .change-entry, .chronology-event');
        const target = card?.id || heading.id;
        if (!target || seen.has(target)) return;
        seen.add(target);
        const title = heading.textContent.trim();
        const text = card ? card.textContent : collectHeadingText(heading);
        searchIndex.push({ page: pageName, pageTitle: page.title, target, title, text: cleanText(text).slice(0, 1100) });
      });
    }
    searchIndexReady = true;
    return searchIndex;
  })().catch(error => {
    searchIndexPromise = null;
    throw error;
  });
  return searchIndexPromise;
}

function collectHeadingText(heading) {
  const level = Number(heading.tagName.slice(1));
  const pieces = [heading.textContent];
  let cursor = heading.nextElementSibling;
  while (cursor && pieces.join(' ').length < 1200) {
    if (/^H[1-4]$/.test(cursor.tagName) && Number(cursor.tagName.slice(1)) <= level) break;
    pieces.push(cursor.textContent);
    cursor = cursor.nextElementSibling;
  }
  return pieces.join(' ');
}

async function runGlobalSearch(query) {
  const normalizedQuery = normalize(query);
  if (normalizedQuery.length < 2) {
    closeSearchPanel();
    return;
  }
  searchPanel.hidden = false;
  search.setAttribute('aria-expanded', 'true');
  searchCount.textContent = 'Собираю индекс…';
  searchResults.innerHTML = '<p class="search-wait">Ищу во всех разделах…</p>';

  try {
    await buildSearchIndex();
    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
    const ranked = searchIndex.map(entry => {
      const title = normalize(entry.title);
      const text = normalize(entry.text);
      let score = 0;
      if (title === normalizedQuery) score += 160;
      if (title.includes(normalizedQuery)) score += 90;
      if (text.includes(normalizedQuery)) score += 35;
      tokens.forEach(token => {
        if (title.includes(token)) score += 24;
        if (text.includes(token)) score += 6;
      });
      return { ...entry, score };
    }).filter(entry => entry.score > 0).sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, 'ru')).slice(0, 14);

    searchCount.textContent = ranked.length ? `Лучшие результаты: ${ranked.length}` : 'Ничего не найдено';
    searchResults.innerHTML = ranked.length ? ranked.map(entry => {
      const snippet = makeSnippet(entry.text, tokens);
      return `<a href="#${entry.page}?target=${encodeURIComponent(entry.target)}"><span>${escapeHtml(entry.pageTitle)}</span><strong>${highlightText(entry.title, tokens)}</strong><p>${highlightText(snippet, tokens)}</p></a>`;
    }).join('') : '<p class="search-wait">Попробуй имя, номер сцены, место или правило мира.</p>';
  } catch {
    searchCount.textContent = 'Ошибка поиска';
    searchResults.innerHTML = '<p class="search-wait">Индекс не загрузился. Обнови страницу и попробуй снова.</p>';
  }
}

function makeSnippet(text, tokens) {
  const normalizedText = normalize(text);
  const positions = tokens.map(token => normalizedText.indexOf(token)).filter(position => position >= 0);
  const start = positions.length ? Math.max(0, Math.min(...positions) - 90) : 0;
  const raw = cleanText(text).slice(start, start + 260);
  return `${start > 0 ? '…' : ''}${raw}${start + 260 < text.length ? '…' : ''}`;
}

function highlightText(value, tokens) {
  let escaped = escapeHtml(value);
  tokens.filter(token => token.length > 1).sort((a, b) => b.length - a.length).forEach(token => {
    escaped = escaped.replace(new RegExp(`(${escapeRegExp(token)})`, 'giu'), '<mark>$1</mark>');
  });
  return escaped;
}

function closeSearchPanel() {
  searchPanel.hidden = true;
  search.setAttribute('aria-expanded', 'false');
}

function linkifyEntities(root) {
  const excluded = 'a, button, input, textarea, select, option, code, pre, h1, h2, h3, h4, .tag, .pill, .scene-number, .portrait-frame, summary';
  entityLinks.forEach(entity => {
    const nodes = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) nodes.push(walker.currentNode);
    let linked = false;
    for (const node of nodes) {
      if (linked || !node.parentElement || node.parentElement.closest(excluded)) continue;
      const match = findEntityMatch(node.textContent, entity.variants);
      if (!match) continue;
      const link = document.createElement('a');
      link.className = 'entity-link';
      link.href = entity.href;
      link.textContent = node.textContent.slice(match.index, match.index + match.length);
      const before = document.createTextNode(node.textContent.slice(0, match.index));
      const after = document.createTextNode(node.textContent.slice(match.index + match.length));
      node.replaceWith(before, link, after);
      linked = true;
    }
  });
}

function findEntityMatch(text, variants) {
  const lower = text.toLocaleLowerCase('ru');
  for (const variant of [...variants].sort((a, b) => b.length - a.length)) {
    const needle = variant.toLocaleLowerCase('ru');
    let from = 0;
    while (from < lower.length) {
      const index = lower.indexOf(needle, from);
      if (index < 0) break;
      const before = lower[index - 1] || '';
      const after = lower[index + needle.length] || '';
      if (!/[а-яёa-z0-9]/i.test(before) && !/[а-яёa-z0-9]/i.test(after)) return { index, length: needle.length };
      from = index + needle.length;
    }
  }
  return null;
}

function focusTarget(rawTarget) {
  const targetId = decodeURIComponent(rawTarget);
  const target = document.getElementById(targetId);
  if (!target) return;
  target.closest('details')?.setAttribute('open', '');
  let ancestor = target.parentElement?.closest('details');
  while (ancestor) {
    ancestor.open = true;
    ancestor = ancestor.parentElement?.closest('details');
  }
  target.classList.add('deep-link-target');
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  setTimeout(() => target.classList.remove('deep-link-target'), 2200);
}

function applyReadingSettings(settings = readReadingSettings()) {
  document.documentElement.dataset.font = settings.font;
  document.documentElement.dataset.width = settings.width;
  document.documentElement.dataset.spacing = settings.spacing;
  readingPanel.querySelectorAll('[data-setting]').forEach(group => {
    const value = settings[group.dataset.setting];
    group.querySelectorAll('button').forEach(button => button.classList.toggle('active', button.dataset.value === value));
  });
}

function readReadingSettings() {
  return readJson('rd-reading-settings', { font: 'normal', width: 'normal', spacing: 'normal' });
}

function updateReadingSetting(key, value) {
  const settings = readReadingSettings();
  settings[key] = value;
  localStorage.setItem('rd-reading-settings', JSON.stringify(settings));
  applyReadingSettings(settings);
}

function openMenu() {
  sidebar.classList.add('open');
  scrim.hidden = false;
  menuButton.setAttribute('aria-expanded', 'true');
}

function closeMenu() {
  sidebar.classList.remove('open');
  scrim.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('rd-theme', theme);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 1800);
}

function updateScrollUi() {
  const root = document.documentElement;
  const max = Math.max(1, root.scrollHeight - innerHeight);
  progress.style.width = `${Math.min(100, scrollY / max * 100)}%`;
  toTop.classList.toggle('visible', scrollY > 600);
}

function slugify(value) {
  return String(value).toLocaleLowerCase('ru').replace(/ё/g, 'е').replace(/[^a-zа-я0-9]+/gi, '-').replace(/^-|-$/g, '').slice(0, 90);
}

function normalize(value) {
  return cleanText(value).toLocaleLowerCase('ru').replace(/ё/g, 'е');
}

function cleanText(value) {
  return String(value || '').replace(/\s+/g, ' ').trim();
}

function capitalize(value) {
  return value.charAt(0).toLocaleUpperCase('ru') + value.slice(1);
}

function makeInitials(name) {
  return name.split(/\s+/).slice(0, 2).map(part => part[0]).join('').toLocaleUpperCase('ru');
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]);
}

function normalizeCredential(value) {
  return String(value || '').trim().toLocaleLowerCase('ru-RU');
}

function accessIsGranted() {
  try {
    return sessionStorage.getItem('rd-access-granted-v1') === 'yes';
  } catch {
    return false;
  }
}

function unlockSite() {
  try {
    sessionStorage.setItem('rd-access-granted-v1', 'yes');
  } catch {
    // В режиме без sessionStorage вход всё равно действует до обновления страницы.
  }
  document.body.classList.remove('site-locked');
  accessGate?.setAttribute('aria-hidden', 'true');
  accessError.textContent = '';
  loadPage();
  updateScrollUi();
}

const ACCESS_GATE_ENABLED = false;

function initializeAccess() {
  if (!ACCESS_GATE_ENABLED) {
    document.body.classList.remove('site-locked');
    accessGate?.setAttribute('aria-hidden', 'true');
    accessError.textContent = '';
    loadPage();
    updateScrollUi();
    return;
  }

  if (accessIsGranted()) {
    unlockSite();
    return;
  }
  accessName?.focus();
}

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

content.addEventListener('click', event => {
  const filterButton = event.target.closest('[data-filter-target]');
  if (filterButton) applyCardFilter(filterButton);

  const relationButton = event.target.closest('[data-relation-filter]');
  if (relationButton) {
    content.querySelectorAll('[data-relation-filter]').forEach(button => button.classList.remove('active'));
    relationButton.classList.add('active');
    renderRelationshipGraph(relationButton.dataset.relationFilter);
  }

  const foldButton = event.target.closest('[data-fold-action]');
  if (foldButton) {
    content.querySelectorAll('.section-fold').forEach(details => { details.open = foldButton.dataset.foldAction === 'open'; });
  }

  const auditSeverity = event.target.closest('[data-audit-severity]');
  if (auditSeverity) {
    currentAuditSeverity = auditSeverity.dataset.auditSeverity;
    content.querySelectorAll('[data-audit-severity]').forEach(button => button.classList.remove('active'));
    auditSeverity.classList.add('active');
    applyAuditFilters();
  }

  const auditAction = event.target.closest('[data-audit-action]');
  if (auditAction) {
    content.querySelectorAll('.audit-issue:not([hidden])').forEach(details => { details.open = auditAction.dataset.auditAction === 'open'; });
  }
});

content.addEventListener('change', event => {
  if (event.target.matches('[data-scene-character], [data-scene-block]')) applySceneFilters();
  if (event.target.matches('[data-workbench-stage], [data-workbench-check]')) saveWorkbench(event.target.closest('[data-workbench]'));

  if (event.target.matches('[data-audit-state]')) {
    const code = event.target.dataset.auditState;
    const issue = event.target.closest('.audit-issue');
    issue.dataset.state = event.target.value;
    localStorage.setItem(`rd-audit-state:${code}`, event.target.value);
    applyAuditFilters();
  }

  if (event.target.matches('[data-audit-state-filter]')) {
    currentAuditState = event.target.value;
    applyAuditFilters();
  }

  if (event.target.matches('[data-decision-state]')) {
    localStorage.setItem(event.target.dataset.decisionState, event.target.value);
    event.target.closest('.decision-card').dataset.decisionState = event.target.value;
  }
});

content.addEventListener('input', event => {
  if (event.target.matches('[data-workbench-notes]')) saveWorkbench(event.target.closest('[data-workbench]'));
});

navigation.addEventListener('click', event => {
  const link = event.target.closest('a[data-page]');
  if (!link) return;
  if (location.hash === link.getAttribute('href')) loadPage(link.dataset.page);
});

addEventListener('hashchange', () => loadPage());
addEventListener('scroll', updateScrollUi, { passive: true });

let searchTimer;
search.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => runGlobalSearch(search.value), 110);
});
search.addEventListener('focus', () => { if (search.value.trim().length >= 2) runGlobalSearch(search.value); });
searchResults.addEventListener('click', () => {
  search.value = '';
  closeSearchPanel();
});

menuButton.addEventListener('click', () => sidebar.classList.contains('open') ? closeMenu() : openMenu());
scrim.addEventListener('click', closeMenu);
toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
mobileSearchButton.addEventListener('click', () => { search.focus(); scrollTo({ top: 0, behavior: 'smooth' }); });

themeButton.addEventListener('click', () => {
  const current = document.documentElement.dataset.theme || 'dark';
  setTheme(current === 'dark' ? 'light' : 'dark');
});

readingButton.addEventListener('click', () => { readingPanel.hidden = !readingPanel.hidden; });
readingClose.addEventListener('click', () => { readingPanel.hidden = true; });
readingReset.addEventListener('click', () => {
  localStorage.removeItem('rd-reading-settings');
  applyReadingSettings({ font: 'normal', width: 'normal', spacing: 'normal' });
});
readingPanel.addEventListener('click', event => {
  const button = event.target.closest('[data-setting] button');
  if (!button) return;
  updateReadingSetting(button.closest('[data-setting]').dataset.setting, button.dataset.value);
});

copyLinkButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    showToast('Ссылка скопирована');
  } catch {
    showToast('Не удалось скопировать ссылку');
  }
});

document.addEventListener('click', event => {
  if (!event.target.closest('#searchShell')) closeSearchPanel();
  if (!event.target.closest('#readingPanel') && !event.target.closest('#readingButton')) readingPanel.hidden = true;
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeMenu();
    closeSearchPanel();
    readingPanel.hidden = true;
  }
  if ((event.ctrlKey || event.metaKey) && event.key.toLocaleLowerCase() === 'k') {
    event.preventDefault();
    search.focus();
  }
  if (event.key === '/' && document.activeElement !== search && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '')) {
    event.preventDefault();
    search.focus();
  }
});

accessForm?.addEventListener('submit', event => {
  event.preventDefault();
  const validName = normalizeCredential(accessName.value) === 'эрес';
  const validPassword = normalizeCredential(accessPassword.value) === 'эйра';
  if (validName && validPassword) {
    unlockSite();
    return;
  }
  accessError.textContent = 'Неверное имя или пароль.';
  accessPassword.value = '';
  accessPassword.focus();
});

setTheme(localStorage.getItem('rd-theme') || 'dark');
applyReadingSettings();
initializeAccess();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
