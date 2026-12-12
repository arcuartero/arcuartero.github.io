import { Language, LANGUAGES, translationsByLanguage } from './contexts/LanguageContext';
import { services, serviceUi } from './content/services';
import { legal } from './content/legal';
import { GUIDE_PUBLISHED, guides, guidesUi } from './content/guides';
import { calculator } from './content/calculator';
import {
  CALENDLY_URL,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  LINKEDIN_URL,
  OWNER_NAME,
  GUIDE_PAGES,
  isGuidePage,
  isServicePage,
  PageKey,
  pageUrl,
  SERVICE_PAGES,
  SITE_URL,
  type LegalKey,
  type ServiceKey,
} from './site';

export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const LOGO = `${SITE_URL}/lovable-uploads/9426dda7-648b-4cbf-98ba-45570277276e.png`;
export const PROFILE_PHOTO = `${SITE_URL}/lovable-uploads/05de5e57-31ee-44fc-bcee-913b1f00256c.jpg`;

const BUSINESS_ID = `${SITE_URL}/#business`;
const PERSON_ID = `${SITE_URL}/#alberto`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const locales: Record<Language, string> = { es: 'es_ES', en: 'en_GB', fr: 'fr_FR' };

export const homeMeta: Record<Language, { title: string; description: string }> = {
  es: {
    title: 'Consultor freelance de Google Ads y Facebook Ads | Admastr',
    description:
      'Consultor freelance certificado de Google Ads y Facebook Ads, con más de 8 años de experiencia. Tarifa fija, sin permanencia. Consulta gratis.',
  },
  en: {
    title: 'Freelance Google Ads & Facebook Ads Consultant | Admastr',
    description:
      'Certified freelance Google Ads & Facebook Ads consultant with 8+ years of experience. Flat monthly fee, no contract. Free first consultation.',
  },
  fr: {
    title: 'Consultant freelance Google Ads et Facebook Ads | Admastr',
    description:
      'Consultant freelance Google Ads et Facebook Ads certifié, plus de 8 ans d’expérience. Forfait mensuel fixe, sans engagement. Consultation offerte.',
  },
};

export const pageMeta = (page: PageKey, language: Language) => {
  if (page === 'home') return homeMeta[language];
  if (isServicePage(page)) {
    const c = services[page][language];
    return { title: c.metaTitle, description: c.metaDescription };
  }
  if (page === 'calculator') {
    return { title: calculator[language].metaTitle, description: calculator[language].metaDescription };
  }
  if (page === 'guides') {
    return { title: guidesUi[language].indexMetaTitle, description: guidesUi[language].indexMetaDescription };
  }
  if (isGuidePage(page)) {
    const g = guides[page][language];
    return { title: g.metaTitle, description: g.metaDescription };
  }
  const d = legal[page as LegalKey][language];
  return { title: `${d.title} | Admastr`, description: d.metaDescription };
};

const business = (language: Language) => {
  const t = translationsByLanguage[language];
  return {
    '@type': 'ProfessionalService',
    '@id': BUSINESS_ID,
    name: 'Admastr',
    url: SITE_URL,
    logo: LOGO,
    image: OG_IMAGE,
    description: t['footer.description'],
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE,
    founder: { '@id': PERSON_ID },
    address: { '@type': 'PostalAddress', streetAddress: '63 route de Luxembourg', addressLocality: 'Dippach', addressCountry: 'LU' },
    areaServed: 'Worldwide',
    availableLanguage: ['es', 'en', 'fr'],
    sameAs: [LINKEDIN_URL],
    potentialAction: { '@type': 'ReserveAction', target: CALENDLY_URL, name: serviceUi[language].ctaButton },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t['services.title'],
      itemListElement: SERVICE_PAGES.map((key) => ({
        '@type': 'Offer',
        itemOffered: { '@id': `${pageUrl(key, language)}#service` },
      })),
    },
  };
};

const person = (language: Language) => ({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: OWNER_NAME,
  jobTitle: translationsByLanguage[language]['hero.badge'],
  image: PROFILE_PHOTO,
  url: SITE_URL,
  worksFor: { '@id': BUSINESS_ID },
  sameAs: [LINKEDIN_URL],
  knowsAbout: ['Google Ads', 'Facebook Ads', 'Instagram Ads', 'Meta Ads', 'LinkedIn Ads', 'PPC', 'SEM', 'Conversion rate optimization'],
});

const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE_URL,
  name: 'Admastr',
  inLanguage: LANGUAGES,
  publisher: { '@id': BUSINESS_ID },
};

const service = (key: ServiceKey, language: Language) => {
  const c = services[key][language];
  return {
    '@type': 'Service',
    '@id': `${pageUrl(key, language)}#service`,
    name: c.name,
    description: c.metaDescription,
    url: pageUrl(key, language),
    serviceType: { 'google-ads': 'Google Ads management', 'facebook-ads': 'Facebook and Instagram Ads management', luxembourg: 'Google Ads management', 'luxembourg-meta': 'Facebook and Instagram Ads management', audit: 'Google Ads audit', 'seo-local': 'Local SEO', geo: 'Generative engine optimization (GEO)' }[key],
    provider: { '@id': BUSINESS_ID },
    areaServed: 'Worldwide',
    availableLanguage: ['es', 'en', 'fr'],
  };
};

