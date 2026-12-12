import type { Language } from '../contexts/LanguageContext';
import type { ServiceContent } from './services';

// Local SEO and GEO (generative engine optimization) pages for Luxembourg.
export type SearchServiceKey = 'seo-local' | 'geo';

const SEO_GOALS = {
  fr: [
    { value: 'Top 3', label: 'Pack local Google Maps visé' },
    { value: '3', label: 'Langues : FR, EN, ES' },
    { value: '1×', label: 'Rapport de positions par mois' },
  ],
  es: [
    { value: 'Top 3', label: 'Objetivo en el pack local de Maps' },
    { value: '3', label: 'Idiomas: FR, EN, ES' },
    { value: '1×', label: 'Informe de posiciones al mes' },
  ],
  en: [
    { value: 'Top 3', label: 'Google Maps local pack target' },
    { value: '3', label: 'Languages: FR, EN, ES' },
    { value: '1×', label: 'Ranking report per month' },
  ],
};

const GEO_GOALS = {
  fr: [
    { value: '4', label: 'Assistants IA suivis' },
    { value: '3', label: 'Langues : FR, EN, ES' },
    { value: '1×', label: 'Rapport de visibilité IA par mois' },
  ],
  es: [
    { value: '4', label: 'Asistentes de IA seguidos' },
    { value: '3', label: 'Idiomas: FR, EN, ES' },
    { value: '1×', label: 'Informe de visibilidad IA al mes' },
  ],
  en: [
    { value: '4', label: 'AI assistants tracked' },
    { value: '3', label: 'Languages: FR, EN, ES' },
    { value: '1×', label: 'AI visibility report per month' },
  ],
};

