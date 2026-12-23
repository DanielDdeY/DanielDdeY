import { createContext, useContext } from 'react'
import type { Lang } from '../data/profile'
import { strings } from '../i18n/strings'

export type Theme = 'light' | 'dark'
type Preferences = {
  lang: Lang
  theme: Theme
  setLang: (lang: Lang) => void
  setTheme: (theme: Theme) => void
}
export const PreferencesContext = createContext<Preferences | null>(null)
export function usePreferences() {
  const value = useContext(PreferencesContext)
  if (!value) throw new Error('Missing PreferencesContext')
  return { ...value, t: (key: keyof typeof strings) => strings[key][value.lang] }
}
export function read(key: string) {
  try {
    return localStorage.getItem('di-' + key)
  } catch {
    return null
  }
}
export function save(key: string, value: string) {
  try {
    localStorage.setItem('di-' + key, value)
  } catch {
    /* Private browsing may disable storage. */
  }
}
