(() => {
  const themeButton = document.querySelector('.theme-toggle');
  function updateThemeLabel() {
    const dark = document.documentElement.dataset.theme === 'dark';
    themeButton.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
    themeButton.title = `Switch to ${dark ? 'light' : 'dark'} theme`;
  }
  themeButton.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('sizhe-theme', theme); } catch (_) {}
    updateThemeLabel();
  });
  updateThemeLabel();

  const menuButton = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.main-menu');
  function closeMenu() {
    menu.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  }
  menuButton.addEventListener('click', () => {
    const open = !menu.classList.contains('open');
    menu.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      closeMenu();
      menuButton.focus();
    }
  });

  const papers = [...document.querySelectorAll('.paper')];
  const filters = [...document.querySelectorAll('[data-filter]')];
  function selectFilter(filter) {
    filters.forEach(button => {
      const active = button.dataset.filter === filter;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    papers.forEach(paper => { paper.hidden = filter !== 'all' && paper.dataset.area !== filter; });
    const count = papers.filter(paper => !paper.hidden).length;
    document.getElementById('filter-status').textContent = filter === 'all'
      ? `Showing all ${count} papers.`
      : `Showing ${count} papers on ${filter === 'memory' ? 'personal agents' : 'coding agents'}.`;
  }
  filters.forEach(button => button.addEventListener('click', () => selectFilter(button.dataset.filter)));

  const navLinks = [...document.querySelectorAll('.main-menu a[href^="#"]')];
  const sections = navLinks.map(link => document.querySelector(link.getAttribute('href')));
  let framePending = false;
  function updateNavigation() {
    let current = sections[0];
    sections.forEach(section => { if (section.getBoundingClientRect().top <= 150) current = section; });
    navLinks.forEach(link => {
      const active = link.getAttribute('href') === `#${current.id}`;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    framePending = false;
  }
  window.addEventListener('scroll', () => {
    if (!framePending) { framePending = true; requestAnimationFrame(updateNavigation); }
  }, { passive: true });
  updateNavigation();
})();
