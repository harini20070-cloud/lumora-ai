import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Language } from '../types';
import { LANGUAGES } from '../data';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  languages: Language[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const stored = localStorage.getItem('lumora-lang');
    if (stored) {
      const found = LANGUAGES.find(l => l.code === stored);
      if (found) return found;
    }
    const browserLang = navigator.language.split('-')[0];
    return LANGUAGES.find(l => l.code === browserLang) ?? LANGUAGES[0];
  });

  useEffect(() => {
    localStorage.setItem('lumora-lang', language.code);
    document.documentElement.setAttribute('lang', language.code);
    document.documentElement.setAttribute('dir', language.dir);
  }, [language]);

  const setLanguage = (lang: Language) => setLanguageState(lang);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, languages: LANGUAGES }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
