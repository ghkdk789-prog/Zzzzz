const pages = {
  overview: {
    title: 'Сводка',
    kicker: 'Память проекта',
    file: 'content/overview.html'
  },
  canon: {
    title: 'Канон мира',
    kicker: 'Актуальная версия',
    file: 'content/canon.html',
    notice: 'Зелёная метка означает закреплённый канон. Жёлтая — рабочее решение. Красная — вопрос, который ещё нельзя считать фактом.'
  },
  characters: {
    title: 'Персонажи',
    kicker: 'Люди и линии',
    file: 'content/characters.html'
  },
  scenes: {
    title: 'Карта сцен',
    kicker: 'Первая книга',
    file: 'content/scenes.html',
    notice: 'Текущая нумерация учитывает отдельную ночную сцену Сайрена: Камень Имён теперь №31, «Утро после сигнала» — №32, прибытие дивизии — №33.'
  },
  duels: {
    title: 'Словесные дуэли',
    kicker: 'Правила и сцена 25',
    files: ['content/duels-overview.html', 'content/duels-full.html'],
    notice: 'Ниже — согласованная редакция «Разбитой души» от 10 июля 2026 года. Тайные ключи отменены; публичные опоры — действующая версия.'
  },
  audit: {
    title: 'Несостыковки',
    kicker: 'Полный аудит 1–31',
    file: 'content/audit-full.html',
    notice: 'Аудит выполнен до включения отдельной сцены Сайрена. Поэтому старые №30 и №31 сейчас соответствуют №31 и №32. Замечания не исправлены автоматически и остаются реестром задач.'
  },
  questions: {
    title: 'Открытые решения',
    kicker: 'Что ещё закрепить',
    file: 'content/questions.html'
  },
  narveyr: {
    title: 'Нарвейр',
    kicker: 'Рабочий канон языка',
    file: 'content/narveyr-full.html',
    notice: 'Нарвейр пока считается рабочим каноном версии 1.0: его можно расширять, но существующие слова и грамматику лучше не менять без отдельного решения.'
  },
  archive: {
    title: 'Старые слои',
    kicker: 'История канона',
    file: 'content/archive.html',
    notice: 'Этот раздел хранит отменённые и прежние версии только как память. Они не должны автоматически возвращаться в художественный текст.'
  },
  legacyMap: {
    title: 'Карта 1–73 от 11 июля',
    kicker: 'Архивная рабочая карта',
    file: 'content/legacy-map-full.html',
    notice: 'Архивная карта создана до отдельной сцены Сайрена и до нового плана 33–40. Использовать её после сцены 32 можно только как склад будущих сюжетных узлов.'
  }
};

const content = document.querySelector('#pageContent');
const notice = document.querySelector('#pageNotice');
const sectionTitle = document.querySelector('#sectionTitle');
const sectionKicker = document.querySelector('#sectionKicker');
const navigation = document.querySelector('#navigation');
const search = document.querySelector('#siteSearch');
const searchEmpty = document.querySelector('#searchEmpty');
const sidebar = document.querySelector('#sidebar');
const scrim = document.querySelector('#scrim');
const menuButton = document.querySelector('#menuButton');
const themeButton = document.querySelector('#themeButton');
const copyLinkButton = document.querySelector('#copyLinkButton');
const toTop = document.querySelector('#toTop');
const progress = document.querySelector('#readingProgress');
const toast = document.querySelector('#toast');
const cache = new Map();

