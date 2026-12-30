(() => {
  const root = document.documentElement;
  const theme = document.querySelector('.theme');
  const dark = matchMedia('(prefers-color-scheme: dark)');
  const preferred = () => (dark.matches ? 'dark' : 'light');
  function showTheme(value) {
    root.dataset.theme = value;
    theme.setAttribute('aria-pressed', String(value === 'dark'));
  }
  let manual = !!root.dataset.theme;
  showTheme(root.dataset.theme || preferred());
  theme.hidden = false;
  theme.addEventListener('click', () => {
    manual = true;
    showTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    try { localStorage.setItem('zj-theme', root.dataset.theme); } catch (_) {}
  });
  dark.addEventListener('change', () => { if (!manual) showTheme(preferred()); });

  const menu = document.querySelector('.menu');
  const nav = document.querySelector('#links');
  const compact = matchMedia('(max-width: 720px)');
  function toggleMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.hidden = compact.matches && !open;
  }
  function resetMenu() {
    menu.hidden = !compact.matches;
    toggleMenu(false);
  }
  resetMenu();
  compact.addEventListener('change', resetMenu);
  menu.addEventListener('click', () => toggleMenu(nav.hidden));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      toggleMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target) && compact.matches) toggleMenu(false);
  });

  const filters = document.querySelector('.filters');
  if (!filters) return;
  const query = filters.querySelector('input');
  const year = filters.querySelector('select');
  const reset = filters.querySelector('button');
  const groups = Array.from(document.querySelectorAll('.year'), section => ({
    section,
    works: Array.from(section.querySelectorAll('.paper'), paper => ({
      paper,
      keys: [section.dataset.year, ...Array.from(
        paper.querySelectorAll('.byline,h3,.authors'), el => el.textContent
      )].join(' ').toLowerCase()
    }))
  }));
  function update() {
    const tokens = query.value.trim().toLowerCase().split(/\s+/);
    let count = 0;
    for (const { section, works } of groups) {
      const matchesYear = !year.value || section.dataset.year === year.value;
      const start = count;
      for (const { paper, keys } of works) {
        paper.hidden = !matchesYear || !tokens.every(token => keys.includes(token));
        if (!paper.hidden) count++;
      }
      section.hidden = count === start;
    }
    reset.disabled = !query.value && !year.value;
    document.querySelector('.no-results').hidden = count > 0;
    document.querySelector('#count').textContent = count + (count === 1 ? ' publication' : ' publications');
  }
  filters.hidden = false;
  query.addEventListener('input', update);
  year.addEventListener('change', update);
  reset.addEventListener('click', () => {
    query.value = '';
    year.value = '';
    update();
    query.focus();
  });
  update();
})();
