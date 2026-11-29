// Single source of truth for business contact details and page routing.
import type { Language } from './contexts/LanguageContext';

export const SITE_URL = 'https://admastr.com';
export const OWNER_NAME = 'Alberto Rodríguez Cuartero';
export const CONTACT_EMAIL = 'arcuartero@gmail.com';
export const CONTACT_PHONE = '+33624154552';
export const CONTACT_PHONE_DISPLAY = '+33 6 24 15 45 52';
export const CALENDLY_URL = 'https://calendly.com/arcuartero/30min';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/albertorodriguezcuartero/';

// Formspree form endpoint, e.g. "https://formspree.io/f/abcdwxyz".
// While empty, the contact form falls back to opening the visitor's email app.
export const FORMSPREE_ENDPOINT = '';

export type PageKey =
  | 'home'
  | 'google-ads'
  | 'facebook-ads'
  | 'legal'
  | 'terms'
  | 'privacy'
  | 'cookies';

export const PAGES: PageKey[] = ['home', 'google-ads', 'facebook-ads', 'legal', 'terms', 'privacy', 'cookies'];

export const SERVICE_PAGES = ['google-ads', 'facebook-ads'] as const;
export type ServiceKey = (typeof SERVICE_PAGES)[number];

export const LEGAL_PAGES = ['legal', 'terms', 'privacy', 'cookies'] as const;
export type LegalKey = (typeof LEGAL_PAGES)[number];

const languagePrefix = (language: Language) => (language === 'es' ? '' : `/${language}`);

export const pagePath = (page: PageKey, language: Language) =>
  page === 'home' ? `${languagePrefix(language)}/` : `${languagePrefix(language)}/${page}/`;

export const pageUrl = (page: PageKey, language: Language) => `${SITE_URL}${pagePath(page, language)}`;

/** Same page in another language: "/en/google-ads/" -> "/fr/google-ads/". */
export const switchLanguagePath = (pathname: string, language: Language) => {
  const rest = pathname.replace(/^\/(en|fr)(?=\/|$)/, '') || '/';
  return `${languagePrefix(language)}${rest.startsWith('/') ? rest : `/${rest}`}`;
};
