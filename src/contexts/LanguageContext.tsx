import React, { createContext, useContext } from 'react';
import es from '../translations/es.json';
import en from '../translations/en.json';
import fr from '../translations/fr.json';
import type { PageKey } from '../site';

export type Language = 'es' | 'en' | 'fr';

export const LANGUAGES: Language[] = ['es', 'en', 'fr'];

export const translationsByLanguage: Record<Language, Record<string, string>> = { es, en, fr };

// Each language lives on its own URL: "/" -> es, "/en/..." -> en, "/fr/..." -> fr
export const languageFromPath = (pathname: string): Language => {
  const segment = pathname.split('/').filter(Boolean)[0];
  return segment === 'en' || segment === 'fr' ? segment : 'es';
};

interface LanguageContextType {
  language: Language;
  /** The page being shown, so components can link to it in other languages. */
  page: PageKey | null;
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

export const LanguageProvider: React.FC<{ children: React.ReactNode; language: Language; page: PageKey | null }> = ({
  children,
  language,
  page,
}) => {
  const translations = translationsByLanguage[language];
  const t = (key: string): string => translations[key] || key;

  return <LanguageContext.Provider value={{ language, page, t }}>{children}</LanguageContext.Provider>;
};
