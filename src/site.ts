// Single source of truth for business contact details and page routing.
import type { Language } from './contexts/LanguageContext';

// Primary host: GitHub Pages serves the site on www (the bare domain is not on GitHub).
export const SITE_URL = 'https://www.admastr.com';
export const OWNER_NAME = 'Alberto Rodríguez Cuartero';
export const CONTACT_EMAIL = 'arcuartero@gmail.com';
export const CONTACT_PHONE = '+33624154552';
export const CONTACT_PHONE_DISPLAY = '+33 6 24 15 45 52';
export const CALENDLY_URL = 'https://calendly.com/arcuartero/30min';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/albertorodriguezcuartero/';

// Formspree form endpoint, e.g. "https://formspree.io/f/abcdwxyz".
// While empty, the contact form falls back to opening the visitor's email app.
export const FORMSPREE_ENDPOINT = '';

export const SERVICE_PAGES = ['google-ads', 'facebook-ads', 'luxembourg', 'luxembourg-meta', 'audit', 'seo-local', 'geo'] as const;
export type ServiceKey = (typeof SERVICE_PAGES)[number];

export const GUIDE_PAGES = [
  'guide-google-ads-cost',
  'guide-google-vs-facebook',
  'guide-google-ads-audit',
  'guide-agency-vs-freelance',
  'guide-conversion-tracking',
  'guide-ads-not-converting',
  'guide-facebook-ads-budget',
  'guide-performance-max',
  'guide-google-ads-luxembourg',
  'guide-meta-agency-vs-freelance',
] as const;
export type GuideKey = (typeof GUIDE_PAGES)[number];

export const LEGAL_PAGES = ['legal', 'terms', 'privacy', 'cookies'] as const;
export type LegalKey = (typeof LEGAL_PAGES)[number];

export type PageKey = 'home' | 'guides' | 'calculator' | ServiceKey | GuideKey | LegalKey;

export const PAGES: PageKey[] = ['home', ...SERVICE_PAGES, 'calculator', 'guides', ...GUIDE_PAGES, ...LEGAL_PAGES];

const same = (slug: string): Record<Language, string> => ({ es: slug, en: slug, fr: slug });

// URL path (without language prefix) of each page, per language.
const SLUGS: Record<PageKey, Record<Language, string>> = {
  home: same(''),
  'google-ads': same('google-ads'),
  'facebook-ads': same('facebook-ads'),
  luxembourg: {
    fr: 'consultant-google-ads-luxembourg',
    es: 'consultor-google-ads-luxemburgo',
    en: 'google-ads-consultant-luxembourg',
  },
  'luxembourg-meta': {
    fr: 'consultant-facebook-ads-luxembourg',
    es: 'consultor-facebook-ads-luxemburgo',
    en: 'facebook-ads-consultant-luxembourg',
  },
  audit: {
    fr: 'audit-google-ads-gratuit',
    es: 'auditoria-google-ads-gratis',
    en: 'free-google-ads-audit',
  },
  'seo-local': {
    fr: 'seo-local-luxembourg',
    es: 'seo-local-luxemburgo',
    en: 'local-seo-luxembourg',
  },
  geo: {
    fr: 'geo-luxembourg',
    es: 'geo-luxemburgo',
    en: 'geo-luxembourg',
  },
  guides: { es: 'guias', en: 'guides', fr: 'guides' },
  'guide-google-ads-cost': {
    es: 'guias/cuanto-cuesta-google-ads',
    en: 'guides/google-ads-cost',
    fr: 'guides/prix-google-ads',
  },
  'guide-google-vs-facebook': {
    es: 'guias/google-ads-o-facebook-ads',
    en: 'guides/google-ads-vs-facebook-ads',
    fr: 'guides/google-ads-ou-facebook-ads',
  },
  'guide-google-ads-audit': {
    es: 'guias/auditoria-google-ads',
    en: 'guides/google-ads-audit',
    fr: 'guides/audit-google-ads',
  },
  'guide-agency-vs-freelance': {
    es: 'guias/agencia-o-freelance-google-ads',
    en: 'guides/google-ads-agency-vs-freelancer',
    fr: 'guides/agence-ou-freelance-google-ads',
  },
  'guide-conversion-tracking': {
    es: 'guias/seguimiento-conversiones-google-ads',
    en: 'guides/google-ads-conversion-tracking',
    fr: 'guides/suivi-conversions-google-ads',
  },
  'guide-ads-not-converting': {
    es: 'guias/anuncios-google-no-convierten',
    en: 'guides/google-ads-not-converting',
    fr: 'guides/google-ads-pas-de-conversions',
  },
  'guide-facebook-ads-budget': {
    es: 'guias/presupuesto-facebook-ads',
    en: 'guides/facebook-ads-budget',
    fr: 'guides/budget-facebook-ads',
  },
  'guide-performance-max': { es: 'guias/performance-max', en: 'guides/performance-max', fr: 'guides/performance-max' },
  'guide-meta-agency-vs-freelance': {
    es: 'guias/agencia-o-freelance-facebook-ads',
    en: 'guides/facebook-ads-agency-vs-freelancer',
    fr: 'guides/agence-ou-freelance-facebook-ads',
  },
  'guide-google-ads-luxembourg': {
    es: 'guias/google-ads-luxemburgo',
    en: 'guides/google-ads-luxembourg',
    fr: 'guides/google-ads-luxembourg',
  },
  calculator: {
    es: 'calculadora-presupuesto-google-ads',
    en: 'google-ads-budget-calculator',
    fr: 'calculateur-budget-google-ads',
  },
  legal: same('legal'),
  terms: same('terms'),
  privacy: same('privacy'),
  cookies: same('cookies'),
};

// Every language lives in its own folder (/fr/, /es/, /en/); French is the main language.
const languagePrefix = (language: Language) => `/${language}`;

export const pagePath = (page: PageKey, language: Language) => {
  const slug = SLUGS[page][language];
  return `${languagePrefix(language)}/${slug ? `${slug}/` : ''}`;
};

export const pageUrl = (page: PageKey, language: Language) => `${SITE_URL}${pagePath(page, language)}`;

const LANGS: Language[] = ['fr', 'es', 'en'];

/** Main language: target of the site root and of hreflang x-default. */
export const DEFAULT_LANGUAGE: Language = 'fr';

/** Spanish URLs before every language got its own folder ("/google-ads/" instead of "/es/google-ads/"). */
export const legacySpanishPath = (page: PageKey) => {
  const slug = SLUGS[page].es;
  return `/${slug ? `${slug}/` : ''}`;
};

/** Which page a URL path belongs to (null = not found). */
export const pageFromPath = (pathname: string): PageKey | null => {
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  for (const page of PAGES) {
    for (const language of LANGS) {
      if (pagePath(page, language) === normalized) return page;
    }
  }
  return null;
};

export const isServicePage = (page: PageKey): page is ServiceKey => (SERVICE_PAGES as readonly string[]).includes(page);
export const isGuidePage = (page: PageKey): page is GuideKey => (GUIDE_PAGES as readonly string[]).includes(page);
export const isLegalPage = (page: PageKey): page is LegalKey => (LEGAL_PAGES as readonly string[]).includes(page);
