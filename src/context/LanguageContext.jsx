import { createContext, useContext, useState, useEffect } from 'react'

const LanguageContext = createContext(null)

const languages = {
  en: { code: 'en', name: 'English', flag: '🇬🇧' },
  zu: { code: 'zu', name: 'isiZulu', flag: '🇿🇦' },
  xh: { code: 'xh', name: 'isiXhosa', flag: '🇿🇦' },
  af: { code: 'af', name: 'Afrikaans', flag: '🇿🇦' }
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en')

  useEffect(() => {
    const savedLang = localStorage.getItem('growForward_language') || 'en'
    setLanguage(savedLang)
  }, [])

  const changeLanguage = (langCode) => {
    setLanguage(langCode)
    localStorage.setItem('growForward_language', langCode)
  }

  return (
    <LanguageContext.Provider value={{ language, languages, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}

