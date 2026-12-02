import type { Language } from '../contexts/LanguageContext';
import type { ServiceContent } from './services';

// Extra service-type pages. Internal links use [anchor](page:page-key).
export type MoreServiceKey = 'luxembourg' | 'audit';

const GOOGLE_METRICS = {
  fr: [
    { value: '+80%', label: 'Taux de clics (CTR)' },
    { value: '-40%', label: 'Coût par clic (CPC)' },
    { value: '+125%', label: 'Conversions' },
  ],
  es: [
    { value: '+80%', label: 'CTR (porcentaje de clics)' },
    { value: '-40%', label: 'Coste por clic (CPC)' },
    { value: '+125%', label: 'Conversiones' },
  ],
  en: [
    { value: '+80%', label: 'Click-through rate (CTR)' },
    { value: '-40%', label: 'Cost per click (CPC)' },
    { value: '+125%', label: 'Conversions' },
  ],
};

export const moreServices: Record<MoreServiceKey, Record<Language, ServiceContent>> = {
  luxembourg: {
    fr: {
      metaTitle: 'Consultant Google Ads au Luxembourg | Admastr',
      metaDescription:
        'Consultant Google Ads freelance à Dippach : campagnes pour le Luxembourg et la Grande Région. Forfait fixe, sans engagement.',
      name: 'Consultant Google Ads au Luxembourg',
      badge: 'Luxembourg et Grande Région',
      h1: 'Consultant Google Ads au Luxembourg',
      intro: [
        'Je suis Alberto Rodríguez Cuartero, consultant Google Ads et Facebook Ads freelance, basé à Dippach. J’aide les entreprises du Luxembourg et de la Grande Région à trouver des clients grâce à des campagnes rentables et bien mesurées.',
        'Le marché luxembourgeois est petit, multilingue et ouvert aux frontaliers : chaque clic compte. Je construis des campagnes par langue et par zone, je mesure chaque contact et j’optimise en continu. Vous travaillez directement avec moi, au forfait mensuel et sans engagement.',
      ],
      sections: [
        {
          title: 'Pourquoi un consultant Google Ads local ?',
          bullets: [
            'Je connais les particularités du marché : peu de volume par recherche, plusieurs langues et beaucoup de frontaliers.',
            'Campagnes en français, en anglais et en espagnol, chacune avec ses mots-clés, ses annonces et sa page de destination.',
            'Ciblage précis du Luxembourg et, si cela vous intéresse, de Thionville, Metz, Arlon ou Trèves.',
            'Rendez-vous possible en personne au Luxembourg ou en visioconférence.',
          ],
        },
        {
          title: 'Ce que comprend l’accompagnement',
          bullets: [
            'Audit de votre compte et de votre concurrence locale.',
            'Recherche de mots-clés par langue avec le volume réel au Luxembourg.',
            'Création des campagnes, annonces et extensions, avec votre fiche d’établissement Google.',
            'Mise en place du suivi des conversions : formulaires, appels et WhatsApp.',
            'Optimisation continue des enchères, des zones et des horaires.',
            'Rapport mensuel clair avec le coût par contact et les prochaines actions.',
          ],
        },
        {
          title: 'Ma méthode',
          steps: [
            { title: 'Analyse', text: 'J’étudie votre activité, vos clients, vos concurrents et les recherches au Luxembourg.' },
            { title: 'Stratégie', text: 'Je définis langues, zones, budget et structure des campagnes.' },
            { title: 'Lancement', text: 'Je crée les campagnes et le suivi des conversions, et je vérifie tout avant la mise en ligne.' },
            { title: 'Optimisation', text: 'J’ajuste chaque semaine à partir des données et je développe ce qui fonctionne.' },
          ],
        },
        {
          title: 'Tarif',
          paragraphs: [
            'Je travaille au forfait mensuel fixe, selon le nombre de campagnes, de langues et de zones. Je ne prends pas de pourcentage sur votre budget publicitaire, que vous payez directement à Google. Sans engagement.',
            'Pour estimer votre budget, utilisez le [calculateur de budget Google Ads](page:calculator) ou lisez mon guide sur [Google Ads pour les entreprises locales au Luxembourg](page:guide-google-ads-luxembourg).',
          ],
        },
      ],
      resultsTitle: 'Résultats de mes campagnes Google Ads',
      resultsIntro: 'Améliorations moyennes obtenues sur les comptes Google Ads que je gère :',
      metrics: GOOGLE_METRICS.fr,
      faq: [
        { q: 'Travaillez-vous avec des entreprises de toute la Grande Région ?', a: 'Oui. Je suis basé à Dippach et je gère des campagnes pour le Luxembourg ainsi que pour les zones frontalières de France, de Belgique et d’Allemagne.' },
        { q: 'Dans quelles langues pouvez-vous créer les campagnes ?', a: 'En français, en anglais et en espagnol. Pour l’allemand ou le luxembourgeois, je peux travailler avec vos textes ou ceux d’un traducteur.' },
        { q: 'Peut-on se rencontrer en personne ?', a: 'Oui, au Luxembourg, ou en visioconférence si vous préférez. La première consultation de 30 minutes est gratuite.' },
        { q: 'Quel budget faut-il au Luxembourg ?', a: 'Cela dépend du secteur et de la langue. À titre indicatif, environ 300 € par mois suffisent pour démarrer ; on ajuste ensuite selon les résultats.' },
      ],
    },
    es: {
      metaTitle: 'Consultor de Google Ads en Luxemburgo | Admastr',
      metaDescription:
        'Consultor freelance de Google Ads en Dippach: campañas para Luxemburgo y la Gran Región. Tarifa fija, sin permanencia.',
      name: 'Consultor de Google Ads en Luxemburgo',
      badge: 'Luxemburgo y Gran Región',
      h1: 'Consultor de Google Ads en Luxemburgo',
      intro: [
        'Soy Alberto Rodríguez Cuartero, consultor freelance de Google Ads y Facebook Ads con base en Dippach. Ayudo a empresas de Luxemburgo y de la Gran Región a conseguir clientes con campañas rentables y bien medidas.',
        'El mercado luxemburgués es pequeño, multilingüe y abierto a los trabajadores fronterizos: cada clic cuenta. Creo campañas por idioma y por zona, mido cada contacto y optimizo de forma continua. Trabajas directamente conmigo, con tarifa fija mensual y sin permanencia.',
      ],
      sections: [
        {
          title: '¿Por qué un consultor de Google Ads local?',
          bullets: [
            'Conozco las particularidades del mercado: poco volumen por búsqueda, varios idiomas y muchos trabajadores fronterizos.',
            'Campañas en francés, inglés y español, cada una con sus palabras clave, anuncios y página de destino.',
            'Segmentación precisa de Luxemburgo y, si te interesa, de Thionville, Metz, Arlon o Tréveris.',
            'Reunión en persona en Luxemburgo o por videollamada.',
          ],
        },
        {
          title: 'Qué incluye el servicio',
          bullets: [
            'Auditoría de tu cuenta y de tu competencia local.',
            'Investigación de palabras clave por idioma con el volumen real en Luxemburgo.',
            'Creación de campañas, anuncios y recursos, con tu Perfil de Empresa de Google.',
            'Seguimiento de conversiones: formularios, llamadas y WhatsApp.',
            'Optimización continua de pujas, zonas y horarios.',
            'Informe mensual claro con el coste por contacto y los próximos pasos.',
          ],
        },
        {
          title: 'Cómo trabajo',
          steps: [
            { title: 'Análisis', text: 'Estudio tu negocio, tus clientes, tu competencia y las búsquedas en Luxemburgo.' },
            { title: 'Estrategia', text: 'Defino idiomas, zonas, presupuesto y estructura de campañas.' },
            { title: 'Lanzamiento', text: 'Creo las campañas y el seguimiento de conversiones, y lo verifico todo antes de publicar.' },
            { title: 'Optimización', text: 'Ajusto cada semana a partir de los datos y escalo lo que funciona.' },
          ],
        },
        {
          title: 'Precio',
          paragraphs: [
            'Trabajo con tarifa fija mensual según el número de campañas, idiomas y zonas. No cobro un porcentaje de tu inversión, que pagas directamente a Google. Sin permanencia.',
            'Para estimar tu presupuesto, usa la [calculadora de presupuesto de Google Ads](page:calculator) o lee mi guía sobre [Google Ads para negocios locales en Luxemburgo](page:guide-google-ads-luxembourg).',
          ],
        },
      ],
      resultsTitle: 'Resultados de mis campañas de Google Ads',
      resultsIntro: 'Mejoras medias obtenidas en las cuentas de Google Ads que gestiono:',
      metrics: GOOGLE_METRICS.es,
      faq: [
        { q: '¿Trabajas con empresas de toda la Gran Región?', a: 'Sí. Tengo mi base en Dippach y gestiono campañas para Luxemburgo y para las zonas fronterizas de Francia, Bélgica y Alemania.' },
        { q: '¿En qué idiomas puedes crear las campañas?', a: 'En francés, inglés y español. Para alemán o luxemburgués, puedo trabajar con tus textos o los de un traductor.' },
        { q: '¿Podemos vernos en persona?', a: 'Sí, en Luxemburgo, o por videollamada si lo prefieres. La primera consulta de 30 minutos es gratuita.' },
        { q: '¿Qué presupuesto hace falta en Luxemburgo?', a: 'Depende del sector y del idioma. Como referencia, unos 300 € al mes bastan para empezar; después se ajusta con los resultados.' },
      ],
    },
    en: {
      metaTitle: 'Google Ads Consultant in Luxembourg | Admastr',
      metaDescription:
        'Freelance Google Ads consultant in Dippach: campaigns for Luxembourg and the Greater Region. Flat fee, no contract.',
      name: 'Google Ads consultant in Luxembourg',
      badge: 'Luxembourg & Greater Region',
      h1: 'Google Ads consultant in Luxembourg',
      intro: [
        'I’m Alberto Rodríguez Cuartero, a freelance Google Ads and Facebook Ads consultant based in Dippach. I help businesses in Luxembourg and the Greater Region win customers with profitable, well-measured campaigns.',
        'The Luxembourg market is small, multilingual and open to cross-border workers: every click counts. I build campaigns by language and by area, track every lead and optimise continuously. You work directly with me, on a flat monthly fee with no long-term contract.',
      ],
      sections: [
        {
          title: 'Why a local Google Ads consultant?',
          bullets: [
            'I know the market’s quirks: low volume per search, several languages and many cross-border workers.',
            'Campaigns in French, English and Spanish, each with its own keywords, ads and landing page.',
            'Precise targeting of Luxembourg and, if relevant, Thionville, Metz, Arlon or Trier.',
            'Meetings in person in Luxembourg or by video call.',
          ],
        },
        {
          title: 'What the service includes',
          bullets: [
            'Audit of your account and your local competitors.',
            'Keyword research by language with real search volume in Luxembourg.',
            'Campaigns, ads and assets, linked to your Google Business Profile.',
            'Conversion tracking: forms, calls and WhatsApp.',
            'Continuous optimisation of bids, locations and schedules.',
            'Clear monthly report with cost per lead and next steps.',
          ],
        },
        {
          title: 'How I work',
          steps: [
            { title: 'Analysis', text: 'I study your business, customers, competitors and searches in Luxembourg.' },
            { title: 'Strategy', text: 'I define languages, areas, budget and campaign structure.' },
            { title: 'Launch', text: 'I build the campaigns and conversion tracking, and check everything before going live.' },
            { title: 'Optimisation', text: 'I adjust weekly based on data and scale what works.' },
          ],
        },
        {
          title: 'Pricing',
          paragraphs: [
            'I charge a flat monthly fee based on the number of campaigns, languages and areas. I don’t take a percentage of your ad spend, which you pay directly to Google. No long-term contract.',
            'To estimate your budget, use the [Google Ads budget calculator](page:calculator) or read my guide on [Google Ads for local businesses in Luxembourg](page:guide-google-ads-luxembourg).',
          ],
        },
      ],
      resultsTitle: 'Results of my Google Ads campaigns',
      resultsIntro: 'Average improvements achieved in the Google Ads accounts I manage:',
      metrics: GOOGLE_METRICS.en,
      faq: [
        { q: 'Do you work with businesses across the Greater Region?', a: 'Yes. I’m based in Dippach and run campaigns for Luxembourg and for the border areas of France, Belgium and Germany.' },
        { q: 'Which languages can you create campaigns in?', a: 'French, English and Spanish. For German or Luxembourgish, I can work with your copy or a translator’s.' },
        { q: 'Can we meet in person?', a: 'Yes, in Luxembourg, or by video call if you prefer. The first 30-minute consultation is free.' },
        { q: 'What budget do I need in Luxembourg?', a: 'It depends on your sector and language. As a guide, around €300 per month is enough to start; then it is adjusted with results.' },
      ],
    },
  },

  audit: {
    fr: {
      metaTitle: 'Audit Google Ads gratuit | Admastr',
      metaDescription:
        'Audit gratuit de votre compte Google Ads : conversions, termes de recherche, ciblage et annonces, avec les priorités.',
      name: 'Audit Google Ads gratuit',
      badge: 'Offert',
      h1: 'Audit Google Ads gratuit de votre compte',
      intro: [
        'Vous avez l’impression de payer trop cher chaque client, ou vous ne savez pas si votre compte est bien géré ? Je l’analyse gratuitement et je vous dis précisément ce qui coûte de l’argent et ce qu’il faut améliorer en priorité.',
        'Il n’y a aucun engagement : vous repartez avec une liste d’actions concrètes, que vous pouvez appliquer vous-même, avec votre agence ou avec moi.',
      ],
      sections: [
        {
          title: 'Ce que je vérifie',
          bullets: [
            'Le suivi des conversions : mesure-t-il de vrais contacts et de vraies ventes ?',
            'Les termes de recherche et les mots-clés négatifs : payez-vous des clics inutiles ?',
            'La structure, les types de correspondance et les stratégies d’enchères.',
            'Le ciblage géographique, le Réseau Display et les recommandations appliquées automatiquement.',
            'Les annonces, les éléments et la cohérence avec la page de destination.',
            'Le coût par contact et par client par rapport à vos objectifs.',
          ],
        },
        {
          title: 'Comment ça se passe',
          steps: [
            { title: 'Demande', text: 'Vous réservez un créneau et vous me décrivez votre activité et vos objectifs.' },
            { title: 'Accès', text: 'Vous m’ajoutez à votre compte Google Ads avec un accès en lecture seule.' },
            { title: 'Analyse', text: 'J’examine le compte avec ma checklist et vos données réelles.' },
            { title: 'Restitution', text: 'Nous voyons ensemble, en 30 minutes, les problèmes trouvés et les priorités.' },
          ],
        },
        {
          title: 'Pour qui ?',
          paragraphs: [
            'Pour les entreprises qui investissent déjà dans Google Ads, en direct ou avec une agence. Si vous voulez d’abord vérifier vous-même, suivez mon [guide d’audit Google Ads en 10 points](page:guide-google-ads-audit) ou lisez [pourquoi des annonces ne convertissent pas](page:guide-ads-not-converting).',
          ],
        },
      ],
      resultsTitle: 'Ce que vise l’optimisation',
      resultsIntro: 'Améliorations moyennes obtenues sur les comptes Google Ads que je gère :',
      metrics: GOOGLE_METRICS.fr,
      faq: [
        { q: 'L’audit est-il vraiment gratuit ?', a: 'Oui, sans engagement. Vous gardez les recommandations et vous décidez ensuite si vous voulez de l’aide pour les appliquer.' },
        { q: 'De quel accès avez-vous besoin ?', a: 'Un accès en lecture seule à votre compte Google Ads suffit. Je ne modifie rien sans votre accord.' },
        { q: 'Et si je n’ai pas encore de campagnes ?', a: 'Dans ce cas, réservez la consultation gratuite : nous préparons ensemble la stratégie de départ.' },
      ],
    },
    es: {
      metaTitle: 'Auditoría de Google Ads gratis | Admastr',
      metaDescription:
        'Audita gratis tu cuenta de Google Ads: seguimiento de conversiones, términos de búsqueda, segmentación y anuncios, con las mejoras prioritarias.',
      name: 'Auditoría de Google Ads gratis',
      badge: 'Gratis',
      h1: 'Auditoría gratuita de tu cuenta de Google Ads',
      intro: [
        '¿Tienes la sensación de pagar demasiado por cada cliente o no sabes si tu cuenta está bien gestionada? La reviso gratis y te digo exactamente qué te está costando dinero y qué conviene mejorar primero.',
        'Sin compromiso: te llevas una lista de acciones concretas que puedes aplicar tú, tu agencia o yo.',
      ],
      sections: [
        {
          title: 'Qué reviso',
          bullets: [
            'El seguimiento de conversiones: ¿mide contactos y ventas reales?',
            'Los términos de búsqueda y las palabras clave negativas: ¿pagas clics inútiles?',
            'La estructura, los tipos de concordancia y las estrategias de puja.',
            'La segmentación geográfica, la Red de Display y las recomendaciones automáticas.',
            'Los anuncios, los recursos y su coherencia con la página de destino.',
            'El coste por contacto y por cliente frente a tus objetivos.',
          ],
        },
        {
          title: 'Cómo funciona',
          steps: [
            { title: 'Solicitud', text: 'Reservas una cita y me cuentas tu negocio y tus objetivos.' },
            { title: 'Acceso', text: 'Me añades a tu cuenta de Google Ads con acceso de solo lectura.' },
            { title: 'Análisis', text: 'Reviso la cuenta con mi checklist y tus datos reales.' },
            { title: 'Resultados', text: 'Vemos juntos, en 30 minutos, los problemas encontrados y las prioridades.' },
          ],
        },
        {
          title: '¿Para quién es?',
          paragraphs: [
            'Para empresas que ya invierten en Google Ads, por su cuenta o con una agencia. Si prefieres revisarlo primero tú, sigue mi [guía de auditoría de Google Ads en 10 puntos](page:guide-google-ads-audit) o lee [por qué unos anuncios no convierten](page:guide-ads-not-converting).',
          ],
        },
      ],
      resultsTitle: 'Qué persigue la optimización',
      resultsIntro: 'Mejoras medias obtenidas en las cuentas de Google Ads que gestiono:',
      metrics: GOOGLE_METRICS.es,
      faq: [
        { q: '¿La auditoría es realmente gratis?', a: 'Sí, sin compromiso. Te quedas con las recomendaciones y luego decides si quieres ayuda para aplicarlas.' },
        { q: '¿Qué acceso necesitas?', a: 'Basta con un acceso de solo lectura a tu cuenta de Google Ads. No cambio nada sin tu permiso.' },
        { q: '¿Y si todavía no tengo campañas?', a: 'En ese caso, reserva la consulta gratuita y preparamos juntos la estrategia inicial.' },
      ],
    },
    en: {
      metaTitle: 'Free Google Ads Audit | Admastr',
      metaDescription:
        'Get your Google Ads account audited for free: conversion tracking, search terms, targeting and ads, with the priority improvements.',
      name: 'Free Google Ads audit',
      badge: 'Free',
      h1: 'Free audit of your Google Ads account',
      intro: [
        'Do you feel you pay too much for each customer, or don’t know whether your account is well managed? I review it for free and tell you exactly what is costing you money and what to fix first.',
        'No commitment: you leave with a list of concrete actions that you, your agency or I can apply.',
      ],
      sections: [
        {
          title: 'What I check',
          bullets: [
            'Conversion tracking: does it measure real leads and sales?',
            'Search terms and negative keywords: are you paying for useless clicks?',
            'Structure, match types and bidding strategies.',
            'Location targeting, the Display Network and auto-applied recommendations.',
            'Ads, assets and how well they match the landing page.',
            'Cost per lead and per customer against your goals.',
          ],
        },
        {
          title: 'How it works',
          steps: [
            { title: 'Request', text: 'You book a slot and tell me about your business and goals.' },
            { title: 'Access', text: 'You add me to your Google Ads account with read-only access.' },
            { title: 'Analysis', text: 'I review the account with my checklist and your real data.' },
            { title: 'Debrief', text: 'In 30 minutes we go through the issues found and the priorities.' },
          ],
        },
        {
          title: 'Who is it for?',
          paragraphs: [
            'For businesses already investing in Google Ads, on their own or with an agency. If you would rather check it yourself first, follow my [10-point Google Ads audit guide](page:guide-google-ads-audit) or read [why ads don’t convert](page:guide-ads-not-converting).',
          ],
        },
      ],
      resultsTitle: 'What optimisation aims for',
      resultsIntro: 'Average improvements achieved in the Google Ads accounts I manage:',
      metrics: GOOGLE_METRICS.en,
      faq: [
        { q: 'Is the audit really free?', a: 'Yes, with no commitment. You keep the recommendations and then decide whether you want help applying them.' },
        { q: 'What access do you need?', a: 'Read-only access to your Google Ads account is enough. I don’t change anything without your approval.' },
        { q: 'What if I don’t have campaigns yet?', a: 'Then book the free consultation and we will prepare the starting strategy together.' },
      ],
    },
  },
};
