
import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'es' | 'en' | 'fr';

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

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Check localStorage first for a saved preference
  const getSavedLanguage = (): Language => {
    if (typeof window === 'undefined') return 'es';
    
    const savedLanguage = localStorage.getItem('preferredLanguage') as Language | null;
    return (savedLanguage && ['es', 'en', 'fr'].includes(savedLanguage)) ? savedLanguage : 'es';
  };

  const [language, setLanguage] = useState<Language>(getSavedLanguage);
  const [translations, setTranslations] = useState<Record<string, string>>({});

  // Load translations whenever language changes
  useEffect(() => {
    const loadTranslations = async () => {
      try {
        console.log(`Loading translations for language: ${language}`);
        const translationModule = await import(`../translations/${language}.json`);
        console.log('Translations loaded:', translationModule.default);
        setTranslations(translationModule.default);
      } catch (error) {
        console.error('Failed to load translations:', error);
        setTranslations({});
      }
    };

    loadTranslations();
    
    // Save language preference to localStorage
    localStorage.setItem('preferredLanguage', language);
  }, [language]);

  const t = (key: string): string => {
    return translations[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
