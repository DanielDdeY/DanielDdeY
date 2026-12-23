import { useEffect, useState, useSyncExternalStore } from 'react'
import { HashRouter } from 'react-router-dom'
import { PreferencesContext, read, save, type Theme } from './hooks/preferences'
import type { Lang } from './data/profile'
import { AppRouter } from './routes/AppRouter'

const preferred = window.matchMedia?.('(prefers-color-scheme: dark)')
function subscribe(update: () => void) {
  preferred?.addEventListener('change', update)
  return () => preferred?.removeEventListener('change', update)
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => (read('lang') === 'en' ? 'en' : 'es'))
  const [override, setTheme] = useState<Theme | null>(() => {
    const saved = read('theme')
    return saved === 'dark' || saved === 'light' ? saved : null
  })
  const dark = useSyncExternalStore(subscribe, () => preferred?.matches ?? false)
  const theme = override ?? (dark ? 'dark' : 'light')
  useEffect(() => {
    document.documentElement.lang = lang
    save('lang', lang)
  }, [lang])
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    if (override) save('theme', override)
  }, [theme, override])
  return (
    <PreferencesContext.Provider value={{ lang, setLang, theme, setTheme }}>
      <HashRouter>
        <AppRouter />
      </HashRouter>
    </PreferencesContext.Provider>
  )
}
