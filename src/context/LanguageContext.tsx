import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Language, LocalizedText } from '../types/portfolio'

interface LanguageContextValue {
  lang: Language
  setLang: (lang: Language) => void
  t: (text: LocalizedText) => string
}

const STORAGE_KEY = 'at_portfolio_lang'

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved === 'es' || saved === 'en') return saved
    } catch {
      // ignore storage errors
    }
    return 'es'
  })

  const setLang = (next: Language) => {
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // ignore storage errors
    }
  }

  useEffect(() => {
    document.documentElement.lang = lang
    document.title =
      lang === 'es'
        ? 'Alejandro Torres — Desarrollador de Software'
        : 'Alejandro Torres — Software Developer'
  }, [lang])

  const t = (text: LocalizedText) => text[lang]

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
