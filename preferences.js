// Apply the saved palette before the opening animation or page can paint.
function saved(key, fallback) {
  try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Local previews may block storage. */ }
}

const systemTheme = matchMedia('(prefers-color-scheme: dark)');
let chosenTheme = saved('portfolio-theme', null);
if (chosenTheme !== 'dark' && chosenTheme !== 'light') chosenTheme = null;

function setTheme() {
  const theme = chosenTheme || (systemTheme.matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#1b1b19' : '#f8f7f3';
}
setTheme();
