const systemDark = window.matchMedia('(prefers-color-scheme: dark)')

function systemTheme() {
  return systemDark.matches ? 'dark' : 'light'
}

function savedTheme() {
  try {
    const saved = localStorage.getItem('theme')
    return saved === 'dark' || saved === 'light' ? saved : null
  } catch (_) {
    return null
  }
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
  window.dispatchEvent(new Event('themechange'))
}

function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
  try {
    if (next === systemTheme()) localStorage.removeItem('theme')
    else localStorage.setItem('theme', next)
  } catch (_) {}
  applyTheme(next)
}

// Runs before the page draws, so dark mode doesn't flash white first
applyTheme(savedTheme() || systemTheme())
systemDark.addEventListener('change', () => applyTheme(savedTheme() || systemTheme()))
window.addEventListener('storage', e => {
  if (e.key === 'theme' || e.key === null) applyTheme(savedTheme() || systemTheme())
})
