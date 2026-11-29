import { Language, LANGUAGES, pathForLanguage, translationsByLanguage } from './contexts/LanguageContext';

export const SITE_URL = 'https://admastr.com';
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const LOGO = `${SITE_URL}/lovable-uploads/9426dda7-648b-4cbf-98ba-45570277276e.png`;
export const PROFILE_PHOTO = `${SITE_URL}/lovable-uploads/05de5e57-31ee-44fc-bcee-913b1f00256c.jpg`;

export const meta: Record<Language, { title: string; description: string; locale: string }> = {
  es: {
    title: 'Consultor freelance de Google Ads y Facebook Ads | Admastr',
    description:
      'Gestión de campañas de Google Ads, Facebook e Instagram Ads por un consultor certificado con más de 8 años de experiencia. Tarifa fija mensual, sin permanencia. Consulta gratuita.',
    locale: 'es_ES',
  },
  en: {
    title: 'Freelance Google Ads & Facebook Ads Consultant | Admastr',
    description:
      'Google Ads, Facebook and Instagram Ads management by a certified consultant with 8+ years of experience. Flat monthly fee, no long-term contract. Free consultation.',
    locale: 'en_GB',
  },
  fr: {
    title: 'Consultant freelance Google Ads et Facebook Ads | Admastr',
    description:
      "Gestion de campagnes Google Ads, Facebook et Instagram Ads par un consultant certifié avec plus de 8 ans d'expérience. Tarif mensuel fixe, sans engagement. Consultation gratuite.",
    locale: 'fr_FR',
  },
};

export const absoluteUrl = (language: Language) => `${SITE_URL}${pathForLanguage(language)}`;

const FAQ_COUNT = 5;

export const buildJsonLd = (language: Language) => {
  const t = translationsByLanguage[language];
  const url = absoluteUrl(language);

  const person = {
    '@type': 'Person',
    '@id': `${SITE_URL}/#alberto`,
    name: 'Alberto Rodríguez Cuartero',
    jobTitle: t['hero.badge'],
    image: PROFILE_PHOTO,
    url: SITE_URL,
    worksFor: { '@id': `${SITE_URL}/#business` },
    sameAs: ['https://www.linkedin.com/in/albertorodriguezcuartero/'],
    knowsAbout: [
      'Google Ads',
      'Facebook Ads',
      'Instagram Ads',
      'Meta Ads',
      'LinkedIn Ads',
      'PPC',
      'SEM',
      'Conversion rate optimization',
    ],
  };

  const business = {
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#business`,
    name: 'Admastr',
    url: SITE_URL,
    logo: LOGO,
    image: OG_IMAGE,
    description: t['footer.description'],
    telephone: '+33624154552',
    founder: { '@id': `${SITE_URL}/#alberto` },
    areaServed: 'Worldwide',
    availableLanguage: ['es', 'en', 'fr'],
    sameAs: ['https://www.linkedin.com/in/albertorodriguezcuartero/'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t['services.title'],
      itemListElement: ['google', 'facebook'].map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: t[`services.${service}.title`],
          description: t[`services.${service}.description`],
          provider: { '@id': `${SITE_URL}/#business` },
        },
      })),
    },
  };

  const website = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: 'Admastr',
    inLanguage: LANGUAGES,
    publisher: { '@id': `${SITE_URL}/#business` },
  };

  const webpage = {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: meta[language].title,
    description: meta[language].description,
    inLanguage: language,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#business` },
  };

  const faq = {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    inLanguage: language,
    mainEntity: Array.from({ length: FAQ_COUNT }, (_, i) => ({
      '@type': 'Question',
      name: t[`faq.question${i + 1}`],
      acceptedAnswer: { '@type': 'Answer', text: t[`faq.answer${i + 1}`] },
    })),
  };

  return { '@context': 'https://schema.org', '@graph': [business, person, website, webpage, faq] };
};

const escapeAttr = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const buildHead = (language: Language) => {
  const m = meta[language];
  const url = absoluteUrl(language);
  const alternates = LANGUAGES.map(
    (lang) => `<link rel="alternate" hreflang="${lang}" href="${absoluteUrl(lang)}" />`
  ).join('\n    ');
  const ogLocaleAlternates = LANGUAGES.filter((lang) => lang !== language)
    .map((lang) => `<meta property="og:locale:alternate" content="${meta[lang].locale}" />`)
    .join('\n    ');
  const jsonLd = JSON.stringify(buildJsonLd(language)).replace(/</g, '\\u003c');

  return `<title>${escapeAttr(m.title)}</title>
    <meta name="description" content="${escapeAttr(m.description)}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <link rel="canonical" href="${url}" />
    ${alternates}
    <link rel="alternate" hreflang="x-default" href="${absoluteUrl('es')}" />

    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Admastr" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${escapeAttr(m.title)}" />
    <meta property="og:description" content="${escapeAttr(m.description)}" />
    <meta property="og:image" content="${OG_IMAGE}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:locale" content="${m.locale}" />
    ${ogLocaleAlternates}

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeAttr(m.title)}" />
    <meta name="twitter:description" content="${escapeAttr(m.description)}" />
    <meta name="twitter:image" content="${OG_IMAGE}" />

    <script type="application/ld+json">${jsonLd}</script>`;
};
