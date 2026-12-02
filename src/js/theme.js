/**
 * Dark / light theme.
 *
 * Until the visitor clicks the toggle, the site follows their OS setting (live).
 * Only an explicit toggle is saved. The initial theme is applied by an inline
 * script in layouts/base.njk to avoid a flash; keep STORAGE_KEY in sync with it.
 */
const STORAGE_KEY = 'portfolio-theme';
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

function getSavedTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch (_) {
    return null;
  }
}

export function initTheme() {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');

  function applyTheme(theme) {
    root.dataset.theme = theme;
    toggle?.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
  }

  applyTheme(getSavedTheme() || (systemDark.matches ? 'dark' : 'light'));

  systemDark.addEventListener('change', (e) => {
    if (!getSavedTheme()) applyTheme(e.matches ? 'dark' : 'light');
  });

  toggle?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (_) {}
  });
}
