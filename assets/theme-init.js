(() => {
  let theme = 'light';
  try { theme = localStorage.getItem('sizhe-theme') || 'light'; } catch (_) {}
  document.documentElement.dataset.theme = theme === 'dark' ? 'dark' : 'light';
})();
