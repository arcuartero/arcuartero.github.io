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

export const SERVICE_PAGES = ['google-ads', 'facebook-ads'] as const;
export type ServiceKey = (typeof SERVICE_PAGES)[number];

export const GUIDE_PAGES = ['guide-google-ads-cost', 'guide-google-vs-facebook', 'guide-google-ads-audit'] as const;
export type GuideKey = (typeof GUIDE_PAGES)[number];

export const LEGAL_PAGES = ['legal', 'terms', 'privacy', 'cookies'] as const;
export type LegalKey = (typeof LEGAL_PAGES)[number];

export type PageKey = 'home' | 'guides' | ServiceKey | GuideKey | LegalKey;

export const PAGES: PageKey[] = ['home', ...SERVICE_PAGES, 'guides', ...GUIDE_PAGES, ...LEGAL_PAGES];

const same = (slug: string): Record<Language, string> => ({ es: slug, en: slug, fr: slug });

// URL path (without language prefix) of each page, per language.
const SLUGS: Record<PageKey, Record<Language, string>> = {
  home: same(''),
  'google-ads': same('google-ads'),
  'facebook-ads': same('facebook-ads'),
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
  legal: same('legal'),
  terms: same('terms'),
  privacy: same('privacy'),
  cookies: same('cookies'),
};

const languagePrefix = (language: Language) => (language === 'es' ? '' : `/${language}`);

export const pagePath = (page: PageKey, language: Language) => {
  const slug = SLUGS[page][language];
  return `${languagePrefix(language)}/${slug ? `${slug}/` : ''}`;
};

export const pageUrl = (page: PageKey, language: Language) => `${SITE_URL}${pagePath(page, language)}`;

const LANGS: Language[] = ['es', 'en', 'fr'];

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
