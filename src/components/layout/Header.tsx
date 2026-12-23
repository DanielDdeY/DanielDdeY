import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, Sun, Moon, Languages } from 'lucide-react'
import { sections } from '../../i18n/strings'
import { usePreferences } from '../../hooks/preferences'

export function Header() {
  const { t, lang, theme, setTheme, setLang } = usePreferences()
  const [open, toggle] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const next = lang === 'es' ? 'en' : 'es'
  return (
    <header
      className="bar"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false)
      }}
      onKeyDown={(e) => {
        if (open && e.key === 'Escape') {
          toggle(false)
          button.current?.focus()
        }
      }}
    >
      <Link
        aria-label={'DI. · ' + t('home')}
        className="brand"
        to="/"
        onClick={() => toggle(false)}
      >
        DI<span>.</span>
      </Link>
      <button
        className="square menu-btn"
        aria-expanded={open}
        aria-controls="main-links"
        aria-label={t('menu')}
        ref={button}
        onClick={() => toggle(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav id="main-links" className={open ? 'links expanded' : 'links'} aria-label={t('nav')}>
        {sections.map((key) => (
          <Link key={key} to={'/#' + key} onClick={() => toggle(false)}>
            {t(key)}
          </Link>
        ))}
      </nav>
      <div className="settings">
        <button
          className="language"
          lang={next}
          aria-label={next === 'en' ? 'EN · Switch to English' : 'ES · Cambiar a español'}
          title={next === 'en' ? 'English' : 'Español'}
          onClick={() => setLang(next)}
        >
          <Languages size={17} />
          {next.toUpperCase()}
        </button>
        <button
          className="square"
          aria-label={t(theme === 'dark' ? 'light' : 'dark')}
          title={t(theme === 'dark' ? 'light' : 'dark')}
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        >
          {theme === 'dark' ? <Sun /> : <Moon />}
        </button>
      </div>
    </header>
  )
}
