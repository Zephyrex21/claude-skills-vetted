/* Synchronous initial theme prevents a flash before CSS loads. */
(function () {
  let theme;
  try { theme = localStorage.getItem('skillvault-theme'); } catch (_) {}
  if (theme !== 'dark' && theme !== 'light') {
    theme = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  document.documentElement.dataset.theme = theme;
})();