export const searchServices: Record<SearchServiceKey, Record<Language, ServiceContent>> = {
  'seo-local': {
    fr: {
      metaTitle: 'SEO local au Luxembourg : agence ou consultant ? | Admastr',
      metaDescription:
        'SEO local au Luxembourg : fiche Google Business, Google Maps, pages locales et avis. Un consultant freelance à Dippach.',
      name: 'SEO local au Luxembourg',
      badge: 'Google Maps · Luxembourg',
      h1: 'Consultant SEO local au Luxembourg',
      intro: [
        'Vous cherchez une agence de SEO local au Luxembourg ? Je vous propose une alternative : un consultant freelance basé à Dippach, qui travaille directement avec vous pour que votre entreprise apparaisse sur Google Maps et dans les résultats locaux quand vos clients vous cherchent.',
        'Le référencement local, c’est ce qui fait apparaître votre entreprise quand quelqu’un tape « plombier Luxembourg » ou « restaurant près de moi ». Je travaille votre fiche d’établissement Google, vos pages locales et vos avis, en français, en anglais et en espagnol.',
      ],
      sections: [
        {
          title: 'Pourquoi le SEO local compte au Luxembourg',
          bullets: [
            'Les recherches locales mènent souvent à un appel ou à une visite le jour même.',
            'Le pack local (les 3 entreprises affichées avec la carte) capte une grande partie des clics.',
            'Le marché est multilingue : vos clients cherchent en français, en anglais, en allemand ou en portugais.',
            'Contrairement à la publicité, chaque visite issue du référencement naturel ne vous coûte rien.',
          ],
        },
        {
          title: 'Ce que comprend l’accompagnement',
          bullets: [
            'Audit de votre visibilité locale et de vos concurrents sur Google Maps.',
            'Optimisation complète de votre fiche d’établissement Google : catégories, services, photos, horaires, publications.',
            'Stratégie d’avis clients : comment en obtenir plus et comment y répondre.',
            'Pages locales sur votre site, par ville et par langue, avec les bonnes données structurées.',
            'Cohérence de votre nom, adresse et téléphone dans les annuaires.',
            'Suivi mensuel des positions et des appels générés par votre fiche.',
          ],
        },
        {
          title: 'Ma méthode',
          steps: [
            { title: 'Audit', text: 'J’analyse votre fiche, votre site et les entreprises qui apparaissent devant vous.' },
            { title: 'Priorités', text: 'Je définis les recherches à viser par ville et par langue.' },
            { title: 'Optimisation', text: 'J’améliore la fiche, le site et les annuaires, et je mets en place le suivi.' },
            { title: 'Suivi', text: 'Je mesure les positions et les contacts, et j’ajuste chaque mois.' },
          ],
        },
        {
          title: 'SEO local, Google Ads ou les deux ?',
          paragraphs: [
            'Le SEO local construit une visibilité durable mais prend quelques mois. Google Ads apporte des contacts dès le premier jour. Beaucoup d’entreprises combinent les deux : voir mon accompagnement de [consultant Google Ads au Luxembourg](page:luxembourg) et mon guide [Google Ads pour les entreprises locales au Luxembourg](page:guide-google-ads-luxembourg).',
            'Pour être aussi recommandé par ChatGPT et les autres assistants IA, voir [le GEO au Luxembourg](page:geo). Le tarif dépend du nombre d’établissements, de villes et de langues : parlons-en lors de la consultation gratuite.',
          ],
        },
      ],
      resultsTitle: 'Objectifs de l’accompagnement',
      resultsIntro: 'Ce que je vise et ce que je mesure pour votre visibilité locale :',
      metrics: SEO_GOALS.fr,
      faq: [
        { q: 'Êtes-vous une agence SEO ?', a: 'Non, je suis consultant freelance. Vous travaillez directement avec la personne qui fait le travail, sans intermédiaire.' },
        { q: 'Combien de temps faut-il pour voir des résultats ?', a: 'Les premières améliorations sur la fiche Google sont souvent visibles en quelques semaines ; un bon positionnement local se construit sur plusieurs mois.' },
        { q: 'Faut-il avoir une adresse physique ?', a: 'Pour apparaître sur Google Maps, il faut une adresse ou une zone de service déclarée. Les entreprises qui se déplacent chez le client peuvent masquer leur adresse.' },
        { q: 'Pouvez-vous garantir la première place ?', a: 'Non, et personne ne le peut : Google décide du classement. Je travaille sur tout ce qui l’influence et je mesure les progrès chaque mois.' },
      ],
    },
    es: {
      metaTitle: 'SEO local en Luxemburgo: ¿agencia o consultor? | Admastr',
      metaDescription:
        'SEO local en Luxemburgo: ficha de Google Business, Google Maps, páginas locales y reseñas. Consultor freelance en Dippach.',
      name: 'SEO local en Luxemburgo',
      badge: 'Google Maps · Luxemburgo',
      h1: 'Consultor de SEO local en Luxemburgo',
      intro: [
        '¿Buscas una agencia de SEO local en Luxemburgo? Te propongo una alternativa: un consultor freelance en Dippach que trabaja directamente contigo para que tu negocio aparezca en Google Maps y en los resultados locales cuando tus clientes te buscan.',
        'El posicionamiento local es lo que hace aparecer tu negocio cuando alguien busca «fontanero Luxemburgo» o «restaurante cerca de mí». Trabajo tu ficha de Google, tus páginas locales y tus reseñas, en francés, inglés y español.',
      ],
      sections: [
        {
          title: 'Por qué el SEO local importa en Luxemburgo',
          bullets: [
            'Las búsquedas locales suelen acabar en una llamada o una visita el mismo día.',
            'El pack local (los 3 negocios que aparecen con el mapa) se lleva gran parte de los clics.',
            'El mercado es multilingüe: tus clientes buscan en francés, inglés, alemán o portugués.',
            'A diferencia de la publicidad, cada visita orgánica no te cuesta nada.',
          ],
        },
        {
          title: 'Qué incluye',
          bullets: [
            'Auditoría de tu visibilidad local y de tus competidores en Google Maps.',
            'Optimización completa de tu ficha de Google: categorías, servicios, fotos, horarios y publicaciones.',
            'Estrategia de reseñas: cómo conseguir más y cómo responderlas.',
            'Páginas locales en tu web, por ciudad e idioma, con datos estructurados.',
            'Coherencia de nombre, dirección y teléfono en los directorios.',
            'Seguimiento mensual de posiciones y de las llamadas que genera tu ficha.',
          ],
        },
        {
          title: 'Mi método',
          steps: [
            { title: 'Auditoría', text: 'Analizo tu ficha, tu web y los negocios que aparecen por delante de ti.' },
            { title: 'Prioridades', text: 'Defino las búsquedas objetivo por ciudad e idioma.' },
            { title: 'Optimización', text: 'Mejoro la ficha, la web y los directorios, y configuro el seguimiento.' },
            { title: 'Seguimiento', text: 'Mido posiciones y contactos, y ajusto cada mes.' },
          ],
        },
        {
          title: '¿SEO local, Google Ads o los dos?',
          paragraphs: [
            'El SEO local construye visibilidad duradera pero tarda unos meses. Google Ads trae contactos desde el primer día. Muchos negocios combinan ambos: mira mi servicio de [consultor de Google Ads en Luxemburgo](page:luxembourg) y mi guía de [Google Ads para negocios locales en Luxemburgo](page:guide-google-ads-luxembourg).',
            'Para que también te recomienden ChatGPT y otros asistentes de IA, mira [el GEO en Luxemburgo](page:geo). El precio depende del número de locales, ciudades e idiomas: lo vemos en la consulta gratuita.',
          ],
        },
      ],
      resultsTitle: 'Objetivos del servicio',
      resultsIntro: 'Lo que busco y lo que mido para tu visibilidad local:',
      metrics: SEO_GOALS.es,
      faq: [
        { q: '¿Eres una agencia de SEO?', a: 'No, soy consultor freelance. Trabajas directamente con quien hace el trabajo, sin intermediarios.' },
        { q: '¿Cuánto se tarda en ver resultados?', a: 'Las primeras mejoras en la ficha de Google suelen notarse en pocas semanas; un buen posicionamiento local se construye en varios meses.' },
        { q: '¿Hace falta una dirección física?', a: 'Para salir en Google Maps necesitas una dirección o una zona de servicio. Si vas a casa del cliente, puedes ocultar la dirección.' },
        { q: '¿Garantizas el primer puesto?', a: 'No, y nadie puede: el orden lo decide Google. Trabajo todo lo que influye en él y mido el progreso cada mes.' },
      ],
    },
    en: {
      metaTitle: 'Local SEO in Luxembourg: Agency or Consultant? | Admastr',
      metaDescription:
        'Local SEO in Luxembourg: Google Business Profile, Google Maps, local pages and reviews. A freelance consultant in Dippach.',
      name: 'Local SEO in Luxembourg',
      badge: 'Google Maps · Luxembourg',
      h1: 'Local SEO consultant in Luxembourg',
      intro: [
        'Looking for a local SEO agency in Luxembourg? Here is an alternative: a freelance consultant based in Dippach who works directly with you so your business shows up on Google Maps and in local results when customers search for you.',
        'Local SEO is what makes your business appear when someone searches “plumber Luxembourg” or “restaurant near me”. I work on your Google Business Profile, your local pages and your reviews, in French, English and Spanish.',
      ],
      sections: [
        {
          title: 'Why local SEO matters in Luxembourg',
          bullets: [
            'Local searches often lead to a call or a visit the same day.',
            'The local pack (the 3 businesses shown with the map) takes a large share of clicks.',
            'The market is multilingual: customers search in French, English, German or Portuguese.',
            'Unlike ads, every organic visit costs you nothing.',
          ],
        },
        {
          title: 'What’s included',
          bullets: [
            'Audit of your local visibility and your competitors on Google Maps.',
            'Full Google Business Profile optimization: categories, services, photos, hours and posts.',
            'Review strategy: how to get more and how to reply.',
            'Local pages on your website, per city and language, with structured data.',
            'Consistent name, address and phone number across directories.',
            'Monthly tracking of rankings and of the calls your profile generates.',
          ],
        },
        {
          title: 'My method',
          steps: [
            { title: 'Audit', text: 'I analyse your profile, your website and the businesses ranking above you.' },
            { title: 'Priorities', text: 'I pick the searches to target by city and language.' },
            { title: 'Optimization', text: 'I improve the profile, the website and the directories, and set up tracking.' },
            { title: 'Follow-up', text: 'I measure rankings and leads, and adjust every month.' },
          ],
        },
        {
          title: 'Local SEO, Google Ads or both?',
          paragraphs: [
            'Local SEO builds lasting visibility but takes a few months. Google Ads brings leads from day one. Many businesses combine both: see my [Google Ads consultant service in Luxembourg](page:luxembourg) and my guide to [Google Ads for local businesses in Luxembourg](page:guide-google-ads-luxembourg).',
            'To also be recommended by ChatGPT and other AI assistants, see [GEO in Luxembourg](page:geo). Pricing depends on the number of locations, cities and languages: let’s discuss it in the free consultation.',
          ],
        },
      ],
      resultsTitle: 'Service goals',
      resultsIntro: 'What I aim for and measure for your local visibility:',
      metrics: SEO_GOALS.en,
      faq: [
        { q: 'Are you an SEO agency?', a: 'No, I’m a freelance consultant. You work directly with the person doing the work, with no middlemen.' },
        { q: 'How long until I see results?', a: 'The first Google profile improvements often show within weeks; strong local rankings are built over several months.' },
        { q: 'Do I need a physical address?', a: 'To appear on Google Maps you need an address or a declared service area. Businesses that travel to customers can hide their address.' },
        { q: 'Can you guarantee first place?', a: 'No, and nobody can: Google decides the ranking. I work on everything that influences it and measure progress every month.' },
      ],
    },
  },
  geo: {
    fr: {
      metaTitle: 'GEO au Luxembourg : visibilité dans ChatGPT et l’IA | Admastr',
      metaDescription:
        'GEO au Luxembourg : faites recommander votre entreprise par ChatGPT, Gemini, Perplexity et les AI Overviews de Google.',
      name: 'GEO au Luxembourg',
      badge: 'IA générative · Luxembourg',
      h1: 'GEO au Luxembourg : être recommandé par ChatGPT et l’IA',
      intro: [
        'De plus en plus de clients demandent à ChatGPT, Gemini ou Perplexity « quel est le meilleur… au Luxembourg ? » au lieu de chercher sur Google. Le GEO (Generative Engine Optimization) consiste à faire en sorte que ces assistants connaissent votre entreprise, la comprennent et la citent.',
        'Plutôt qu’une agence GEO, je vous propose un accompagnement direct avec un consultant freelance basé à Dippach. J’applique sur votre site les mêmes méthodes que sur le mien : données structurées, fichier llms.txt, contenus qui répondent clairement aux questions.',
      ],
      sections: [
        {
          title: 'Pourquoi le GEO maintenant',
          bullets: [
            'Les assistants IA et les AI Overviews de Google répondent directement, avec seulement quelques entreprises citées.',
            'Ils s’appuient sur des sources qu’ils comprennent bien : sites clairs, données structurées, avis, annuaires et articles.',
            'Peu d’entreprises luxembourgeoises s’en occupent encore : c’est le moment de prendre de l’avance.',
            'Le GEO renforce aussi votre SEO classique : les deux reposent sur un contenu clair et fiable.',
          ],
        },
        {
          title: 'Ce que comprend l’accompagnement',
          bullets: [
            'Audit : que répondent ChatGPT, Gemini, Perplexity et Copilot quand on demande votre métier au Luxembourg ?',
            'Données structurées (schema.org) pour votre entreprise, vos services, vos avis et vos FAQ.',
            'Fichier llms.txt et accès propre des robots d’IA à votre site.',
            'Contenus qui répondent aux vraies questions de vos clients, dans chaque langue.',
            'Cohérence de vos informations sur Google, les annuaires et les plateformes d’avis.',
            'Suivi mensuel de vos mentions dans les réponses des assistants IA.',
          ],
        },
        {
          title: 'Ma méthode',
          steps: [
            { title: 'Audit IA', text: 'Je teste les questions que posent vos clients et je note qui est cité.' },
            { title: 'Fondations', text: 'Je mets en place données structurées, llms.txt et informations cohérentes.' },
            { title: 'Contenus', text: 'Je crée ou améliore les pages qui répondent aux questions clés.' },
            { title: 'Suivi', text: 'Je mesure vos mentions chaque mois et j’ajuste.' },
          ],
        },
        {
          title: 'GEO, SEO local et publicité',
          paragraphs: [
            'Le GEO fonctionne mieux avec une base solide en référencement local : voir [le SEO local au Luxembourg](page:seo-local). Pour des contacts immédiats pendant que votre visibilité se construit, voir [mes campagnes Google Ads au Luxembourg](page:luxembourg).',
            'Le tarif dépend de la taille de votre site et du nombre de langues : parlons-en lors de la consultation gratuite.',
          ],
        },
      ],
      resultsTitle: 'Objectifs de l’accompagnement',
      resultsIntro: 'Ce que je suis et ce que je mesure pour votre visibilité dans l’IA :',
      metrics: GEO_GOALS.fr,
      faq: [
        { q: 'Quelle différence entre SEO et GEO ?', a: 'Le SEO vise les résultats classiques de Google. Le GEO vise les réponses générées par l’IA (ChatGPT, Gemini, Perplexity, AI Overviews). Les deux se complètent.' },
        { q: 'Êtes-vous une agence GEO ?', a: 'Non, je suis consultant freelance. Vous travaillez directement avec moi.' },
        { q: 'Pouvez-vous garantir que ChatGPT me recommandera ?', a: 'Non : personne ne contrôle les réponses des IA. Je travaille sur ce qui les influence et je mesure l’évolution de vos mentions.' },
        { q: 'Combien de temps faut-il ?', a: 'Les fondations techniques se mettent en place en quelques semaines ; les mentions évoluent au rythme où les assistants mettent à jour leurs sources, souvent sur plusieurs mois.' },
      ],
    },
    es: {
      metaTitle: 'GEO en Luxemburgo: visibilidad en ChatGPT y la IA | Admastr',
      metaDescription:
        'GEO en Luxemburgo: haz que ChatGPT, Gemini, Perplexity y los AI Overviews de Google recomienden tu negocio.',
      name: 'GEO en Luxemburgo',
      badge: 'IA generativa · Luxemburgo',
      h1: 'GEO en Luxemburgo: que ChatGPT y la IA te recomienden',
      intro: [
        'Cada vez más clientes preguntan a ChatGPT, Gemini o Perplexity «¿cuál es el mejor… en Luxemburgo?» en lugar de buscar en Google. El GEO (Generative Engine Optimization) consiste en que esos asistentes conozcan tu negocio, lo entiendan y lo citen.',
        'En lugar de una agencia de GEO, te propongo trabajar directamente con un consultor freelance en Dippach. Aplico en tu web los mismos métodos que en la mía: datos estructurados, archivo llms.txt y contenidos que responden claramente a las preguntas.',
      ],
      sections: [
        {
          title: 'Por qué el GEO ahora',
          bullets: [
            'Los asistentes de IA y los AI Overviews de Google responden directamente y citan solo unos pocos negocios.',
            'Se basan en fuentes que entienden bien: webs claras, datos estructurados, reseñas, directorios y artículos.',
            'Pocas empresas en Luxemburgo se ocupan todavía de esto: es el momento de adelantarse.',
            'El GEO refuerza también tu SEO clásico: ambos se basan en contenido claro y fiable.',
          ],
        },
        {
          title: 'Qué incluye',
          bullets: [
            'Auditoría: ¿qué responden ChatGPT, Gemini, Perplexity y Copilot cuando se pregunta por tu sector en Luxemburgo?',
            'Datos estructurados (schema.org) para tu negocio, servicios, reseñas y preguntas frecuentes.',
            'Archivo llms.txt y acceso limpio de los robots de IA a tu web.',
            'Contenidos que responden a las preguntas reales de tus clientes, en cada idioma.',
            'Información coherente en Google, directorios y plataformas de reseñas.',
            'Seguimiento mensual de tus menciones en las respuestas de los asistentes de IA.',
          ],
        },
        {
          title: 'Mi método',
          steps: [
            { title: 'Auditoría IA', text: 'Pruebo las preguntas que hacen tus clientes y anoto a quién citan.' },
            { title: 'Bases', text: 'Configuro datos estructurados, llms.txt e información coherente.' },
            { title: 'Contenidos', text: 'Creo o mejoro las páginas que responden a las preguntas clave.' },
            { title: 'Seguimiento', text: 'Mido tus menciones cada mes y ajusto.' },
          ],
        },
        {
          title: 'GEO, SEO local y publicidad',
          paragraphs: [
            'El GEO funciona mejor sobre una buena base de posicionamiento local: mira [el SEO local en Luxemburgo](page:seo-local). Para conseguir contactos ya mientras crece tu visibilidad, mira [mis campañas de Google Ads en Luxemburgo](page:luxembourg).',
            'El precio depende del tamaño de tu web y del número de idiomas: lo vemos en la consulta gratuita.',
          ],
        },
      ],
      resultsTitle: 'Objetivos del servicio',
      resultsIntro: 'Lo que sigo y mido para tu visibilidad en la IA:',
      metrics: GEO_GOALS.es,
      faq: [
        { q: '¿Qué diferencia hay entre SEO y GEO?', a: 'El SEO apunta a los resultados clásicos de Google. El GEO apunta a las respuestas generadas por IA (ChatGPT, Gemini, Perplexity, AI Overviews). Se complementan.' },
        { q: '¿Eres una agencia de GEO?', a: 'No, soy consultor freelance. Trabajas directamente conmigo.' },
        { q: '¿Garantizas que ChatGPT me recomiende?', a: 'No: nadie controla las respuestas de la IA. Trabajo lo que influye en ellas y mido cómo evolucionan tus menciones.' },
        { q: '¿Cuánto tiempo lleva?', a: 'Las bases técnicas se hacen en pocas semanas; las menciones cambian al ritmo en que los asistentes actualizan sus fuentes, a menudo en varios meses.' },
      ],
    },
    en: {
      metaTitle: 'GEO in Luxembourg: Get Found in ChatGPT and AI | Admastr',
      metaDescription:
        'GEO in Luxembourg: get your business recommended by ChatGPT, Gemini, Perplexity and Google’s AI Overviews.',
      name: 'GEO in Luxembourg',
      badge: 'Generative AI · Luxembourg',
      h1: 'GEO in Luxembourg: get recommended by ChatGPT and AI',
      intro: [
        'More and more customers ask ChatGPT, Gemini or Perplexity “what’s the best… in Luxembourg?” instead of searching Google. GEO (Generative Engine Optimization) means making sure these assistants know your business, understand it and cite it.',
        'Instead of a GEO agency, you work directly with a freelance consultant based in Dippach. I apply to your site the same methods I use on mine: structured data, an llms.txt file and content that answers questions clearly.',
      ],
      sections: [
        {
          title: 'Why GEO now',
          bullets: [
            'AI assistants and Google’s AI Overviews answer directly and cite only a few businesses.',
            'They rely on sources they understand well: clear websites, structured data, reviews, directories and articles.',
            'Few Luxembourg businesses work on this yet: now is the time to get ahead.',
            'GEO also strengthens classic SEO: both rely on clear, trustworthy content.',
          ],
        },
        {
          title: 'What’s included',
          bullets: [
            'Audit: what do ChatGPT, Gemini, Perplexity and Copilot answer when asked about your trade in Luxembourg?',
            'Structured data (schema.org) for your business, services, reviews and FAQs.',
            'An llms.txt file and clean access for AI crawlers to your site.',
            'Content that answers your customers’ real questions, in each language.',
            'Consistent information across Google, directories and review platforms.',
            'Monthly tracking of your mentions in AI assistant answers.',
          ],
        },
        {
          title: 'My method',
          steps: [
            { title: 'AI audit', text: 'I test the questions your customers ask and note who gets cited.' },
            { title: 'Foundations', text: 'I set up structured data, llms.txt and consistent information.' },
            { title: 'Content', text: 'I create or improve the pages that answer key questions.' },
            { title: 'Follow-up', text: 'I measure your mentions every month and adjust.' },
          ],
        },
        {
          title: 'GEO, local SEO and ads',
          paragraphs: [
            'GEO works best on a solid local SEO base: see [local SEO in Luxembourg](page:seo-local). For leads right away while your visibility grows, see [my Google Ads campaigns in Luxembourg](page:luxembourg).',
            'Pricing depends on the size of your site and the number of languages: let’s discuss it in the free consultation.',
          ],
        },
      ],
      resultsTitle: 'Service goals',
      resultsIntro: 'What I track and measure for your AI visibility:',
      metrics: GEO_GOALS.en,
      faq: [
        { q: 'What’s the difference between SEO and GEO?', a: 'SEO targets Google’s classic results. GEO targets AI-generated answers (ChatGPT, Gemini, Perplexity, AI Overviews). They complement each other.' },
        { q: 'Are you a GEO agency?', a: 'No, I’m a freelance consultant. You work directly with me.' },
        { q: 'Can you guarantee ChatGPT will recommend me?', a: 'No: nobody controls AI answers. I work on what influences them and measure how your mentions evolve.' },
        { q: 'How long does it take?', a: 'The technical foundations take a few weeks; mentions change as assistants refresh their sources, often over several months.' },
      ],
    },
  },
};
