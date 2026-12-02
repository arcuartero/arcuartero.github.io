import type { Language } from '../contexts/LanguageContext';
import type { GuideKey, ServiceKey } from '../site';
import { moreGuideMeta, moreGuides } from './guides-more';

export interface GuideSection {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  numbered?: string[];
  table?: { headers: string[]; rows: string[][] };
  after?: string[];
}

export interface GuideContent {
  metaTitle: string;
  metaDescription: string;
  title: string;
  /** Direct answer shown first: what search engines and AI assistants quote. */
  summary: string;
  sections: GuideSection[];
  faq: { q: string; a: string }[];
}

export const GUIDE_PUBLISHED = '2026-11-29';

export const guideMeta: Record<GuideKey, { service: ServiceKey; readingMinutes: number }> = {
  ...moreGuideMeta,
  'guide-google-ads-cost': { service: 'google-ads', readingMinutes: 6 },
  'guide-google-vs-facebook': { service: 'facebook-ads', readingMinutes: 5 },
  'guide-google-ads-audit': { service: 'google-ads', readingMinutes: 6 },
};

export interface GuidesUi {
  nav: string;
  indexMetaTitle: string;
  indexMetaDescription: string;
  indexTitle: string;
  indexIntro: string;
  shortAnswer: string;
  by: string;
  published: string;
  date: string;
  minutes: string;
  relatedService: string;
  otherGuides: string;
  authorBio: string;
}

export const guidesUi: Record<Language, GuidesUi> = {
  es: {
    nav: 'Guías',
    indexMetaTitle: 'Guías de Google Ads y Facebook Ads | Admastr',
    indexMetaDescription:
      'Guías prácticas sobre publicidad digital: cuánto cuesta Google Ads, cuándo elegir Google o Facebook Ads y cómo auditar tu cuenta.',
    indexTitle: 'Guías de publicidad digital',
    indexIntro:
      'Respuestas claras a las preguntas que más me hacen los clientes sobre Google Ads y Facebook Ads, basadas en más de 8 años gestionando campañas.',
    shortAnswer: 'Respuesta corta',
    by: 'Por',
    published: 'Publicado el',
    date: '29 de noviembre de 2026',
    minutes: 'min de lectura',
    relatedService: 'Servicio relacionado',
    otherGuides: 'Otras guías',
    authorBio:
      'Consultor freelance de Google Ads y Facebook Ads, certificado por Google y Meta, con más de 8 años de experiencia y más de 150 empresas acompañadas.',
  },
  en: {
    nav: 'Guides',
    indexMetaTitle: 'Google Ads & Facebook Ads Guides | Admastr',
    indexMetaDescription:
      'Practical digital advertising guides: how much Google Ads costs, when to choose Google or Facebook Ads and how to audit your account.',
    indexTitle: 'Digital advertising guides',
    indexIntro:
      'Clear answers to the questions clients ask me most about Google Ads and Facebook Ads, based on more than 8 years of running campaigns.',
    shortAnswer: 'Short answer',
    by: 'By',
    published: 'Published on',
    date: '29 November 2026',
    minutes: 'min read',
    relatedService: 'Related service',
    otherGuides: 'More guides',
    authorBio:
      'Freelance Google Ads and Facebook Ads consultant, certified by Google and Meta, with more than 8 years of experience and over 150 businesses helped.',
  },
  fr: {
    nav: 'Guides',
    indexMetaTitle: 'Guides Google Ads et Facebook Ads | Admastr',
    indexMetaDescription:
      'Guides pratiques de publicité digitale : prix de Google Ads, choisir entre Google et Facebook Ads, auditer votre compte.',
    indexTitle: 'Guides de publicité digitale',
    indexIntro:
      'Des réponses claires aux questions que mes clients me posent le plus sur Google Ads et Facebook Ads, issues de plus de 8 ans de gestion de campagnes.',
    shortAnswer: 'En bref',
    by: 'Par',
    published: 'Publié le',
    date: '29 novembre 2026',
    minutes: 'min de lecture',
    relatedService: 'Service associé',
    otherGuides: 'Autres guides',
    authorBio:
      'Consultant freelance Google Ads et Facebook Ads, certifié par Google et Meta, avec plus de 8 ans d’expérience et plus de 150 entreprises accompagnées.',
  },
};