function getPageName() {
  const hash = location.hash.replace(/^#/, '').split('?')[0];
  return pages[hash] ? hash : 'overview';
}

async function loadPage(name = getPageName()) {
  const page = pages[name] || pages.overview;
  document.title = `${page.title} — Разбитая душа`;
  sectionTitle.textContent = page.title;
  sectionKicker.textContent = page.kicker;
  search.value = '';
  searchEmpty.hidden = true;
  notice.hidden = !page.notice;
  notice.textContent = page.notice || '';

  navigation.querySelectorAll('a').forEach(link => {
    link.classList.toggle('active', link.dataset.page === name);
  });

  closeMenu();
  content.innerHTML = '<div class="loading"><span></span><p>Открываю память проекта…</p></div>';

  try {
    const pageFiles = page.files || [page.file];
    const fragments = await Promise.all(pageFiles.map(async file => {
      let fragment = cache.get(file);
      if (fragment) return fragment;
      const response = await fetch(file, { cache: 'no-cache' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      fragment = await response.text();
      cache.set(file, fragment);
      return fragment;
    }));
    const html = fragments.join('\n<hr>\n');
    content.innerHTML = html;
    enhanceDocument();
    scrollTo({ top: 0, behavior: 'instant' });
  } catch (error) {
    content.innerHTML = `<div class="callout danger"><h2>Раздел не открылся</h2><p>Обновите страницу. Техническая причина: ${escapeHtml(error.message)}</p></div>`;
  }
}

function enhanceDocument() {
  content.querySelectorAll('h2, h3').forEach((heading, index) => {
    if (!heading.id) heading.id = slugify(heading.textContent) || `section-${index + 1}`;
  });

  content.querySelectorAll('[data-filter-target]').forEach(button => {
    button.addEventListener('click', () => applyCardFilter(button));
  });

  content.querySelectorAll('a[href^="#"]').forEach(link => {
    const id = link.getAttribute('href').slice(1);
    if (!id || pages[id]) return;
    link.addEventListener('click', event => {
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function applyCardFilter(button) {
  const group = button.closest('.filter-bar');
  const selector = button.dataset.filterTarget;
  const value = button.dataset.filterValue;
  group?.querySelectorAll('.filter-button').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  content.querySelectorAll(selector).forEach(card => {
    card.hidden = value !== 'all' && card.dataset.status !== value;
  });
}

function filterCurrentPage(query) {
  const normalized = query.trim().toLocaleLowerCase('ru');
  const candidates = [...content.querySelectorAll(':scope > p, :scope > ul, :scope > ol, .card, .character-card, .scene-card, .decision-card, .timeline article, h2, h3, h4, table tr')];
  let visible = 0;

  content.querySelectorAll('.search-hidden, .search-hit').forEach(node => {
    node.classList.remove('search-hidden', 'search-hit');
  });

  if (!normalized) {
    searchEmpty.hidden = true;
    return;
  }

  candidates.forEach(node => {
    const match = node.textContent.toLocaleLowerCase('ru').includes(normalized);
    node.classList.toggle('search-hidden', !match);
    node.classList.toggle('search-hit', match);
    if (match) visible += 1;
  });

  searchEmpty.hidden = visible > 0;
}

function slugify(value) {
  return value
    .toLocaleLowerCase('ru')
    .replace(/ё/g, 'е')
    .replace(/[^a-zа-я0-9]+/gi, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]);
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

navigation.addEventListener('click', event => {
  const link = event.target.closest('a[data-page]');
  if (!link) return;
  if (location.hash === link.getAttribute('href')) loadPage(link.dataset.page);
});

addEventListener('hashchange', () => loadPage());
addEventListener('scroll', updateScrollUi, { passive: true });
search.addEventListener('input', () => filterCurrentPage(search.value));
menuButton.addEventListener('click', () => sidebar.classList.contains('open') ? closeMenu() : openMenu());
scrim.addEventListener('click', closeMenu);
toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

themeButton.addEventListener('click', () => {
  const current = document.documentElement.dataset.theme || 'dark';
  setTheme(current === 'dark' ? 'light' : 'dark');
});

copyLinkButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    showToast('Ссылка скопирована');
  } catch {
    showToast('Не удалось скопировать ссылку');
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
  if (event.key === '/' && document.activeElement !== search) {
    event.preventDefault();
    search.focus();
  }
});

setTheme(localStorage.getItem('rd-theme') || 'dark');
loadPage();
updateScrollUi();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
