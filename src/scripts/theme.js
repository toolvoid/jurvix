(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  let saved;
  try { saved = localStorage.getItem('jurvix-theme'); } catch {}
  let choice = saved === 'light' || saved === 'dark' ? saved : null;
  const apply = () => {
    const theme = choice ?? (system.matches ? 'dark' : 'light');
    root.dataset.theme = theme;
    document.querySelector('.theme-toggle')?.setAttribute('aria-pressed', String(theme === 'dark'));
  };
  apply();
  document.addEventListener('DOMContentLoaded', apply, { once: true });
  system.addEventListener('change', () => { if (!choice) apply(); });
  document.addEventListener('click', (event) => {
    if (!event.target.closest?.('.theme-toggle')) return;
    choice = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('jurvix-theme', choice); } catch {}
    apply();
  });
})();
