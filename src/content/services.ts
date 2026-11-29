import type { Language } from '../contexts/LanguageContext';
import type { ServiceKey } from '../site';

export interface ContentSection {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: { title: string; text: string }[];
}

export interface ServiceContent {
  metaTitle: string;
  metaDescription: string;
  name: string; // short service name for breadcrumbs / schema
  badge: string;
  h1: string;
  intro: string[];
  sections: ContentSection[];
  resultsTitle: string;
  resultsIntro: string;
  metrics: { value: string; label: string }[];
  quote?: { text: string; author: string; context: string };
  faq: { q: string; a: string }[];
}

export interface ServiceUi {
  home: string;
  services: string;
  faqTitle: string;
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  contactButton: string;
  otherService: string;
  learnMore: string;
}

export const serviceUi: Record<Language, ServiceUi> = {
  es: {
    home: 'Inicio',
    services: 'Servicios',
    faqTitle: 'Preguntas frecuentes',
    ctaTitle: '¿Hablamos de tus campañas?',
    ctaText:
      'Reserva una consulta gratuita de 30 minutos. Analizamos tu situación y te doy recomendaciones concretas, sin compromiso.',
    ctaButton: 'Reservar consulta gratuita',
    contactButton: 'Escríbeme',
    otherService: 'También te puede interesar',
    learnMore: 'Más información',
  },
  en: {
    home: 'Home',
    services: 'Services',
    faqTitle: 'Frequently asked questions',
    ctaTitle: 'Shall we talk about your campaigns?',
    ctaText:
      'Book a free 30-minute consultation. We review your situation and I give you concrete recommendations, with no commitment.',
    ctaButton: 'Book a free consultation',
    contactButton: 'Send me a message',
    otherService: 'You may also be interested in',
    learnMore: 'Learn more',
  },
  fr: {
    home: 'Accueil',
    services: 'Services',
    faqTitle: 'Questions fréquentes',
    ctaTitle: 'On parle de vos campagnes ?',
    ctaText:
      'Réservez une consultation gratuite de 30 minutes. Nous analysons votre situation et je vous donne des recommandations concrètes, sans engagement.',
    ctaButton: 'Réserver une consultation gratuite',
    contactButton: 'M’écrire',
    otherService: 'Cela peut aussi vous intéresser',
    learnMore: 'En savoir plus',
  },
};

