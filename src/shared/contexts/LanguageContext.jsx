import { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';

const LanguageContext = createContext();

export const LANGUAGES = {
  ES: 'es',
  EN: 'en',
  AR: 'ar',
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    if (typeof window === 'undefined') return LANGUAGES.ES;

    // 1. Saved preference
    const saved = localStorage.getItem('language');
    if (saved && Object.values(LANGUAGES).includes(saved)) return saved;

    // 2. Browser language
    const browserLang = navigator.language.slice(0, 2).toLowerCase();
    if (browserLang === 'en') return LANGUAGES.EN;

    // 3. Default
    return LANGUAGES.ES;
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === LANGUAGES.AR ? 'rtl' : 'ltr';
  }, [language]);

  const toggleLanguage = useCallback(() => {
    setLanguage(prev => {
      if (prev === LANGUAGES.ES) return LANGUAGES.EN;
      if (prev === LANGUAGES.EN) return LANGUAGES.AR;
      return LANGUAGES.ES;
    });
  }, []);

  const setLang = useCallback((lang) => {
    if (Object.values(LANGUAGES).includes(lang)) setLanguage(lang);
  }, []);

  const value = useMemo(() => ({ language, toggleLanguage, setLanguage: setLang }), [language, toggleLanguage, setLang]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}