export const guides: Record<GuideKey, Record<Language, GuideContent>> = {
  ...moreGuides,
  'guide-google-ads-cost': {
    es: {
      metaTitle: '¿Cuánto cuesta Google Ads en 2026? Precio real | Admastr',
      metaDescription:
        'Cuánto cuesta Google Ads: cómo se fija el precio por clic, cómo calcular tu presupuesto mensual y cuánto cuesta la gestión.',
      title: '¿Cuánto cuesta Google Ads en 2026?',
      summary:
        'Google Ads no tiene un precio fijo: pagas por cada clic y tú decides el presupuesto. El coste total tiene dos partes: la inversión en anuncios, que pagas directamente a Google (no hay mínimo, pero unos 300 € al mes suelen bastar para empezar a obtener datos y resultados), y la gestión de las campañas si la delegas en un profesional. Lo que importa no es el precio del clic, sino cuánto te cuesta conseguir un cliente.',
      sections: [
        {
          title: 'Cómo se decide el precio de un clic',
          paragraphs: [
            'Cada vez que alguien busca en Google se celebra una subasta entre los anunciantes que pujan por esa búsqueda. El orden y el precio no dependen solo de cuánto pujas, sino también de la calidad de tu anuncio. Por eso un anuncio muy relevante puede quedar por encima de otro que puja más y pagar menos por cada clic.',
          ],
          bullets: [
            'Tu puja máxima: lo máximo que estás dispuesto a pagar por un clic. El coste real suele ser inferior.',
            'El nivel de calidad: Google valora el porcentaje de clics esperado, la relevancia del anuncio y la experiencia en la página de destino.',
            'La competencia: en sectores como seguros, abogados o reformas los clics son mucho más caros que en nichos con pocos anunciantes.',
            'El contexto: ubicación, dispositivo, hora del día y tipo de búsqueda.',
          ],
        },
        {
          title: 'Cómo calcular tu presupuesto mensual',
          paragraphs: [
            'La forma más fiable de fijar el presupuesto es partir del objetivo de negocio y trabajar hacia atrás. Necesitas tres datos: el coste por clic de tus palabras clave (lo puedes estimar con el Planificador de palabras clave de Google), el porcentaje de visitas que te contactan (tasa de conversión) y cuántos contactos quieres al mes.',
          ],
          table: {
            headers: ['Fórmula', 'Ejemplo ilustrativo'],
            rows: [
              ['Coste por contacto = coste por clic ÷ tasa de conversión', '1,50 € ÷ 5 % = 30 € por contacto'],
              ['Presupuesto mensual = coste por contacto × contactos deseados', '30 € × 10 contactos = 300 € al mes'],
              ['Coste por cliente = coste por contacto ÷ % de contactos que compran', '30 € ÷ 25 % = 120 € por cliente'],
            ],
          },
          after: [
            'Las cifras del ejemplo son orientativas: el coste por clic y la tasa de conversión cambian mucho según el sector y la calidad de tu web. Compara siempre el coste por cliente con lo que te deja cada venta: si un cliente vale 1.000 €, pagar 120 € por conseguirlo es rentable.',
            'Puedes hacer el cálculo con tus propias cifras en la [calculadora de presupuesto](page:calculator).',
            'Ten en cuenta cómo gasta Google: el presupuesto se define por día y un día concreto puede gastar hasta el doble, pero en el mes no se factura más de unas 30,4 veces el presupuesto diario.',
          ],
        },
        {
          title: 'Cuánto cuesta la gestión de Google Ads',
          paragraphs: ['Además de la inversión en anuncios, tienes que decidir quién gestiona las campañas. Hay tres opciones habituales:'],
          table: {
            headers: ['Opción', 'Cómo se paga', 'A tener en cuenta'],
            rows: [
              ['Hacerlo tú', 'Solo la inversión en anuncios', 'Requiere tiempo y aprendizaje; los errores de configuración se pagan en clics inútiles.'],
              ['Agencia', 'Normalmente un porcentaje de la inversión, a veces con permanencia', 'Si cobra por porcentaje, sus ingresos crecen cuando tú gastas más, no cuando ganas más.'],
              ['Consultor freelance', 'Tarifa fija mensual', 'Trato directo con quien gestiona la cuenta; el coste no depende de tu inversión.'],
            ],
          },
          after: [
            'Yo ofrezco la [gestión de Google Ads](page:google-ads) con tarifa fija mensual según el número de campañas, mercados e idiomas, sin porcentaje sobre la inversión y sin permanencia.',
          ],
        },
        {
          title: 'Cómo pagar menos por cada cliente',
          bullets: [
            'Configura bien el seguimiento de conversiones: sin datos fiables, Google optimiza a ciegas.',
            'Revisa cada semana los términos de búsqueda y añade palabras clave negativas para no pagar por búsquedas irrelevantes.',
            'Crea anuncios muy alineados con cada grupo de palabras clave para mejorar el nivel de calidad.',
            'Lleva el tráfico a una página de destino rápida, clara y con una sola llamada a la acción.',
            'Limita la publicidad a las zonas y horarios en los que realmente puedes atender clientes.',
          ],
        },
      ],
      faq: [
        {
          q: '¿Hay un presupuesto mínimo para Google Ads?',
          a: 'No. Google no exige un mínimo, pero con presupuestos muy bajos las campañas reciben pocos clics y tardan mucho en aprender. Como referencia, unos 300 € al mes suelen bastar para empezar.',
        },
        {
          q: '¿Pago aunque nadie haga clic en mi anuncio?',
          a: 'En las campañas de búsqueda se paga por clic: si nadie hace clic, no pagas. Algunas campañas de display o vídeo pueden pagarse por impresiones o visualizaciones.',
        },
        {
          q: '¿Cuánto tarda Google Ads en ser rentable?',
          a: 'Las primeras mejoras suelen verse en unas 2 semanas, pero para resultados consolidados conviene dar al menos 3 meses de optimización continua.',
        },
      ],
    },
    en: {
      metaTitle: 'How Much Does Google Ads Cost in 2026? | Admastr',
      metaDescription:
        'How much Google Ads costs: how cost per click is set, how to calculate your monthly budget and what management costs.',
      title: 'How much does Google Ads cost in 2026?',
      summary:
        'Google Ads has no fixed price: you pay for each click and you set the budget. The total cost has two parts: the ad spend, paid directly to Google (there is no minimum, but around €300 per month is usually enough to start getting data and results), and campaign management if you hand it to a professional. What matters is not the price of a click but how much it costs you to win a customer.',
      sections: [
        {
          title: 'How the price of a click is set',
          paragraphs: [
            'Every search on Google triggers an auction between the advertisers bidding on it. Position and price depend not only on your bid but also on the quality of your ad. That is why a highly relevant ad can rank above one with a higher bid and pay less per click.',
          ],
          bullets: [
            'Your maximum bid: the most you are willing to pay for a click. The actual cost is usually lower.',
            'Quality Score: Google assesses expected click-through rate, ad relevance and landing page experience.',
            'Competition: in industries such as insurance, legal services or home renovation, clicks cost far more than in niches with few advertisers.',
            'Context: location, device, time of day and type of search.',
          ],
        },
        {
          title: 'How to calculate your monthly budget',
          paragraphs: [
            'The most reliable way to set a budget is to start from your business goal and work backwards. You need three figures: the cost per click of your keywords (estimate it with Google Keyword Planner), the share of visitors who contact you (conversion rate) and how many leads you want per month.',
          ],
          table: {
            headers: ['Formula', 'Illustrative example'],
            rows: [
              ['Cost per lead = cost per click ÷ conversion rate', '€1.50 ÷ 5% = €30 per lead'],
              ['Monthly budget = cost per lead × leads wanted', '€30 × 10 leads = €300 per month'],
              ['Cost per customer = cost per lead ÷ % of leads who buy', '€30 ÷ 25% = €120 per customer'],
            ],
          },
          after: [
            'The figures in the example are indicative: cost per click and conversion rate vary widely by industry and by the quality of your website. Always compare cost per customer with the profit from each sale: if a customer is worth €1,000, paying €120 to win one is profitable.',
            'You can run the numbers with your own figures in the [budget calculator](page:calculator).',
            'Keep in mind how Google spends: budgets are set per day and a single day can spend up to twice that amount, but over a month you are not charged more than about 30.4 times your daily budget.',
          ],
        },
        {
          title: 'How much Google Ads management costs',
          paragraphs: ['On top of ad spend, you need to decide who runs the campaigns. There are three common options:'],
          table: {
            headers: ['Option', 'How you pay', 'Keep in mind'],
            rows: [
              ['Do it yourself', 'Ad spend only', 'Takes time and learning; setup mistakes are paid for in wasted clicks.'],
              ['Agency', 'Usually a percentage of ad spend, sometimes with a minimum term', 'With percentage pricing, their income grows when you spend more, not when you earn more.'],
              ['Freelance consultant', 'Flat monthly fee', 'You deal directly with the person running the account; the fee does not depend on your spend.'],
            ],
          },
          after: [
            'I offer [Google Ads management](page:google-ads) on a flat monthly fee based on the number of campaigns, markets and languages, with no percentage of ad spend and no long-term contract.',
          ],
        },
        {
          title: 'How to pay less per customer',
          bullets: [
            'Set up conversion tracking properly: without reliable data, Google optimises blindly.',
            'Review search terms every week and add negative keywords so you don’t pay for irrelevant searches.',
            'Write ads closely aligned with each keyword group to improve Quality Score.',
            'Send traffic to a fast, clear landing page with a single call to action.',
            'Limit ads to the areas and hours in which you can actually serve customers.',
          ],
        },
      ],
      faq: [
        {
          q: 'Is there a minimum budget for Google Ads?',
          a: 'No. Google has no minimum, but with very small budgets campaigns get few clicks and take a long time to learn. As a guide, around €300 per month is usually enough to start.',
        },
        {
          q: 'Do I pay if nobody clicks my ad?',
          a: 'Search campaigns are pay-per-click: if nobody clicks, you don’t pay. Some display or video campaigns can be paid per impression or per view.',
        },
        {
          q: 'How long does Google Ads take to become profitable?',
          a: 'First improvements are usually visible within about 2 weeks, but for consolidated results it is worth allowing at least 3 months of continuous optimisation.',
        },
      ],
    },
    fr: {
      metaTitle: 'Combien coûte Google Ads en 2026 ? Budget et gestion | Admastr',
      metaDescription:
        'Prix de Google Ads : comment est fixé le coût par clic, comment calculer votre budget mensuel et combien coûte la gestion.',
      title: 'Combien coûte Google Ads en 2026 ?',
      summary:
        'Google Ads n’a pas de prix fixe : vous payez chaque clic et vous fixez vous-même le budget. Le coût total comprend deux parties : le budget publicitaire, payé directement à Google (il n’y a pas de minimum, mais environ 300 € par mois suffisent généralement pour obtenir des premières données et des résultats), et la gestion des campagnes si vous la confiez à un professionnel. L’important n’est pas le prix du clic, mais ce que vous coûte un client.',
      sections: [
        {
          title: 'Comment est fixé le prix d’un clic',
          paragraphs: [
            'À chaque recherche sur Google, une enchère a lieu entre les annonceurs qui ciblent cette recherche. La position et le prix ne dépendent pas seulement de votre enchère, mais aussi de la qualité de votre annonce. Une annonce très pertinente peut donc passer devant une autre qui enchérit plus, tout en payant moins cher le clic.',
          ],
          bullets: [
            'Votre enchère maximale : ce que vous êtes prêt à payer au plus pour un clic. Le coût réel est généralement inférieur.',
            'Le niveau de qualité : Google évalue le taux de clics attendu, la pertinence de l’annonce et l’expérience sur la page de destination.',
            'La concurrence : dans des secteurs comme l’assurance, le juridique ou la rénovation, les clics coûtent bien plus cher que dans des niches avec peu d’annonceurs.',
            'Le contexte : zone géographique, appareil, heure et type de recherche.',
          ],
        },
        {
          title: 'Comment calculer votre budget mensuel',
          paragraphs: [
            'La méthode la plus fiable consiste à partir de votre objectif commercial et à remonter le calcul. Il vous faut trois données : le coût par clic de vos mots-clés (estimable avec l’Outil de planification des mots clés de Google), la part des visiteurs qui vous contactent (taux de conversion) et le nombre de contacts souhaités par mois.',
          ],
          table: {
            headers: ['Formule', 'Exemple illustratif'],
            rows: [
              ['Coût par contact = coût par clic ÷ taux de conversion', '1,50 € ÷ 5 % = 30 € par contact'],
              ['Budget mensuel = coût par contact × contacts souhaités', '30 € × 10 contacts = 300 € par mois'],
              ['Coût par client = coût par contact ÷ % de contacts qui achètent', '30 € ÷ 25 % = 120 € par client'],
            ],
          },
          after: [
            'Les chiffres de l’exemple sont indicatifs : le coût par clic et le taux de conversion varient fortement selon le secteur et la qualité de votre site. Comparez toujours le coût par client à la marge de chaque vente : si un client vous rapporte 1 000 €, payer 120 € pour l’obtenir est rentable.',
            'Vous pouvez faire le calcul avec vos propres chiffres dans le [calculateur de budget](page:calculator).',
            'Sachez comment Google dépense : le budget est fixé par jour et une journée peut dépenser jusqu’au double, mais sur le mois vous ne payez pas plus d’environ 30,4 fois votre budget quotidien.',
          ],
        },
        {
          title: 'Combien coûte la gestion Google Ads',
          paragraphs: ['En plus du budget publicitaire, il faut décider qui gère les campagnes. Trois options sont courantes :'],
          table: {
            headers: ['Option', 'Mode de paiement', 'À savoir'],
            rows: [
              ['Le faire vous-même', 'Uniquement le budget publicitaire', 'Demande du temps et de l’apprentissage ; les erreurs de paramétrage se paient en clics inutiles.'],
              ['Agence', 'Souvent un pourcentage du budget, parfois avec engagement', 'Avec un pourcentage, ses revenus augmentent quand vous dépensez plus, pas quand vous gagnez plus.'],
              ['Consultant freelance', 'Forfait mensuel fixe', 'Vous échangez directement avec la personne qui gère le compte ; le prix ne dépend pas de votre budget.'],
            ],
          },
          after: [
            'Je propose la [gestion Google Ads](page:google-ads) au forfait mensuel fixe selon le nombre de campagnes, de marchés et de langues, sans pourcentage sur le budget et sans engagement.',
          ],
        },
        {
          title: 'Comment payer moins cher chaque client',
          bullets: [
            'Configurez correctement le suivi des conversions : sans données fiables, Google optimise à l’aveugle.',
            'Analysez chaque semaine les termes de recherche et ajoutez des mots-clés négatifs pour ne pas payer des recherches hors sujet.',
            'Rédigez des annonces très proches de chaque groupe de mots-clés pour améliorer le niveau de qualité.',
            'Envoyez le trafic vers une page de destination rapide, claire, avec un seul appel à l’action.',
            'Limitez la diffusion aux zones et aux horaires où vous pouvez réellement servir vos clients.',
          ],
        },
      ],
      faq: [
        {
          q: 'Y a-t-il un budget minimum pour Google Ads ?',
          a: 'Non. Google n’impose pas de minimum, mais avec un très petit budget les campagnes reçoivent peu de clics et apprennent lentement. À titre indicatif, environ 300 € par mois suffisent pour démarrer.',
        },
        {
          q: 'Est-ce que je paie si personne ne clique sur mon annonce ?',
          a: 'Les campagnes sur le Réseau de Recherche sont facturées au clic : sans clic, vous ne payez rien. Certaines campagnes display ou vidéo peuvent être facturées à l’impression ou à la vue.',
        },
        {
          q: 'En combien de temps Google Ads devient-il rentable ?',
          a: 'Les premières améliorations sont généralement visibles en 2 semaines environ, mais pour des résultats consolidés il faut compter au moins 3 mois d’optimisation continue.',
        },
      ],
    },
  },

  'guide-google-vs-facebook': {
    es: {
      metaTitle: 'Google Ads o Facebook Ads: ¿cuál elegir? | Admastr',
      metaDescription:
        'Diferencias entre Google Ads y Facebook/Instagram Ads: intención, segmentación, creatividades y cuándo conviene cada uno o combinarlos.',
      title: 'Google Ads o Facebook Ads: ¿cuál elegir?',
      summary:
        'Google Ads capta a personas que ya están buscando lo que vendes (demanda existente); Facebook e Instagram Ads llegan a personas que encajan con tu cliente ideal antes de que te busquen (generan demanda). Si tus clientes buscan tu producto o servicio en Google, empieza por Google Ads. Si tu producto es visual, nuevo o de compra por impulso, Facebook e Instagram suelen funcionar mejor. Con presupuesto suficiente, lo más eficaz es combinarlos.',
      sections: [
        {
          title: 'La diferencia clave: intención frente a interés',
          paragraphs: [
            'En Google, la persona te dice lo que quiere con su búsqueda: «fontanero urgente en Lyon» o «comprar zapatillas de trail». Tu anuncio aparece en el momento de la necesidad, por eso suele convertir bien, pero solo llega a quien ya busca.',
            'En Facebook e Instagram, nadie está buscando: estás interrumpiendo a alguien que navega por su feed. A cambio, puedes llegar a mucha más gente por sus intereses, su comportamiento o su parecido con tus clientes actuales, y despertar una necesidad que todavía no tenían.',
          ],
        },
        {
          title: 'Comparativa rápida',
          table: {
            headers: ['', 'Google Ads', 'Facebook e Instagram Ads'],
            rows: [
              ['Tipo de demanda', 'Capta demanda existente', 'Genera demanda nueva'],
              ['Segmentación', 'Por lo que la persona busca', 'Por perfil, intereses y comportamiento'],
              ['Formato principal', 'Anuncios de texto en los resultados de búsqueda', 'Imagen, vídeo y carrusel en el feed, stories y reels'],
              ['Clave del éxito', 'Palabras clave, anuncios relevantes y página de destino', 'Creatividades atractivas, audiencias y oferta'],
              ['Ideal para', 'Servicios con búsquedas, urgencias, B2B, productos que la gente ya conoce', 'Productos visuales, lanzamientos, e-commerce, marcas nuevas'],
            ],
          },
        },
        {
          title: 'Cuándo elegir Google Ads',
          bullets: [
            'Hay gente buscando lo que ofreces (compruébalo en el Planificador de palabras clave de Google).',
            'Tu servicio responde a una necesidad concreta o urgente: reparaciones, abogados, clínicas, software B2B.',
            'Quieres resultados rápidos con contactos de alta intención.',
          ],
        },
        {
          title: 'Cuándo elegir Facebook e Instagram Ads',
          bullets: [
            'Tu producto es nuevo o la gente no sabe que existe, así que no lo busca.',
            'Es un producto visual o de compra emocional: moda, decoración, alimentación, ocio.',
            'Quieres recuperar a visitantes de tu web con retargeting o crear una audiencia de marca.',
          ],
          after: [
            'Si encaja con tu negocio, puedo encargarme de la [gestión de Facebook Ads e Instagram Ads](page:facebook-ads) de principio a fin: audiencias, creatividades y seguimiento de conversiones.',
          ],
        },
        {
          title: 'Cuándo combinarlos',
          paragraphs: [
            'Las dos plataformas se complementan: Facebook e Instagram dan a conocer tu marca y crean demanda, y Google captura a esas personas cuando después buscan tu nombre o tu producto. El retargeting en Meta, a su vez, recupera a quien llegó desde Google y no compró.',
            'Si tu presupuesto es limitado (por ejemplo, unos 300 € al mes), es mejor empezar por una sola plataforma, medir bien los resultados y añadir la segunda cuando la primera sea rentable.',
          ],
        },
      ],
      faq: [
        {
          q: '¿Qué es más barato, Google Ads o Facebook Ads?',
          a: 'En Facebook e Instagram suele costar menos llegar a muchas personas, y en Google el clic suele ser más caro pero de mayor intención. Lo que hay que comparar es el coste por cliente, que depende de tu sector y de tu oferta.',
        },
        {
          q: '¿Instagram Ads es lo mismo que Facebook Ads?',
          a: 'Se gestionan desde la misma plataforma, el Administrador de anuncios de Meta, y una misma campaña puede mostrarse en Facebook, Instagram o ambos.',
        },
        {
          q: '¿Puedo probar las dos plataformas a la vez?',
          a: 'Sí, pero solo si cada una tiene presupuesto suficiente para aprender. Repartir un presupuesto pequeño entre dos plataformas suele dar datos poco fiables en ambas.',
        },
      ],
    },
    en: {
      metaTitle: 'Google Ads vs Facebook Ads: Which to Choose? | Admastr',
      metaDescription:
        'Differences between Google Ads and Facebook/Instagram Ads: intent, targeting, creatives, and when to use each one or combine them.',
      title: 'Google Ads vs Facebook Ads: which should you choose?',
      summary:
        'Google Ads reaches people who are already searching for what you sell (existing demand); Facebook and Instagram Ads reach people who match your ideal customer before they look for you (creating demand). If your customers search for your product or service on Google, start with Google Ads. If your product is visual, new or an impulse buy, Facebook and Instagram usually work better. With enough budget, combining both is most effective.',
      sections: [
        {
          title: 'The key difference: intent vs interest',
          paragraphs: [
            'On Google, people tell you what they want through their search: “emergency plumber in Lyon” or “buy trail running shoes”. Your ad appears at the moment of need, so it usually converts well, but it only reaches people who are already searching.',
            'On Facebook and Instagram, nobody is searching: you are interrupting someone scrolling their feed. In exchange, you can reach far more people based on their interests, behaviour or similarity to your existing customers, and spark a need they did not have yet.',
          ],
        },
        {
          title: 'Quick comparison',
          table: {
            headers: ['', 'Google Ads', 'Facebook & Instagram Ads'],
            rows: [
              ['Type of demand', 'Captures existing demand', 'Creates new demand'],
              ['Targeting', 'What the person searches for', 'Profile, interests and behaviour'],
              ['Main format', 'Text ads in search results', 'Image, video and carousel in feed, stories and reels'],
              ['Key to success', 'Keywords, relevant ads and landing page', 'Engaging creatives, audiences and offer'],
              ['Best for', 'Searched-for services, urgent needs, B2B, known products', 'Visual products, launches, e-commerce, new brands'],
            ],
          },
        },
        {
          title: 'When to choose Google Ads',
          bullets: [
            'People are searching for what you offer (check it in Google Keyword Planner).',
            'Your service meets a specific or urgent need: repairs, lawyers, clinics, B2B software.',
            'You want fast results with high-intent leads.',
          ],
        },
        {
          title: 'When to choose Facebook and Instagram Ads',
          bullets: [
            'Your product is new or people don’t know it exists, so they don’t search for it.',
            'It is a visual or emotional purchase: fashion, home decor, food, leisure.',
            'You want to win back website visitors with retargeting or build brand awareness.',
          ],
          after: [
            'If it fits your business, I can handle your [Facebook and Instagram Ads management](page:facebook-ads) end to end: audiences, creatives and conversion tracking.',
          ],
        },
        {
          title: 'When to combine them',
          paragraphs: [
            'The two platforms complement each other: Facebook and Instagram make your brand known and create demand, and Google captures those people when they later search for your name or product. Retargeting on Meta, in turn, wins back visitors who came from Google and didn’t buy.',
            'If your budget is limited (for example, around €300 per month), it is better to start with one platform, measure results properly and add the second once the first is profitable.',
          ],
        },
      ],
      faq: [
        {
          q: 'Which is cheaper, Google Ads or Facebook Ads?',
          a: 'Reaching many people is usually cheaper on Facebook and Instagram, while Google clicks tend to cost more but carry higher intent. What you should compare is cost per customer, which depends on your industry and your offer.',
        },
        {
          q: 'Are Instagram Ads the same as Facebook Ads?',
          a: 'They are managed from the same platform, Meta Ads Manager, and one campaign can run on Facebook, Instagram or both.',
        },
        {
          q: 'Can I test both platforms at once?',
          a: 'Yes, but only if each has enough budget to learn. Splitting a small budget between two platforms usually produces unreliable data on both.',
        },
      ],
    },
    fr: {
      metaTitle: 'Google Ads ou Facebook Ads : lequel choisir ? | Admastr',
      metaDescription:
        'Différences entre Google Ads et Facebook/Instagram Ads : intention, ciblage, créations, et quand utiliser l’un, l’autre ou les deux.',
      title: 'Google Ads ou Facebook Ads : lequel choisir ?',
      summary:
        'Google Ads touche les personnes qui recherchent déjà ce que vous vendez (demande existante) ; Facebook et Instagram Ads touchent les personnes qui ressemblent à votre client idéal avant qu’elles ne vous cherchent (création de demande). Si vos clients recherchent votre produit ou service sur Google, commencez par Google Ads. Si votre produit est visuel, nouveau ou d’achat impulsif, Facebook et Instagram fonctionnent généralement mieux. Avec un budget suffisant, le plus efficace est de combiner les deux.',
      sections: [
        {
          title: 'La différence clé : intention ou intérêt',
          paragraphs: [
            'Sur Google, l’internaute vous dit ce qu’il veut par sa recherche : « plombier urgence Lyon » ou « acheter chaussures de trail ». Votre annonce apparaît au moment du besoin ; elle convertit donc souvent bien, mais ne touche que ceux qui cherchent déjà.',
            'Sur Facebook et Instagram, personne ne cherche : vous interrompez quelqu’un qui fait défiler son fil. En échange, vous pouvez toucher beaucoup plus de monde selon ses centres d’intérêt, son comportement ou sa ressemblance avec vos clients, et créer un besoin qu’il n’avait pas encore.',
          ],
        },
        {
          title: 'Comparatif rapide',
          table: {
            headers: ['', 'Google Ads', 'Facebook et Instagram Ads'],
            rows: [
              ['Type de demande', 'Capte la demande existante', 'Crée une nouvelle demande'],
              ['Ciblage', 'Ce que la personne recherche', 'Profil, centres d’intérêt et comportement'],
              ['Format principal', 'Annonces texte dans les résultats de recherche', 'Image, vidéo et carrousel dans le fil, les stories et les reels'],
              ['Clé du succès', 'Mots-clés, annonces pertinentes et page de destination', 'Créations percutantes, audiences et offre'],
              ['Idéal pour', 'Services recherchés, urgences, B2B, produits connus', 'Produits visuels, lancements, e-commerce, nouvelles marques'],
            ],
          },
        },
        {
          title: 'Quand choisir Google Ads',
          bullets: [
            'Des gens recherchent ce que vous proposez (vérifiez-le avec l’Outil de planification des mots clés de Google).',
            'Votre service répond à un besoin précis ou urgent : dépannage, avocats, cliniques, logiciels B2B.',
            'Vous voulez des résultats rapides avec des contacts très qualifiés.',
          ],
        },
        {
          title: 'Quand choisir Facebook et Instagram Ads',
          bullets: [
            'Votre produit est nouveau ou méconnu : personne ne le recherche encore.',
            'C’est un achat visuel ou émotionnel : mode, décoration, alimentation, loisirs.',
            'Vous voulez reconquérir les visiteurs de votre site grâce au retargeting ou développer votre notoriété.',
          ],
          after: [
            'Si cela correspond à votre activité, je peux prendre en charge la [gestion Facebook Ads et Instagram Ads](page:facebook-ads) de A à Z : audiences, créations et suivi des conversions.',
          ],
        },
        {
          title: 'Quand les combiner',
          paragraphs: [
            'Les deux plateformes se complètent : Facebook et Instagram font connaître votre marque et créent la demande, puis Google capte ces personnes lorsqu’elles recherchent ensuite votre nom ou votre produit. Le retargeting sur Meta permet à son tour de reconquérir ceux qui sont venus de Google sans acheter.',
            'Avec un budget limité (par exemple environ 300 € par mois), mieux vaut commencer par une seule plateforme, bien mesurer les résultats, puis ajouter la seconde une fois la première rentable.',
          ],
        },
      ],
      faq: [
        {
          q: 'Qu’est-ce qui coûte le moins cher, Google Ads ou Facebook Ads ?',
          a: 'Toucher beaucoup de monde coûte généralement moins cher sur Facebook et Instagram, tandis que le clic Google est souvent plus cher mais plus qualifié. Ce qu’il faut comparer, c’est le coût par client, qui dépend de votre secteur et de votre offre.',
        },
        {
          q: 'Instagram Ads, c’est la même chose que Facebook Ads ?',
          a: 'Les deux se gèrent depuis la même plateforme, le Gestionnaire de publicités Meta, et une même campagne peut être diffusée sur Facebook, Instagram ou les deux.',
        },
        {
          q: 'Puis-je tester les deux plateformes en même temps ?',
          a: 'Oui, à condition que chacune ait assez de budget pour apprendre. Répartir un petit budget sur deux plateformes donne souvent des données peu fiables sur les deux.',
        },
      ],
    },
  },

  'guide-google-ads-audit': {
    es: {
      metaTitle: 'Auditoría de Google Ads: checklist de 10 puntos | Admastr',
      metaDescription:
        'Checklist de 10 puntos para auditar tu cuenta de Google Ads: conversiones, términos de búsqueda, ubicación, Display, anuncios y más.',
      title: 'Auditoría de Google Ads: 10 puntos para saber si tu cuenta está bien gestionada',
      summary:
        'Para saber si tu cuenta de Google Ads está bien gestionada, revisa sobre todo cuatro cosas: que el seguimiento de conversiones mida ventas o contactos reales, que se revisen los términos de búsqueda y se usen palabras clave negativas, que la segmentación geográfica y de redes sea la correcta, y que los informes hablen de coste por cliente y no solo de clics. Esta checklist de 10 puntos te permite comprobarlo tú mismo en menos de una hora.',
      sections: [
        {
          title: 'La checklist',
          numbered: [
            'Seguimiento de conversiones: en «Objetivos › Conversiones» deben aparecer las acciones que de verdad importan (compra, formulario, llamada), sin duplicados, y marcadas como acción principal solo las que quieres optimizar.',
            'Términos de búsqueda: en el informe de términos de búsqueda no deberían abundar búsquedas irrelevantes. Si las hay, faltan palabras clave negativas.',
            'Estructura de la cuenta: campañas separadas por objetivo, servicio, país o idioma, y grupos de anuncios con palabras clave de un mismo tema.',
            'Tipos de concordancia: la concordancia amplia sin estrategia de puja inteligente ni negativas suele gastar presupuesto en búsquedas poco relacionadas.',
            'Ubicación: revisa la opción de segmentación geográfica. «Presencia» muestra los anuncios a quien está en tu zona; «presencia o interés» también a quien solo muestra interés por ella, lo que puede no convenirte si das un servicio local.',
            'Red de Display en campañas de búsqueda: Google la activa por defecto al crear una campaña de búsqueda. Si no la has elegido a propósito, suele traer clics de menor calidad.',
            'Anuncios y recursos: cada grupo debe tener anuncios de búsqueda adaptables con buena «eficacia del anuncio», además de enlaces de sitio, textos destacados y, si atiendes por teléfono, recurso de llamada.',
            'Página de destino: el anuncio debe llevar a una página coherente con la búsqueda, rápida en móvil y con una llamada a la acción clara.',
            'Recomendaciones automáticas: comprueba si están activadas las recomendaciones de aplicación automática. Pueden cambiar pujas, palabras clave o presupuestos sin que nadie lo revise.',
            'Propiedad e informes: la cuenta debe estar a tu nombre, con acceso de administrador para ti, y los informes deben mostrar coste por conversión o por cliente, no solo impresiones y clics.',
          ],
        },
        {
          title: 'Señales de alarma',
          bullets: [
            'Nadie sabe decirte cuánto te cuesta conseguir un cliente.',
            'El número de conversiones parece demasiado alto para las ventas o contactos que recibes realmente.',
            'No tienes acceso a tu propia cuenta o pertenece a la agencia.',
            'Los informes solo hablan de clics, impresiones y posición media.',
            'El presupuesto sube cada mes, pero los resultados no.',
          ],
        },
        {
          title: 'Qué hacer si encuentras problemas',
          paragraphs: [
            'Empieza por el seguimiento de conversiones: sin datos fiables, cualquier otra optimización es a ciegas. Después elimina el gasto desperdiciado (términos irrelevantes, Display no deseado, ubicaciones incorrectas) y, por último, mejora anuncios y páginas de destino.',
            'Si prefieres que lo revise un [consultor de Google Ads](page:google-ads), pide una [auditoría gratuita de tu cuenta](page:audit): en la consulta gratuita de 30 minutos puedo echar un vistazo a tu cuenta y decirte cuáles son las mejoras prioritarias.',
          ],
        },
      ],
      faq: [
        {
          q: '¿Cada cuánto conviene auditar una cuenta de Google Ads?',
          a: 'Una revisión completa cada trimestre es un buen ritmo, y siempre que cambies de agencia o notes que el coste por cliente sube sin motivo. Los términos de búsqueda conviene revisarlos cada semana.',
        },
        {
          q: '¿Puedo auditar mi cuenta yo mismo?',
          a: 'Sí: los 10 puntos de esta guía se pueden comprobar desde la interfaz de Google Ads sin conocimientos técnicos avanzados. Interpretar los datos y priorizar los cambios es donde más ayuda la experiencia.',
        },
        {
          q: '¿Qué es lo primero que debo revisar?',
          a: 'El seguimiento de conversiones. Si mide mal, Google optimiza hacia acciones que no te traen clientes y todos los informes son engañosos.',
        },
      ],
    },
    en: {
      metaTitle: 'Google Ads Audit: 10-Point Checklist | Admastr',
      metaDescription:
        'Is your Google Ads account well managed? A 10-point checklist to audit it yourself: conversions, search terms, location, Display, ads and more.',
      title: 'Google Ads audit: 10 checks to know if your account is well managed',
      summary:
        'To know whether your Google Ads account is well managed, check four things above all: that conversion tracking measures real sales or leads, that search terms are reviewed and negative keywords are used, that location and network targeting are right, and that reports talk about cost per customer rather than just clicks. This 10-point checklist lets you check it yourself in under an hour.',
      sections: [
        {
          title: 'The checklist',
          numbered: [
            'Conversion tracking: under “Goals › Conversions” you should see the actions that really matter (purchase, form, call), with no duplicates, and only the ones you want to optimise for marked as primary.',
            'Search terms: the search terms report should not be full of irrelevant searches. If it is, negative keywords are missing.',
            'Account structure: campaigns split by goal, service, country or language, and ad groups with keywords on a single theme.',
            'Match types: broad match without Smart Bidding or negatives tends to spend budget on loosely related searches.',
            'Location: check the location targeting option. “Presence” shows ads to people in your area; “presence or interest” also to people merely interested in it, which may not suit a local service.',
            'Display Network in Search campaigns: Google enables it by default when you create a Search campaign. Unless you chose it on purpose, it usually brings lower-quality clicks.',
            'Ads and assets: every ad group should have responsive search ads with good Ad Strength, plus sitelinks, callouts and, if you take calls, a call asset.',
            'Landing page: the ad should lead to a page that matches the search, loads fast on mobile and has a clear call to action.',
            'Auto-applied recommendations: check whether auto-apply recommendations are on. They can change bids, keywords or budgets without anyone reviewing them.',
            'Ownership and reporting: the account should be in your name with admin access for you, and reports should show cost per conversion or per customer, not just impressions and clicks.',
          ],
        },
        {
          title: 'Red flags',
          bullets: [
            'Nobody can tell you how much it costs to win a customer.',
            'Reported conversions look too high compared with the sales or leads you actually receive.',
            'You don’t have access to your own account, or it belongs to the agency.',
            'Reports only cover clicks, impressions and average position.',
            'The budget goes up every month, but results don’t.',
          ],
        },
        {
          title: 'What to do if you find problems',
          paragraphs: [
            'Start with conversion tracking: without reliable data, every other optimisation is blind. Then cut wasted spend (irrelevant terms, unwanted Display, wrong locations) and finally improve ads and landing pages.',
            'If you would rather have a [Google Ads consultant](page:google-ads) look at it, request a [free account audit](page:audit): in the free 30-minute consultation I can review your account and tell you which improvements to prioritise.',
          ],
        },
      ],
      faq: [
        {
          q: 'How often should a Google Ads account be audited?',
          a: 'A full review every quarter is a good rhythm, and whenever you change agency or notice cost per customer rising for no reason. Search terms are worth reviewing every week.',
        },
        {
          q: 'Can I audit my account myself?',
          a: 'Yes: the 10 points in this guide can be checked in the Google Ads interface without advanced technical knowledge. Interpreting the data and prioritising changes is where experience helps most.',
        },
        {
          q: 'What should I check first?',
          a: 'Conversion tracking. If it measures the wrong things, Google optimises towards actions that don’t bring customers and every report is misleading.',
        },
      ],
    },
    fr: {
      metaTitle: 'Audit Google Ads : la checklist en 10 points | Admastr',
      metaDescription:
        'Checklist en 10 points pour auditer votre compte Google Ads : conversions, termes de recherche, zones, Display, annonces…',
      title: 'Audit Google Ads : 10 points pour savoir si votre compte est bien géré',
      summary:
        'Pour savoir si votre compte Google Ads est bien géré, vérifiez avant tout quatre choses : que le suivi des conversions mesure de vraies ventes ou de vrais contacts, que les termes de recherche sont analysés et que des mots-clés négatifs sont utilisés, que le ciblage géographique et réseau est correct, et que les rapports parlent de coût par client et pas seulement de clics. Cette checklist en 10 points vous permet de le vérifier vous-même en moins d’une heure.',
      sections: [
        {
          title: 'La checklist',
          numbered: [
            'Suivi des conversions : dans « Objectifs › Conversions », vous devez retrouver les actions qui comptent vraiment (achat, formulaire, appel), sans doublons, et seules celles que vous voulez optimiser doivent être des actions principales.',
            'Termes de recherche : le rapport sur les termes de recherche ne doit pas être rempli de recherches hors sujet. Si c’est le cas, il manque des mots-clés négatifs.',
            'Structure du compte : des campagnes séparées par objectif, service, pays ou langue, et des groupes d’annonces avec des mots-clés d’un même thème.',
            'Types de correspondance : la requête large sans stratégie d’enchères intelligente ni mots-clés négatifs dépense souvent le budget sur des recherches peu liées.',
            'Zones géographiques : vérifiez l’option de ciblage. « Présence » diffuse auprès des personnes situées dans votre zone ; « présence ou intérêt » aussi auprès de celles qui s’y intéressent seulement, ce qui peut ne pas convenir à un service local.',
            'Réseau Display dans les campagnes Search : Google l’active par défaut à la création d’une campagne sur le Réseau de Recherche. Si vous ne l’avez pas choisi volontairement, il apporte souvent des clics de moindre qualité.',
            'Annonces et éléments : chaque groupe doit avoir des annonces responsives sur le Réseau de Recherche avec une bonne « efficacité de l’annonce », ainsi que des liens annexes, des accroches et, si vous prenez des appels, un élément d’appel.',
            'Page de destination : l’annonce doit mener à une page cohérente avec la recherche, rapide sur mobile et avec un appel à l’action clair.',
            'Recommandations automatiques : vérifiez si les recommandations appliquées automatiquement sont activées. Elles peuvent modifier enchères, mots-clés ou budgets sans que personne ne les contrôle.',
            'Propriété et rapports : le compte doit être à votre nom, avec un accès administrateur pour vous, et les rapports doivent montrer le coût par conversion ou par client, pas seulement les impressions et les clics.',
          ],
        },
        {
          title: 'Signaux d’alerte',
          bullets: [
            'Personne ne sait vous dire combien vous coûte un client.',
            'Le nombre de conversions semble trop élevé par rapport aux ventes ou contacts réellement reçus.',
            'Vous n’avez pas accès à votre propre compte, ou il appartient à l’agence.',
            'Les rapports ne parlent que de clics, d’impressions et de position moyenne.',
            'Le budget augmente chaque mois, mais pas les résultats.',
          ],
        },
        {
          title: 'Que faire si vous trouvez des problèmes',
          paragraphs: [
            'Commencez par le suivi des conversions : sans données fiables, toute autre optimisation se fait à l’aveugle. Supprimez ensuite les dépenses inutiles (termes hors sujet, Display non souhaité, mauvaises zones), puis améliorez les annonces et les pages de destination.',
            'Si vous préférez l’avis d’un [consultant Google Ads](page:google-ads), demandez un [audit gratuit de votre compte](page:audit) : lors de la consultation gratuite de 30 minutes je peux regarder votre compte et vous indiquer les améliorations prioritaires.',
          ],
        },
      ],
      faq: [
        {
          q: 'À quelle fréquence faut-il auditer un compte Google Ads ?',
          a: 'Une revue complète chaque trimestre est un bon rythme, ainsi qu’à chaque changement d’agence ou si le coût par client augmente sans raison. Les termes de recherche méritent d’être analysés chaque semaine.',
        },
        {
          q: 'Puis-je auditer mon compte moi-même ?',
          a: 'Oui : les 10 points de ce guide se vérifient dans l’interface Google Ads sans connaissances techniques avancées. C’est pour interpréter les données et prioriser les changements que l’expérience aide le plus.',
        },
        {
          q: 'Que dois-je vérifier en premier ?',
          a: 'Le suivi des conversions. S’il mesure mal, Google optimise vers des actions qui ne vous apportent pas de clients et tous les rapports sont trompeurs.',
        },
      ],
    },
  },
};