export const services: Record<ServiceKey, Record<Language, ServiceContent>> = {
  'google-ads': {
    es: {
      metaTitle: 'Gestión de Google Ads | Consultor freelance certificado | Admastr',
      metaDescription:
        'Gestión de campañas de Google Ads orientada a conversiones: palabras clave, anuncios, seguimiento y optimización continua. Tarifa fija mensual, sin permanencia. Consulta gratuita.',
      name: 'Gestión de Google Ads',
      badge: 'Servicio de Google Ads',
      h1: 'Gestión de Google Ads orientada a conseguir clientes',
      intro: [
        'Soy Alberto Rodríguez Cuartero, consultor freelance de Google Ads certificado por Google y con más de 8 años de experiencia en publicidad digital. Diseño, lanzo y optimizo campañas para que tu inversión se traduzca en clientes y ventas, no solo en clics.',
        'Con Google Ads apareces justo cuando alguien busca lo que ofreces. Mi trabajo es que aparezcas en las búsquedas adecuadas, con el mensaje adecuado y al menor coste posible por conversión. Trabajas directamente conmigo, con una tarifa fija mensual y sin permanencia.',
      ],
      sections: [
        {
          title: '¿Qué incluye la gestión de Google Ads?',
          bullets: [
            'Auditoría de tu cuenta actual (o configuración desde cero) y análisis de la competencia.',
            'Investigación exhaustiva de palabras clave y de la intención de búsqueda de tus clientes.',
            'Estructura de campañas y grupos de anuncios, con palabras clave negativas para no pagar por clics inútiles.',
            'Redacción de anuncios y recursos (extensiones) que destacan tu propuesta de valor.',
            'Configuración y verificación del seguimiento de conversiones: formularios, llamadas y compras.',
            'Segmentación avanzada por audiencias, ubicaciones, dispositivos y horarios.',
            'Optimización continua de pujas, presupuestos, anuncios y términos de búsqueda.',
            'Informe mensual con impresiones, clics, CTR, conversiones, coste por conversión, análisis de la competencia y recomendaciones.',
          ],
        },
        {
          title: '¿Para quién es este servicio?',
          paragraphs: [
            'Para empresas y profesionales que quieren captar clientes que ya están buscando lo que venden: negocios de servicios, tiendas online, empresas B2B y marcas que quieren entrar en un nuevo mercado.',
            'Gestiono campañas en español, inglés y francés, para España, Francia, Latinoamérica y otros mercados internacionales. Si ya tienes campañas activas pero el coste por cliente es demasiado alto, empiezo por una auditoría para detectar dónde se está perdiendo el presupuesto.',
          ],
        },
        {
          title: 'Cómo trabajo',
          steps: [
            { title: 'Análisis y diagnóstico', text: 'Reviso tu negocio, tu cuenta, tu competencia y las búsquedas de tus clientes para detectar oportunidades.' },
            { title: 'Estrategia personalizada', text: 'Defino objetivos, presupuesto, palabras clave y estructura de campañas adaptados a tu negocio.' },
            { title: 'Implementación', text: 'Creo las campañas, los anuncios y el seguimiento de conversiones, y lo verifico todo antes de lanzar.' },
            { title: 'Optimización y escalado', text: 'Ajusto pujas, anuncios y palabras clave a partir de los datos y escalo lo que funciona.' },
          ],
        },
        {
          title: 'Precio de la gestión de Google Ads',
          paragraphs: [
            'Trabajo con una tarifa fija mensual que depende del alcance: número de campañas, mercados e idiomas. No cobro un porcentaje de tu inversión publicitaria, así que mi objetivo es mejorar tus resultados, no que gastes más.',
            'El presupuesto de los anuncios lo pagas directamente a Google. Como referencia, unos 300 € al mes suelen ser suficientes para empezar a generar resultados y aprender qué funciona; a partir de ahí se ajusta según tu sector y tus objetivos. No hay permanencia: puedes cancelar cuando quieras.',
          ],
        },
      ],
      resultsTitle: 'Resultados de mis campañas de Google Ads',
      resultsIntro: 'Mejoras medias obtenidas en las cuentas de Google Ads que gestiono:',
      metrics: [
        { value: '+80%', label: 'CTR (porcentaje de clics)' },
        { value: '-40%', label: 'Coste por clic (CPC)' },
        { value: '+125%', label: 'Conversiones' },
      ],
      quote: {
        text: 'Alberto did a great job with our Google Ads campaign for the Spanish market. He really understood our audience and delivered thoughtful, well-structured ads that hit the mark.',
        author: 'pulsetto',
        context: 'Campaña de Google Ads para el mercado español · Lituania',
      },
      faq: [
        {
          q: '¿Cuánto cuesta la gestión de Google Ads?',
          a: 'Trabajo con una tarifa fija mensual según el número de campañas, mercados e idiomas. No cobro un porcentaje de la inversión publicitaria. En la consulta gratuita te doy un presupuesto cerrado.',
        },
        {
          q: '¿Cuánto presupuesto necesito para anunciarme en Google Ads?',
          a: 'Como punto de partida, unos 300 € al mes suelen bastar para empezar a generar resultados y datos. El presupuesto ideal depende del coste por clic de tu sector y de tus objetivos, y lo ajustamos con los resultados.',
        },
        {
          q: '¿Cuándo empezaré a ver resultados?',
          a: 'Normalmente se ven mejoras significativas en las primeras 2 semanas. Para resultados consolidados recomiendo un mínimo de 3 meses de trabajo continuo.',
        },
        {
          q: '¿Puedes gestionar la cuenta de Google Ads que ya tengo?',
          a: 'Sí. Empiezo con una auditoría de la cuenta para detectar gasto desperdiciado y oportunidades, y a partir de ahí la optimizo. La cuenta y su historial siguen siendo tuyos.',
        },
        {
          q: '¿Qué diferencia hay entre Google Ads y Facebook Ads?',
          a: 'Google Ads capta a personas que ya están buscando lo que ofreces (demanda existente). Facebook e Instagram Ads llegan a personas por sus intereses y comportamiento antes de que busquen (generan demanda). Muchas veces la mejor estrategia combina ambos.',
        },
      ],
    },
    en: {
      metaTitle: 'Google Ads Management | Certified Freelance Consultant | Admastr',
      metaDescription:
        'Conversion-focused Google Ads management: keyword research, ads, tracking and continuous optimisation. Flat monthly fee, no long-term contract. Free consultation.',
      name: 'Google Ads management',
      badge: 'Google Ads service',
      h1: 'Google Ads management focused on winning customers',
      intro: [
        'I’m Alberto Rodríguez Cuartero, a Google-certified freelance Google Ads consultant with more than 8 years of experience in digital advertising. I design, launch and optimise campaigns so your budget turns into customers and sales, not just clicks.',
        'Google Ads puts you in front of people at the exact moment they search for what you offer. My job is to make you appear for the right searches, with the right message, at the lowest possible cost per conversion. You work directly with me, on a flat monthly fee with no long-term contract.',
      ],
      sections: [
        {
          title: 'What does Google Ads management include?',
          bullets: [
            'Audit of your current account (or setup from scratch) and competitor analysis.',
            'In-depth keyword research and analysis of your customers’ search intent.',
            'Campaign and ad group structure, with negative keywords so you don’t pay for useless clicks.',
            'Ad copy and assets (extensions) that highlight your value proposition.',
            'Conversion tracking set up and verified: forms, calls and purchases.',
            'Advanced targeting by audience, location, device and schedule.',
            'Continuous optimisation of bids, budgets, ads and search terms.',
            'Monthly report with impressions, clicks, CTR, conversions, cost per conversion, competitor insights and recommendations.',
          ],
        },
        {
          title: 'Who is this service for?',
          paragraphs: [
            'For companies and professionals who want to reach customers who are already searching for what they sell: service businesses, online shops, B2B companies and brands entering a new market.',
            'I run campaigns in Spanish, English and French, for Spain, France, Latin America and other international markets. If you already have campaigns running but your cost per customer is too high, I start with an audit to find where the budget is being wasted.',
          ],
        },
        {
          title: 'How I work',
          steps: [
            { title: 'Analysis and diagnosis', text: 'I review your business, your account, your competitors and your customers’ searches to spot opportunities.' },
            { title: 'Tailored strategy', text: 'I define goals, budget, keywords and campaign structure adapted to your business.' },
            { title: 'Implementation', text: 'I build the campaigns, ads and conversion tracking, and check everything before launch.' },
            { title: 'Optimisation and scaling', text: 'I adjust bids, ads and keywords based on data and scale what works.' },
          ],
        },
        {
          title: 'Google Ads management pricing',
          paragraphs: [
            'I charge a flat monthly fee based on scope: number of campaigns, markets and languages. I don’t take a percentage of your ad spend, so my goal is to improve your results, not to make you spend more.',
            'You pay the ad budget directly to Google. As a guide, around €300 per month is usually enough to start generating results and learning what works; from there it is adjusted to your industry and goals. There is no long-term contract: you can cancel at any time.',
          ],
        },
      ],
      resultsTitle: 'Results of my Google Ads campaigns',
      resultsIntro: 'Average improvements achieved in the Google Ads accounts I manage:',
      metrics: [
        { value: '+80%', label: 'Click-through rate (CTR)' },
        { value: '-40%', label: 'Cost per click (CPC)' },
        { value: '+125%', label: 'Conversions' },
      ],
      quote: {
        text: 'Alberto did a great job with our Google Ads campaign for the Spanish market. He really understood our audience and delivered thoughtful, well-structured ads that hit the mark.',
        author: 'pulsetto',
        context: 'Google Ads campaign for the Spanish market · Lithuania',
      },
      faq: [
        {
          q: 'How much does Google Ads management cost?',
          a: 'I charge a flat monthly fee based on the number of campaigns, markets and languages. I don’t take a percentage of your ad spend. In the free consultation I give you a fixed quote.',
        },
        {
          q: 'How much budget do I need to advertise on Google Ads?',
          a: 'As a starting point, around €300 per month is usually enough to start generating results and data. The ideal budget depends on the cost per click in your industry and your goals, and we adjust it based on results.',
        },
        {
          q: 'When will I start seeing results?',
          a: 'Significant improvements are usually visible within the first 2 weeks. For consolidated results I recommend at least 3 months of continuous work.',
        },
        {
          q: 'Can you manage my existing Google Ads account?',
          a: 'Yes. I start with an account audit to find wasted spend and opportunities, and then optimise it. The account and its history remain yours.',
        },
        {
          q: 'What is the difference between Google Ads and Facebook Ads?',
          a: 'Google Ads reaches people who are already searching for what you offer (existing demand). Facebook and Instagram Ads reach people based on their interests and behaviour before they search (creating demand). The best strategy often combines both.',
        },
      ],
    },
    fr: {
      metaTitle: 'Gestion Google Ads | Consultant freelance certifié | Admastr',
      metaDescription:
        'Gestion de campagnes Google Ads orientée conversions : mots-clés, annonces, suivi et optimisation continue. Tarif mensuel fixe, sans engagement. Consultation gratuite.',
      name: 'Gestion Google Ads',
      badge: 'Service Google Ads',
      h1: 'Gestion Google Ads orientée acquisition de clients',
      intro: [
        'Je suis Alberto Rodríguez Cuartero, consultant freelance Google Ads certifié par Google, avec plus de 8 ans d’expérience en publicité digitale. Je conçois, lance et optimise des campagnes pour que votre investissement se transforme en clients et en ventes, pas seulement en clics.',
        'Google Ads vous place devant les internautes au moment précis où ils recherchent ce que vous proposez. Mon travail : vous faire apparaître sur les bonnes recherches, avec le bon message, au coût par conversion le plus bas possible. Vous travaillez directement avec moi, avec un tarif mensuel fixe et sans engagement.',
      ],
      sections: [
        {
          title: 'Que comprend la gestion Google Ads ?',
          bullets: [
            'Audit de votre compte actuel (ou création de zéro) et analyse de la concurrence.',
            'Recherche approfondie de mots-clés et de l’intention de recherche de vos clients.',
            'Structure des campagnes et des groupes d’annonces, avec mots-clés négatifs pour ne pas payer de clics inutiles.',
            'Rédaction des annonces et des éléments (extensions) qui mettent en valeur votre proposition de valeur.',
            'Mise en place et vérification du suivi des conversions : formulaires, appels et achats.',
            'Ciblage avancé par audience, zone géographique, appareil et horaires.',
            'Optimisation continue des enchères, budgets, annonces et termes de recherche.',
            'Rapport mensuel : impressions, clics, CTR, conversions, coût par conversion, analyse de la concurrence et recommandations.',
          ],
        },
        {
          title: 'À qui s’adresse ce service ?',
          paragraphs: [
            'Aux entreprises et aux indépendants qui veulent attirer des clients qui recherchent déjà ce qu’ils vendent : entreprises de services, e-commerçants, entreprises B2B et marques qui se lancent sur un nouveau marché.',
            'Je gère des campagnes en espagnol, en anglais et en français, pour la France, l’Espagne, l’Amérique latine et d’autres marchés internationaux. Si vous avez déjà des campagnes mais que votre coût par client est trop élevé, je commence par un audit pour identifier où le budget se perd.',
          ],
        },
        {
          title: 'Ma méthode',
          steps: [
            { title: 'Analyse et diagnostic', text: 'J’étudie votre activité, votre compte, vos concurrents et les recherches de vos clients pour repérer les opportunités.' },
            { title: 'Stratégie sur mesure', text: 'Je définis les objectifs, le budget, les mots-clés et la structure des campagnes adaptés à votre activité.' },
            { title: 'Mise en œuvre', text: 'Je crée les campagnes, les annonces et le suivi des conversions, et je vérifie tout avant le lancement.' },
            { title: 'Optimisation et croissance', text: 'J’ajuste enchères, annonces et mots-clés à partir des données et je développe ce qui fonctionne.' },
          ],
        },
        {
          title: 'Tarif de la gestion Google Ads',
          paragraphs: [
            'Je travaille avec un tarif mensuel fixe qui dépend du périmètre : nombre de campagnes, de marchés et de langues. Je ne prends pas de pourcentage sur votre budget publicitaire : mon objectif est d’améliorer vos résultats, pas de vous faire dépenser plus.',
            'Le budget publicitaire est payé directement à Google. À titre indicatif, environ 300 € par mois suffisent généralement pour commencer à obtenir des résultats et apprendre ce qui fonctionne ; on l’ajuste ensuite selon votre secteur et vos objectifs. Sans engagement : vous pouvez arrêter quand vous voulez.',
          ],
        },
      ],
      resultsTitle: 'Résultats de mes campagnes Google Ads',
      resultsIntro: 'Améliorations moyennes obtenues sur les comptes Google Ads que je gère :',
      metrics: [
        { value: '+80%', label: 'Taux de clics (CTR)' },
        { value: '-40%', label: 'Coût par clic (CPC)' },
        { value: '+125%', label: 'Conversions' },
      ],
      quote: {
        text: 'Alberto did a great job with our Google Ads campaign for the Spanish market. He really understood our audience and delivered thoughtful, well-structured ads that hit the mark.',
        author: 'pulsetto',
        context: 'Campagne Google Ads pour le marché espagnol · Lituanie',
      },
      faq: [
        {
          q: 'Combien coûte la gestion Google Ads ?',
          a: 'Je travaille avec un tarif mensuel fixe selon le nombre de campagnes, de marchés et de langues. Je ne prends pas de pourcentage sur le budget publicitaire. Lors de la consultation gratuite, je vous donne un devis ferme.',
        },
        {
          q: 'Quel budget faut-il pour faire de la publicité sur Google Ads ?',
          a: 'Pour commencer, environ 300 € par mois suffisent généralement pour obtenir des premiers résultats et des données. Le budget idéal dépend du coût par clic de votre secteur et de vos objectifs, et on l’ajuste selon les résultats.',
        },
        {
          q: 'Quand vais-je voir des résultats ?',
          a: 'Des améliorations significatives sont généralement visibles dès les 2 premières semaines. Pour des résultats consolidés, je recommande au moins 3 mois de travail continu.',
        },
        {
          q: 'Pouvez-vous gérer mon compte Google Ads existant ?',
          a: 'Oui. Je commence par un audit du compte pour repérer le budget gaspillé et les opportunités, puis je l’optimise. Le compte et son historique restent les vôtres.',
        },
        {
          q: 'Quelle est la différence entre Google Ads et Facebook Ads ?',
          a: 'Google Ads touche les personnes qui recherchent déjà ce que vous proposez (demande existante). Facebook et Instagram Ads touchent les personnes selon leurs centres d’intérêt et leur comportement avant qu’elles ne cherchent (création de demande). La meilleure stratégie combine souvent les deux.',
        },
      ],
    },
  },
  'facebook-ads': {
    es: {
      metaTitle: 'Gestión de Facebook Ads e Instagram Ads (Meta Ads) | Admastr',
      metaDescription:
        'Campañas de Facebook e Instagram Ads orientadas a ventas: audiencias, creatividades, píxel de Meta, retargeting y optimización continua. Tarifa fija, sin permanencia. Consulta gratuita.',
      name: 'Gestión de Facebook Ads e Instagram Ads',
      badge: 'Servicio de Meta Ads',
      h1: 'Gestión de Facebook Ads e Instagram Ads que generan ventas',
      intro: [
        'Soy Alberto Rodríguez Cuartero, consultor freelance de publicidad en Meta (Facebook e Instagram) certificado y con más de 8 años de experiencia. Creo campañas orientadas a resultados que llegan a tu público ideal y lo convierten en clientes.',
        'Facebook e Instagram te permiten llegar a personas por sus intereses, su comportamiento y su relación con tu marca, incluso antes de que te busquen. Me encargo de toda la estrategia, de las audiencias a las creatividades, y trabajas directamente conmigo, con tarifa fija mensual y sin permanencia.',
      ],
      sections: [
        {
          title: '¿Qué incluye la gestión de Facebook e Instagram Ads?',
          bullets: [
            'Análisis de tu negocio, tu público y tu competencia, y auditoría de tu cuenta publicitaria si ya existe.',
            'Estrategia de embudo: captación, consideración y conversión.',
            'Creación de audiencias personalizadas y similares a partir de tus clientes, visitas web y seguidores.',
            'Diseño y textos de anuncios de alto impacto (imagen, vídeo y carrusel) adaptados a cada formato.',
            'Configuración del píxel de Meta y de los eventos de conversión para medir ventas y contactos reales.',
            'Optimización de campañas para conversiones, no solo para alcance o clics.',
            'Retargeting estratégico para recuperar a quienes visitaron tu web sin comprar.',
            'Pruebas A/B de creatividades y audiencias, y un informe mensual con resultados y próximos pasos.',
          ],
        },
        {
          title: '¿Para quién es este servicio?',
          paragraphs: [
            'Para tiendas online, marcas y negocios de servicios que quieren generar demanda, conseguir contactos (leads) o vender más a un público que todavía no los conoce. Funciona especialmente bien en productos y servicios visuales, lanzamientos y ofertas.',
            'Gestiono campañas en español, inglés y francés para cualquier mercado. Si ya invertiste en Facebook Ads sin buenos resultados, revisamos juntos qué falló: muchas veces el problema está en el seguimiento, la audiencia o la oferta, no en la plataforma.',
          ],
        },
        {
          title: 'Cómo trabajo',
          steps: [
            { title: 'Análisis y diagnóstico', text: 'Estudio tu negocio, tu público, tus datos y lo que hace tu competencia en Meta.' },
            { title: 'Estrategia personalizada', text: 'Defino objetivos, embudo, audiencias, mensajes y presupuesto.' },
            { title: 'Implementación', text: 'Configuro el píxel y las conversiones, creo los anuncios y lanzo las campañas.' },
            { title: 'Optimización y escalado', text: 'Pruebo creatividades y audiencias, corto lo que no funciona y escalo lo que vende.' },
          ],
        },
        {
          title: 'Precio de la gestión de Facebook Ads',
          paragraphs: [
            'Trabajo con una tarifa fija mensual según el número de campañas, mercados y la producción de creatividades que necesites. No cobro un porcentaje de tu inversión publicitaria.',
            'El presupuesto de los anuncios lo pagas directamente a Meta. Como referencia, unos 300 € al mes suelen ser suficientes para empezar a obtener resultados y aprender qué funciona. Sin permanencia: puedes cancelar cuando quieras.',
          ],
        },
      ],
      resultsTitle: 'Resultados de mis campañas de Facebook e Instagram Ads',
      resultsIntro: 'Mejoras medias obtenidas en las cuentas de Meta Ads que gestiono:',
      metrics: [
        { value: '+210%', label: 'Alcance' },
        { value: '-35%', label: 'Coste por resultado' },
        { value: '+95%', label: 'Ventas' },
      ],
      faq: [
        {
          q: '¿Cuánto cuesta la gestión de Facebook Ads?',
          a: 'Trabajo con una tarifa fija mensual según el número de campañas, mercados y creatividades. No cobro un porcentaje de la inversión publicitaria. En la consulta gratuita te doy un presupuesto cerrado.',
        },
        {
          q: '¿Gestionas también Instagram Ads?',
          a: 'Sí. Facebook e Instagram se gestionan desde la misma plataforma (el Administrador de anuncios de Meta), así que tus campañas pueden mostrarse en ambas redes y optimizarse en conjunto.',
        },
        {
          q: '¿Necesito tener los anuncios hechos?',
          a: 'No. Yo me encargo del diseño y de los textos de los anuncios. Solo necesito tu material de marca (logotipo, fotos de producto o vídeos si los tienes) y conocer bien tu oferta.',
        },
        {
          q: '¿Qué es el píxel de Meta y por qué es importante?',
          a: 'Es un código que se instala en tu web y le dice a Meta qué personas compran o te contactan. Sin él, las campañas no pueden optimizarse para ventas ni hacer retargeting, así que lo configuro y verifico al empezar.',
        },
        {
          q: '¿Cuándo empezaré a ver resultados?',
          a: 'Las campañas necesitan una primera fase de aprendizaje; normalmente se ven mejoras en las primeras 2 semanas. Para resultados consolidados recomiendo un mínimo de 3 meses.',
        },
      ],
    },
    en: {
      metaTitle: 'Facebook Ads & Instagram Ads Management (Meta Ads) | Admastr',
      metaDescription:
        'Sales-focused Facebook and Instagram Ads campaigns: audiences, creatives, Meta pixel, retargeting and continuous optimisation. Flat fee, no long-term contract. Free consultation.',
      name: 'Facebook Ads and Instagram Ads management',
      badge: 'Meta Ads service',
      h1: 'Facebook Ads and Instagram Ads management that drives sales',
      intro: [
        'I’m Alberto Rodríguez Cuartero, a certified freelance Meta advertising (Facebook and Instagram) consultant with more than 8 years of experience. I build results-driven campaigns that reach your ideal audience and turn it into customers.',
        'Facebook and Instagram let you reach people based on their interests, behaviour and relationship with your brand, even before they search for you. I handle the whole strategy, from audiences to creatives, and you work directly with me, on a flat monthly fee with no long-term contract.',
      ],
      sections: [
        {
          title: 'What does Facebook and Instagram Ads management include?',
          bullets: [
            'Analysis of your business, audience and competitors, plus an audit of your ad account if you already have one.',
            'Funnel strategy: awareness, consideration and conversion.',
            'Custom and lookalike audiences built from your customers, website visitors and followers.',
            'High-impact ad design and copy (image, video and carousel) adapted to each placement.',
            'Meta pixel and conversion events set up to measure real sales and leads.',
            'Campaigns optimised for conversions, not just reach or clicks.',
            'Strategic retargeting to win back visitors who left without buying.',
            'A/B testing of creatives and audiences, and a monthly report with results and next steps.',
          ],
        },
        {
          title: 'Who is this service for?',
          paragraphs: [
            'For online shops, brands and service businesses that want to create demand, generate leads or sell more to people who don’t know them yet. It works especially well for visual products and services, launches and offers.',
            'I run campaigns in Spanish, English and French for any market. If you have already spent on Facebook Ads without good results, we review what went wrong together: the problem is often tracking, audience or offer, not the platform.',
          ],
        },
        {
          title: 'How I work',
          steps: [
            { title: 'Analysis and diagnosis', text: 'I study your business, your audience, your data and what your competitors do on Meta.' },
            { title: 'Tailored strategy', text: 'I define goals, funnel, audiences, messaging and budget.' },
            { title: 'Implementation', text: 'I set up the pixel and conversions, create the ads and launch the campaigns.' },
            { title: 'Optimisation and scaling', text: 'I test creatives and audiences, cut what doesn’t work and scale what sells.' },
          ],
        },
        {
          title: 'Facebook Ads management pricing',
          paragraphs: [
            'I charge a flat monthly fee based on the number of campaigns, markets and creatives you need. I don’t take a percentage of your ad spend.',
            'You pay the ad budget directly to Meta. As a guide, around €300 per month is usually enough to start getting results and learning what works. No long-term contract: you can cancel at any time.',
          ],
        },
      ],
      resultsTitle: 'Results of my Facebook and Instagram Ads campaigns',
      resultsIntro: 'Average improvements achieved in the Meta Ads accounts I manage:',
      metrics: [
        { value: '+210%', label: 'Reach' },
        { value: '-35%', label: 'Cost per result' },
        { value: '+95%', label: 'Sales' },
      ],
      faq: [
        {
          q: 'How much does Facebook Ads management cost?',
          a: 'I charge a flat monthly fee based on the number of campaigns, markets and creatives. I don’t take a percentage of your ad spend. In the free consultation I give you a fixed quote.',
        },
        {
          q: 'Do you also manage Instagram Ads?',
          a: 'Yes. Facebook and Instagram are managed from the same platform (Meta Ads Manager), so your campaigns can run on both networks and be optimised together.',
        },
        {
          q: 'Do I need to have the ads ready?',
          a: 'No. I take care of ad design and copy. I just need your brand assets (logo, product photos or videos if you have them) and a good understanding of your offer.',
        },
        {
          q: 'What is the Meta pixel and why does it matter?',
          a: 'It is a piece of code installed on your website that tells Meta which people buy or contact you. Without it, campaigns cannot optimise for sales or retarget visitors, so I set it up and verify it from the start.',
        },
        {
          q: 'When will I start seeing results?',
          a: 'Campaigns need an initial learning phase; improvements are usually visible within the first 2 weeks. For consolidated results I recommend at least 3 months.',
        },
      ],
    },
    fr: {
      metaTitle: 'Gestion Facebook Ads et Instagram Ads (Meta Ads) | Admastr',
      metaDescription:
        'Campagnes Facebook et Instagram Ads orientées ventes : audiences, créations, pixel Meta, retargeting et optimisation continue. Tarif fixe, sans engagement. Consultation gratuite.',
      name: 'Gestion Facebook Ads et Instagram Ads',
      badge: 'Service Meta Ads',
      h1: 'Gestion Facebook Ads et Instagram Ads qui génère des ventes',
      intro: [
        'Je suis Alberto Rodríguez Cuartero, consultant freelance certifié en publicité Meta (Facebook et Instagram), avec plus de 8 ans d’expérience. Je crée des campagnes orientées résultats qui touchent votre public idéal et le transforment en clients.',
        'Facebook et Instagram permettent de toucher les gens selon leurs centres d’intérêt, leur comportement et leur relation avec votre marque, avant même qu’ils ne vous cherchent. Je prends en charge toute la stratégie, des audiences aux créations, et vous travaillez directement avec moi, avec un tarif mensuel fixe et sans engagement.',
      ],
      sections: [
        {
          title: 'Que comprend la gestion Facebook et Instagram Ads ?',
          bullets: [
            'Analyse de votre activité, de votre public et de vos concurrents, et audit de votre compte publicitaire s’il existe.',
            'Stratégie d’entonnoir : notoriété, considération et conversion.',
            'Audiences personnalisées et similaires créées à partir de vos clients, visiteurs du site et abonnés.',
            'Conception et rédaction d’annonces à fort impact (image, vidéo et carrousel) adaptées à chaque format.',
            'Mise en place du pixel Meta et des événements de conversion pour mesurer les ventes et contacts réels.',
            'Campagnes optimisées pour les conversions, pas seulement pour la portée ou les clics.',
            'Retargeting stratégique pour reconquérir les visiteurs partis sans acheter.',
            'Tests A/B des créations et des audiences, et rapport mensuel avec résultats et prochaines étapes.',
          ],
        },
        {
          title: 'À qui s’adresse ce service ?',
          paragraphs: [
            'Aux boutiques en ligne, aux marques et aux entreprises de services qui veulent créer de la demande, générer des contacts (leads) ou vendre davantage à un public qui ne les connaît pas encore. C’est particulièrement efficace pour les produits et services visuels, les lancements et les offres.',
            'Je gère des campagnes en espagnol, en anglais et en français pour tous les marchés. Si vous avez déjà investi dans Facebook Ads sans bons résultats, nous analysons ensemble ce qui n’a pas marché : le problème vient souvent du suivi, de l’audience ou de l’offre, pas de la plateforme.',
          ],
        },
        {
          title: 'Ma méthode',
          steps: [
            { title: 'Analyse et diagnostic', text: 'J’étudie votre activité, votre public, vos données et ce que font vos concurrents sur Meta.' },
            { title: 'Stratégie sur mesure', text: 'Je définis objectifs, entonnoir, audiences, messages et budget.' },
            { title: 'Mise en œuvre', text: 'J’installe le pixel et les conversions, je crée les annonces et je lance les campagnes.' },
            { title: 'Optimisation et croissance', text: 'Je teste créations et audiences, j’arrête ce qui ne marche pas et je développe ce qui vend.' },
          ],
        },
        {
          title: 'Tarif de la gestion Facebook Ads',
          paragraphs: [
            'Je travaille avec un tarif mensuel fixe selon le nombre de campagnes, de marchés et de créations nécessaires. Je ne prends pas de pourcentage sur votre budget publicitaire.',
            'Le budget publicitaire est payé directement à Meta. À titre indicatif, environ 300 € par mois suffisent généralement pour obtenir des premiers résultats et apprendre ce qui fonctionne. Sans engagement : vous pouvez arrêter quand vous voulez.',
          ],
        },
      ],
      resultsTitle: 'Résultats de mes campagnes Facebook et Instagram Ads',
      resultsIntro: 'Améliorations moyennes obtenues sur les comptes Meta Ads que je gère :',
      metrics: [
        { value: '+210%', label: 'Portée' },
        { value: '-35%', label: 'Coût par résultat' },
        { value: '+95%', label: 'Ventes' },
      ],
      faq: [
        {
          q: 'Combien coûte la gestion Facebook Ads ?',
          a: 'Je travaille avec un tarif mensuel fixe selon le nombre de campagnes, de marchés et de créations. Je ne prends pas de pourcentage sur le budget publicitaire. Lors de la consultation gratuite, je vous donne un devis ferme.',
        },
        {
          q: 'Gérez-vous aussi Instagram Ads ?',
          a: 'Oui. Facebook et Instagram se gèrent depuis la même plateforme (le Gestionnaire de publicités Meta) : vos campagnes peuvent être diffusées sur les deux réseaux et optimisées ensemble.',
        },
        {
          q: 'Dois-je fournir les annonces ?',
          a: 'Non. Je m’occupe de la conception et des textes des annonces. J’ai seulement besoin de vos éléments de marque (logo, photos de produits ou vidéos si vous en avez) et de bien connaître votre offre.',
        },
        {
          q: 'Qu’est-ce que le pixel Meta et pourquoi est-il important ?',
          a: 'C’est un code installé sur votre site qui indique à Meta quelles personnes achètent ou vous contactent. Sans lui, les campagnes ne peuvent ni s’optimiser pour les ventes ni faire de retargeting : je le configure et le vérifie dès le départ.',
        },
        {
          q: 'Quand vais-je voir des résultats ?',
          a: 'Les campagnes ont besoin d’une phase d’apprentissage ; des améliorations sont généralement visibles dès les 2 premières semaines. Pour des résultats consolidés, je recommande au moins 3 mois.',
        },
      ],
    },
  },
};
