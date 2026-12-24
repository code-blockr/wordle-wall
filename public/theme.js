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

function markActiveTheme() {
  document.querySelectorAll('[data-set-theme]').forEach(btn => {
    btn.setAttribute('aria-pressed', btn.dataset.setTheme === document.documentElement.dataset.theme)
  })
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
  markActiveTheme()
  window.dispatchEvent(new Event('themechange'))
}

function setTheme(theme) {
  try {
    if (theme === systemTheme()) localStorage.removeItem('theme')
    else localStorage.setItem('theme', theme)
  } catch (_) {}
  applyTheme(theme)
}

// Runs before the page draws, so dark mode doesn't flash white first
applyTheme(savedTheme() || systemTheme())
systemDark.addEventListener('change', () => applyTheme(savedTheme() || systemTheme()))
window.addEventListener('storage', e => {
  if (e.key === 'theme' || e.key === null) applyTheme(savedTheme() || systemTheme())
})
document.addEventListener('DOMContentLoaded', markActiveTheme)