const faqPage = (url: string, language: Language, items: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  inLanguage: language,
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
});

const breadcrumb = (url: string, items: { name: string; url: string }[]) => ({
  '@type': 'BreadcrumbList',
  '@id': `${url}#breadcrumb`,
  itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: item.url })),
});

export const buildJsonLd = (page: PageKey, language: Language) => {
  const url = pageUrl(page, language);
  const meta = pageMeta(page, language);
  const home = pageUrl('home', language);
  const graph: object[] = [business(language), person(language), website];

  const webpage: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: meta.title,
    description: meta.description,
    inLanguage: language,
    isPartOf: { '@id': WEBSITE_ID },
  };

  if (page === 'home') {
    const t = translationsByLanguage[language];
    webpage.about = { '@id': BUSINESS_ID };
    graph.push(
      ...SERVICE_PAGES.map((key) => service(key, language)),
      faqPage(url, language, [1, 2, 3, 4, 5].map((i) => ({ q: t[`faq.question${i}`], a: t[`faq.answer${i}`] })))
    );
  } else if (page === 'calculator') {
    const c = calculator[language];
    webpage.breadcrumb = { '@id': `${url}#breadcrumb` };
    graph.push(
      {
        '@type': 'WebApplication',
        '@id': `${url}#app`,
        name: c.name,
        description: c.metaDescription,
        url,
        inLanguage: language,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
        provider: { '@id': BUSINESS_ID },
      },
      faqPage(url, language, c.faq),
      breadcrumb(url, [
        { name: serviceUi[language].home, url: home },
        { name: c.name, url },
      ])
    );
  } else if (page === 'guides') {
    webpage['@type'] = 'CollectionPage';
    webpage.breadcrumb = { '@id': `${url}#breadcrumb` };
    webpage.mainEntity = {
      '@type': 'ItemList',
      itemListElement: GUIDE_PAGES.map((key, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: pageUrl(key, language),
        name: guides[key][language].title,
      })),
    };
    graph.push(
      breadcrumb(url, [
        { name: serviceUi[language].home, url: home },
        { name: guidesUi[language].nav, url },
      ])
    );
  } else if (isGuidePage(page)) {
    const g = guides[page][language];
    webpage.breadcrumb = { '@id': `${url}#breadcrumb` };
    graph.push(
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: g.title,
        description: g.metaDescription,
        abstract: g.summary,
        inLanguage: language,
        datePublished: GUIDE_PUBLISHED,
        dateModified: GUIDE_PUBLISHED,
        author: { '@id': PERSON_ID },
        publisher: { '@id': BUSINESS_ID },
        image: OG_IMAGE,
        mainEntityOfPage: { '@id': `${url}#webpage` },
        articleSection: guidesUi[language].nav,
      },
      faqPage(url, language, g.faq),
      breadcrumb(url, [
        { name: serviceUi[language].home, url: home },
        { name: guidesUi[language].nav, url: pageUrl('guides', language) },
        { name: g.title, url },
      ])
    );
  } else if (isServicePage(page)) {
    const c = services[page][language];
    webpage.about = { '@id': `${url}#service` };
    webpage.breadcrumb = { '@id': `${url}#breadcrumb` };
    graph.push(
      service(page, language),
      faqPage(url, language, c.faq),
      breadcrumb(url, [
        { name: serviceUi[language].home, url: home },
        { name: c.name, url },
      ])
    );
  } else {
    webpage.breadcrumb = { '@id': `${url}#breadcrumb` };
    graph.push(
      breadcrumb(url, [
        { name: serviceUi[language].home, url: home },
        { name: legal[page as LegalKey][language].title, url },
      ])
    );
  }

  graph.push(webpage);
  return { '@context': 'https://schema.org', '@graph': graph };
};

const escapeAttr = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const buildHead = (page: PageKey, language: Language) => {
  const m = pageMeta(page, language);
  const url = pageUrl(page, language);
  const alternates = LANGUAGES.map(
    (lang) => `<link rel="alternate" hreflang="${lang}" href="${pageUrl(page, lang)}" />`
  ).join('\n    ');
  const ogLocaleAlternates = LANGUAGES.filter((lang) => lang !== language)
    .map((lang) => `<meta property="og:locale:alternate" content="${locales[lang]}" />`)
    .join('\n    ');
  const jsonLd = JSON.stringify(buildJsonLd(page, language)).replace(/</g, '\\u003c');

  return `<title>${escapeAttr(m.title)}</title>
    <meta name="description" content="${escapeAttr(m.description)}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <link rel="canonical" href="${url}" />
    ${alternates}
    <link rel="alternate" hreflang="x-default" href="${pageUrl(page, 'fr')}" />

    <meta property="og:type" content="${isGuidePage(page) ? 'article' : 'website'}" />
    <meta property="og:site_name" content="Admastr" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${escapeAttr(m.title)}" />
    <meta property="og:description" content="${escapeAttr(m.description)}" />
    <meta property="og:image" content="${OG_IMAGE}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:locale" content="${locales[language]}" />
    ${ogLocaleAlternates}

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeAttr(m.title)}" />
    <meta name="twitter:description" content="${escapeAttr(m.description)}" />
    <meta name="twitter:image" content="${OG_IMAGE}" />

    <script type="application/ld+json">${jsonLd}</script>`;
};
