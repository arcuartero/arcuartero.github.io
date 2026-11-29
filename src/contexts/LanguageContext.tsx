import React, { createContext, useContext } from 'react';
import es from '../translations/es.json';
import en from '../translations/en.json';
import fr from '../translations/fr.json';
import { switchLanguagePath } from '../site';

export type Language = 'es' | 'en' | 'fr';

export const LANGUAGES: Language[] = ['es', 'en', 'fr'];

export const translationsByLanguage: Record<Language, Record<string, string>> = { es, en, fr };

// Each language lives on its own URL so search engines and AI crawlers can index it:
// "/" -> es, "/en/" -> en, "/fr/" -> fr
export const pathForLanguage = (language: Language): string =>
  language === 'es' ? '/' : `/${language}/`;

export const languageFromPath = (pathname: string): Language => {
  const segment = pathname.split('/').filter(Boolean)[0];
  return segment === 'en' || segment === 'fr' ? segment : 'es';
};

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider: React.FC<{ children: React.ReactNode; language: Language }> = ({
  children,
  language,
}) => {
  const translations = translationsByLanguage[language];

  const setLanguage = (next: Language) => {
    if (next === language || typeof window === 'undefined') return;
    try {
      localStorage.setItem('preferredLanguage', next);
    } catch {
      // ignore storage errors
    }
    window.location.assign(switchLanguagePath(window.location.pathname, next) + window.location.hash);
  };

  const t = (key: string): string => translations[key] || key;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
