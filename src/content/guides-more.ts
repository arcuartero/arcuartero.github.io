import type { Language } from '../contexts/LanguageContext';
import type { ServiceKey } from '../site';
import type { GuideContent } from './guides';

// Second batch of guides. Internal links use [anchor](page:page-key); never reuse an anchor for a different page.
export type MoreGuideKey =
  | 'guide-agency-vs-freelance'
  | 'guide-conversion-tracking'
  | 'guide-ads-not-converting'
  | 'guide-facebook-ads-budget'
  | 'guide-performance-max'
  | 'guide-google-ads-luxembourg'
  | 'guide-meta-agency-vs-freelance';

export const moreGuideMeta: Record<MoreGuideKey, { service: ServiceKey; readingMinutes: number }> = {
  'guide-agency-vs-freelance': { service: 'google-ads', readingMinutes: 11 },
  'guide-conversion-tracking': { service: 'google-ads', readingMinutes: 7 },
  'guide-ads-not-converting': { service: 'google-ads', readingMinutes: 6 },
  'guide-facebook-ads-budget': { service: 'facebook-ads', readingMinutes: 5 },
  'guide-performance-max': { service: 'google-ads', readingMinutes: 6 },
  'guide-google-ads-luxembourg': { service: 'google-ads', readingMinutes: 6 },
  'guide-meta-agency-vs-freelance': { service: 'facebook-ads', readingMinutes: 10 },
};

export const moreGuides: Record<MoreGuideKey, Record<Language, GuideContent>> = {
  'guide-agency-vs-freelance': {
    en: {
      metaTitle: 'Google Ads Agency vs Freelancer: How to Choose | Admastr',
      metaDescription:
        'Google Ads agency vs freelancer: pricing models, pros and cons, real scenarios, a decision scorecard and the contract terms to check before hiring.',
      title: 'Google Ads agency vs freelancer: which one should you hire?',
      summary:
        'A freelance Google Ads consultant is usually the better choice for small and mid-sized businesses with one or a few accounts: you talk directly to the person running your campaigns, the fee is lower and decisions are fast. An agency is the better choice when you need several skills at once (design, video, SEO, development), cover for absences, or very large budgets across many markets. In both cases, what decides results is who actually manages the account day to day, how they are paid, and whether the account and its data stay yours.',
      sections: [
        {
          title: 'The short version',
          table: {
            headers: ['', 'Freelance consultant', 'Agency'],
            rows: [
              ['Who manages your account', 'The specialist you talk to', 'Often a junior manager supervised by an account lead'],
              ['Typical pricing', 'Flat monthly fee', 'Flat fee, percentage of ad spend, or both'],
              ['Communication', 'Direct, no middlemen', 'Through an account manager'],
              ['Scope', 'Focused: Google Ads and often Meta Ads', 'Broad: ads, design, SEO, web, video under one contract'],
              ['Continuity', 'Depends on one person', 'Team covers holidays and illness, but staff may rotate'],
              ['Best for', 'Small and mid-sized businesses, local services, one to a few accounts', 'Large budgets, many markets, many channels at once'],
            ],
          },
        },
        {
          title: 'How each one charges',
          paragraphs: [
            'Pricing model matters as much as price, because it shapes incentives. These are the four models you will find most often:',
          ],
          table: {
            headers: ['Model', 'How it works', 'What to watch'],
            rows: [
              ['Flat monthly fee', 'A fixed amount per month, set by scope (campaigns, markets, languages)', 'Clear and predictable; check what is included and how scope changes are priced'],
              ['Percentage of ad spend', 'A share of what you spend on Google', 'Income grows when you spend more, not when you earn more; ask for a cap or a minimum'],
              ['Hybrid', 'A base fee plus a percentage above a spend threshold', 'Common in agencies; make sure the thresholds are written down'],
              ['Performance-based', 'Paid per lead or sale, sometimes with a base fee', 'Rare and hard to measure fairly; agree upfront on what counts as a lead'],
            ],
          },
          after: [
            'Setup fees for the first month (audit, tracking, campaign build) are common with both freelancers and agencies. They are reasonable as long as you know exactly what you get for them. Whatever the model, the ad budget itself should always be paid by you directly to Google, from your own account.',
          ],
        },
        {
          title: 'Advantages of a freelance Google Ads consultant',
          bullets: [
            'You talk directly to the person who touches your campaigns: no information lost between sales, account manager and specialist.',
            'Lower overhead usually means a lower fee for the same hands-on work.',
            'Fast decisions: a change agreed in the morning can be live the same day.',
            'Real specialisation: most freelancers focus on a few platforms they know deeply.',
            'Flexibility: shorter commitments and easier adjustments of scope.',
          ],
        },
        {
          title: 'Disadvantages of a freelancer',
          bullets: [
            'Limited capacity: a good freelancer cannot take on unlimited clients, so availability may be tight.',
            'Continuity risk during holidays or illness, unless there is a clear back-up plan.',
            'Narrower skill set: design, video, SEO or web development may need other providers.',
            'Quality varies a lot: without an agency brand behind them, you need to check references carefully.',
          ],
        },
        {
          title: 'Advantages of a Google Ads agency',
          bullets: [
            'A team with several profiles: strategists, designers, analysts, developers.',
            'Cover for absences and processes that do not depend on one person.',
            'One supplier for several channels, which simplifies purchasing for larger companies.',
            'Often access to partner programmes, beta features and internal tools.',
          ],
        },
        {
          title: 'Disadvantages of an agency',
          bullets: [
            'The senior person who sells you the service is often not the one who manages your account.',
            'Account managers may change, and each change means re-explaining your business.',
            'Higher fees to cover structure, sales and management layers.',
            'Percentage-of-spend pricing can push budget up rather than profitability.',
            'Small accounts can get less attention than the agency’s biggest clients.',
          ],
        },
        {
          title: 'The middle ground: a freelancer with a network',
          paragraphs: [
            'Many experienced freelancers work with trusted partners for design, video or web development. You keep a single specialist in charge of your campaigns and strategy, and bring in other skills only when you need them. For many small businesses, this combines the best of both options.',
          ],
        },
        {
          title: 'Three typical scenarios',
          table: {
            headers: ['Situation', 'Usually the better fit', 'Why'],
            rows: [
              ['Local service business (plumber, removals, clinic) with one market and a modest budget', 'Freelancer', 'Needs close attention to search terms, calls and local targeting more than a large team'],
              ['Online shop with several product categories and a growing budget', 'Freelancer or small agency', 'Shopping and Performance Max need solid tracking and creative assets; check feed and e-commerce experience'],
              ['Company advertising in many countries, on many channels, with a large budget', 'Agency', 'Needs several people in parallel, formal reporting and cover at all times'],
            ],
          },
        },
        {
          title: 'Decision scorecard',
          paragraphs: ['Answer each question. The more answers fall in one column, the clearer your choice.'],
          table: {
            headers: ['Question', 'Points to a freelancer', 'Points to an agency'],
            rows: [
              ['How many ad accounts and markets?', 'One to a few', 'Many'],
              ['Do you need design, video or web work every month?', 'Occasionally', 'Constantly'],
              ['How important is talking to the person doing the work?', 'Very important', 'Less important'],
              ['How sensitive are you to fees?', 'Very', 'Less'],
              ['Do you need cover every day of the year?', 'No', 'Yes'],
              ['Do you require formal procurement and several contacts?', 'No', 'Yes'],
            ],
          },
        },
        {
          title: 'Questions to ask before hiring',
          numbered: [
            'Who will manage my account day to day, and what experience do they have in my industry?',
            'Will the Google Ads account be in my name, with admin access for me?',
            'How do you charge, what is included, and is there a minimum term or notice period?',
            'How will conversion tracking be set up and verified?',
            'Which metrics will the reports include, and how often will I get them?',
            'What happens to the campaigns if you are unavailable?',
            'Can you show me cases or references from businesses like mine?',
          ],
          after: [
            'Vague answers, especially about account ownership and conversions, are a red flag. To review whoever already manages your account, use the [Google Ads audit in 10 points](page:guide-google-ads-audit).',
          ],
        },
        {
          title: 'What the contract should say',
          bullets: [
            'The Google Ads account, its data and the conversion tracking belong to you.',
            'Fees, what they include and how changes of scope are priced.',
            'Minimum term (if any), notice period and what happens on exit.',
            'Report frequency and the metrics covered.',
            'Who owns the ads, images and texts created for you once they are paid for.',
          ],
        },
        {
          title: 'How to switch provider without losing data',
          numbered: [
            'Make sure you have admin access to the Google Ads account (and to Google Analytics and Tag Manager).',
            'If the account belongs to your current provider, ask them to transfer it or link it to your own manager account before giving notice.',
            'Give the new freelancer or agency access, and only then remove the previous one.',
            'Ask for a quick handover: what was tested, what works, and any pending changes.',
            'Let the new manager audit the account before making big changes, so history and learning are not thrown away.',
          ],
        },
        {
          title: 'How I work',
          paragraphs: [
            'I work as a freelance consultant: I personally manage every account, on a flat monthly fee, with no percentage of ad spend and no long-term contract, and the account is always yours. If you are looking for a [freelance Google Ads specialist](page:google-ads), the first consultation is free, and you can start with a [free Google Ads audit](page:audit). Hiring for Meta instead? Read [Facebook Ads agency vs freelancer](page:guide-meta-agency-vs-freelance).',
          ],
        },
      ],
      faq: [
        {
          q: 'Is a freelancer cheaper than an agency?',
          a: 'Usually, because there is no overhead or intermediary margin, but it depends on scope. Compare the total price and, above all, who will actually do the work.',
        },
        {
          q: 'Is a freelancer riskier than an agency?',
          a: 'The main risk is continuity. It is reduced if the account is in your name, tracking is documented and the freelancer has a back-up plan for absences.',
        },
        {
          q: 'Can I change agency without losing my account history?',
          a: 'Yes, if the Google Ads account is in your name: just give the new manager access and remove the previous one. If the agency owns the account, ask them to transfer it before you switch.',
        },
        {
          q: 'Should I manage Google Ads myself instead?',
          a: 'It is possible with a small budget and time to learn, but setup mistakes are paid for in wasted clicks. Many businesses start with a professional setup and then decide whether to continue alone.',
        },
        {
          q: 'How long should I give a new provider before judging results?',
          a: 'Usually around three months: the first weeks are spent on tracking, structure and learning. Improvements in the cost per lead should be visible by then.',
        },
      ],
    },
    fr: {
      metaTitle: 'Agence ou freelance Google Ads ? Comment choisir | Admastr',
      metaDescription:
        'Agence ou freelance Google Ads : modèles de prix, avantages et inconvénients, cas types, grille de décision et clauses de contrat à vérifier.',
      title: 'Agence ou freelance Google Ads : qui choisir ?',
      summary:
        'Un consultant Google Ads freelance est généralement le meilleur choix pour les PME qui ont un ou quelques comptes : vous parlez directement à la personne qui gère vos campagnes, le tarif est plus bas et les décisions sont rapides. Une agence est préférable si vous avez besoin de plusieurs compétences à la fois (graphisme, vidéo, SEO, développement), d’une continuité garantie ou de très gros budgets sur de nombreux marchés. Dans tous les cas, ce qui fait les résultats, c’est qui gère réellement le compte au quotidien, comment il est rémunéré et si le compte et ses données restent à vous.',
      sections: [
        {
          title: 'L’essentiel en un tableau',
          table: {
            headers: ['', 'Consultant freelance', 'Agence'],
            rows: [
              ['Qui gère votre compte', 'Le spécialiste avec qui vous parlez', 'Souvent un chargé de compte junior supervisé'],
              ['Tarification habituelle', 'Forfait mensuel fixe', 'Forfait, pourcentage du budget ou les deux'],
              ['Communication', 'Directe, sans intermédiaire', 'Via un chargé de clientèle'],
              ['Périmètre', 'Ciblé : Google Ads et souvent Meta Ads', 'Large : publicité, graphisme, SEO, web, vidéo'],
              ['Continuité', 'Dépend d’une personne', 'L’équipe couvre les absences, mais les interlocuteurs changent'],
              ['Idéal pour', 'PME, services locaux, un ou quelques comptes', 'Gros budgets, nombreux marchés et canaux'],
            ],
          },
        },
        {
          title: 'Comment chacun facture',
          paragraphs: ['Le mode de rémunération compte autant que le prix, car il oriente les intérêts. Voici les quatre modèles les plus courants :'],
          table: {
            headers: ['Modèle', 'Fonctionnement', 'À surveiller'],
            rows: [
              ['Forfait mensuel fixe', 'Un montant fixe selon le périmètre (campagnes, marchés, langues)', 'Clair et prévisible ; vérifiez ce qui est inclus'],
              ['Pourcentage du budget', 'Une part de ce que vous dépensez sur Google', 'Les revenus augmentent quand vous dépensez plus, pas quand vous gagnez plus'],
              ['Hybride', 'Un forfait de base plus un pourcentage au-delà d’un seuil', 'Fréquent en agence ; faites préciser les seuils par écrit'],
              ['À la performance', 'Payé au contact ou à la vente, parfois avec un forfait', 'Rare et difficile à mesurer ; définissez ce qu’est un contact valable'],
            ],
          },
          after: [
            'Des frais de mise en place le premier mois (audit, suivi, création des campagnes) sont courants chez les freelances comme en agence ; ils sont raisonnables si vous savez exactement ce qu’ils couvrent. Dans tous les cas, le budget publicitaire doit être payé par vous directement à Google, depuis votre propre compte.',
          ],
        },
        {
          title: 'Avantages d’un consultant Google Ads freelance',
          bullets: [
            'Vous parlez directement à la personne qui gère vos campagnes : aucune perte d’information entre commercial, chargé de compte et spécialiste.',
            'Moins de structure, donc en général un tarif plus bas pour le même travail.',
            'Décisions rapides : un changement validé le matin peut être en ligne le jour même.',
            'Une vraie spécialisation sur quelques plateformes maîtrisées en profondeur.',
            'Souplesse : engagements plus courts et périmètre facile à ajuster.',
          ],
        },
        {
          title: 'Inconvénients d’un freelance',
          bullets: [
            'Capacité limitée : un bon freelance ne peut pas accepter un nombre illimité de clients.',
            'Risque de continuité pendant les congés ou en cas de maladie, sans plan de secours.',
            'Compétences plus ciblées : graphisme, vidéo, SEO ou web peuvent nécessiter d’autres prestataires.',
            'Qualité très variable : vérifiez soigneusement les références.',
          ],
        },
        {
          title: 'Avantages d’une agence Google Ads',
          bullets: [
            'Une équipe aux profils variés : stratèges, graphistes, analystes, développeurs.',
            'Continuité pendant les absences et processus qui ne reposent pas sur une seule personne.',
            'Un seul fournisseur pour plusieurs canaux, plus simple pour les grandes entreprises.',
            'Souvent un accès à des programmes partenaires, des bêtas et des outils internes.',
          ],
        },
        {
          title: 'Inconvénients d’une agence',
          bullets: [
            'La personne expérimentée qui vous vend le service n’est souvent pas celle qui gère votre compte.',
            'Les interlocuteurs changent, et chaque changement oblige à réexpliquer votre activité.',
            'Des tarifs plus élevés pour financer la structure et les couches de management.',
            'La facturation au pourcentage peut pousser à augmenter le budget plutôt que la rentabilité.',
            'Les petits comptes reçoivent parfois moins d’attention que les plus gros clients.',
          ],
        },
        {
          title: 'L’entre-deux : un freelance avec un réseau',
          paragraphs: [
            'Beaucoup de freelances expérimentés travaillent avec des partenaires de confiance pour le graphisme, la vidéo ou le web. Vous gardez un seul spécialiste aux commandes de vos campagnes et de la stratégie, et vous faites appel aux autres compétences seulement quand c’est utile. Pour beaucoup de PME, c’est le meilleur des deux mondes.',
          ],
        },
        {
          title: 'Trois situations types',
          table: {
            headers: ['Situation', 'Le plus adapté', 'Pourquoi'],
            rows: [
              ['Entreprise de services locale (plombier, déménagement, cabinet) sur un marché, budget modéré', 'Freelance', 'A besoin d’un suivi fin des recherches, des appels et du ciblage local plus que d’une grande équipe'],
              ['Boutique en ligne avec plusieurs catégories et un budget en croissance', 'Freelance ou petite agence', 'Shopping et Performance Max demandent un bon suivi et des créations ; vérifiez l’expérience e-commerce'],
              ['Entreprise présente dans de nombreux pays et canaux, avec un gros budget', 'Agence', 'A besoin de plusieurs personnes en parallèle, de reporting formel et d’une couverture permanente'],
            ],
          },
        },
        {
          title: 'Grille de décision',
          paragraphs: ['Répondez à chaque question : plus vos réponses tombent dans une colonne, plus le choix est clair.'],
          table: {
            headers: ['Question', 'Plutôt freelance', 'Plutôt agence'],
            rows: [
              ['Combien de comptes et de marchés ?', 'Un ou quelques-uns', 'Beaucoup'],
              ['Besoin de graphisme, vidéo ou web chaque mois ?', 'Ponctuellement', 'En permanence'],
              ['Parler à la personne qui fait le travail est-il important ?', 'Très important', 'Moins important'],
              ['Sensibilité au coût des honoraires ?', 'Forte', 'Moindre'],
              ['Besoin d’une couverture tous les jours de l’année ?', 'Non', 'Oui'],
              ['Achats formalisés et plusieurs interlocuteurs ?', 'Non', 'Oui'],
            ],
          },
        },
        {
          title: 'Les questions à poser avant de signer',
          numbered: [
            'Qui gérera mon compte au quotidien, et avec quelle expérience dans mon secteur ?',
            'Le compte Google Ads sera-t-il à mon nom, avec un accès administrateur pour moi ?',
            'Comment facturez-vous, qu’est-ce qui est inclus, y a-t-il une durée minimale ou un préavis ?',
            'Comment le suivi des conversions sera-t-il mis en place et vérifié ?',
            'Quels indicateurs contiendront les rapports, et à quelle fréquence ?',
            'Que deviennent les campagnes si vous êtes indisponible ?',
            'Pouvez-vous me montrer des cas ou des références d’entreprises comme la mienne ?',
          ],
          after: [
            'Des réponses floues, surtout sur la propriété du compte et les conversions, sont un signal d’alerte. Pour vérifier le travail de votre prestataire actuel, utilisez l’[audit Google Ads en 10 points](page:guide-google-ads-audit).',
          ],
        },
        {
          title: 'Ce que doit prévoir le contrat',
          bullets: [
            'Le compte Google Ads, ses données et le suivi des conversions vous appartiennent.',
            'Les honoraires, ce qu’ils incluent et le prix des changements de périmètre.',
            'La durée minimale éventuelle, le préavis et ce qui se passe à la sortie.',
            'La fréquence des rapports et les indicateurs couverts.',
            'À qui appartiennent les annonces, images et textes créés pour vous une fois payés.',
          ],
        },
        {
          title: 'Changer de prestataire sans perdre de données',
          numbered: [
            'Vérifiez que vous avez un accès administrateur au compte Google Ads (ainsi qu’à Google Analytics et Tag Manager).',
            'Si le compte appartient à votre prestataire actuel, demandez son transfert avant de donner votre préavis.',
            'Donnez l’accès au nouveau freelance ou à la nouvelle agence, puis seulement ensuite retirez l’ancien.',
            'Demandez une passation rapide : ce qui a été testé, ce qui fonctionne, les changements en cours.',
            'Laissez le nouveau prestataire auditer le compte avant les grands changements, pour ne pas perdre l’historique ni l’apprentissage.',
          ],
        },
        {
          title: 'Ma façon de travailler',
          paragraphs: [
            'Je travaille en consultant freelance : je gère personnellement chaque compte, au forfait mensuel fixe, sans pourcentage sur le budget et sans engagement, et le compte vous appartient toujours. Si vous cherchez un [spécialiste Google Ads freelance](page:google-ads), la première consultation est gratuite, et vous pouvez commencer par un [audit Google Ads gratuit](page:audit). Vous recrutez pour Meta ? Lisez [agence ou freelance Facebook Ads](page:guide-meta-agency-vs-freelance).',
          ],
        },
      ],
      faq: [
        { q: 'Un freelance est-il moins cher qu’une agence ?', a: 'Souvent, car il n’y a ni structure ni marge d’intermédiaire, mais cela dépend du périmètre. Comparez le prix total et surtout qui fera réellement le travail.' },
        { q: 'Un freelance est-il plus risqué qu’une agence ?', a: 'Le principal risque est la continuité. Il diminue si le compte est à votre nom, si le suivi est documenté et si le freelance a un plan de secours pour ses absences.' },
        { q: 'Puis-je changer d’agence sans perdre l’historique de mon compte ?', a: 'Oui, si le compte Google Ads est à votre nom : il suffit de donner l’accès au nouveau prestataire et de retirer l’ancien. Sinon, demandez son transfert avant de changer.' },
        { q: 'Vaut-il mieux gérer Google Ads soi-même ?', a: 'C’est possible avec un petit budget et du temps pour apprendre, mais les erreurs de paramétrage se paient en clics inutiles. Beaucoup d’entreprises commencent par une mise en place professionnelle, puis décident de continuer seules ou non.' },
        { q: 'Combien de temps laisser à un nouveau prestataire avant de juger ?', a: 'En général environ trois mois : les premières semaines servent au suivi, à la structure et à l’apprentissage. Le coût par contact doit s’améliorer d’ici là.' },
      ],
    },
    es: {
      metaTitle: '¿Agencia o freelance para Google Ads? Cómo elegir | Admastr',
      metaDescription:
        'Agencia o freelance de Google Ads: modelos de precio, ventajas e inconvenientes, casos tipo, tabla de decisión y qué revisar en el contrato.',
      title: '¿Agencia o freelance para gestionar Google Ads?',
      summary:
        'Un consultor freelance de Google Ads suele ser la mejor opción para pymes con una o pocas cuentas: hablas directamente con quien gestiona tus campañas, la tarifa es más baja y las decisiones son rápidas. Una agencia encaja mejor si necesitas varios perfiles a la vez (diseño, vídeo, SEO, desarrollo), cobertura garantizada o presupuestos muy grandes en muchos mercados. En ambos casos, lo que decide los resultados es quién gestiona de verdad la cuenta cada día, cómo cobra y si la cuenta y sus datos siguen siendo tuyos.',
      sections: [
        {
          title: 'Resumen en una tabla',
          table: {
            headers: ['', 'Consultor freelance', 'Agencia'],
            rows: [
              ['Quién gestiona tu cuenta', 'El especialista con el que hablas', 'A menudo un gestor junior supervisado'],
              ['Cómo cobra normalmente', 'Tarifa fija mensual', 'Tarifa fija, porcentaje de la inversión o ambas'],
              ['Comunicación', 'Directa, sin intermediarios', 'A través de un responsable de cuenta'],
              ['Alcance', 'Enfocado: Google Ads y a menudo Meta Ads', 'Amplio: publicidad, diseño, SEO, web, vídeo'],
              ['Continuidad', 'Depende de una persona', 'El equipo cubre ausencias, pero los interlocutores cambian'],
              ['Ideal para', 'Pymes, servicios locales, una o pocas cuentas', 'Grandes presupuestos, muchos mercados y canales'],
            ],
          },
        },
        {
          title: 'Cómo cobra cada uno',
          paragraphs: ['El modelo de pago importa tanto como el precio, porque marca los incentivos. Estos son los cuatro modelos más habituales:'],
          table: {
            headers: ['Modelo', 'Cómo funciona', 'Qué vigilar'],
            rows: [
              ['Tarifa fija mensual', 'Un importe fijo según el alcance (campañas, mercados, idiomas)', 'Claro y previsible; revisa qué incluye'],
              ['Porcentaje de la inversión', 'Una parte de lo que gastas en Google', 'Los ingresos suben cuando gastas más, no cuando ganas más'],
              ['Híbrido', 'Una tarifa base más un porcentaje a partir de un umbral', 'Habitual en agencias; pide los umbrales por escrito'],
              ['Por resultados', 'Pago por contacto o venta, a veces con una base fija', 'Poco común y difícil de medir; define qué cuenta como contacto'],
            ],
          },
          after: [
            'Los costes de puesta en marcha del primer mes (auditoría, seguimiento, creación de campañas) son habituales tanto en freelances como en agencias; son razonables si sabes exactamente qué incluyen. En cualquier caso, la inversión en anuncios debes pagarla tú directamente a Google, desde tu propia cuenta.',
          ],
        },
        {
          title: 'Ventajas de un consultor freelance de Google Ads',
          bullets: [
            'Hablas directamente con quien toca tus campañas: no se pierde información entre comercial, responsable de cuenta y especialista.',
            'Menos estructura, así que normalmente una tarifa más baja por el mismo trabajo.',
            'Decisiones rápidas: un cambio acordado por la mañana puede estar activo ese mismo día.',
            'Especialización real en pocas plataformas que domina a fondo.',
            'Flexibilidad: compromisos más cortos y alcance fácil de ajustar.',
          ],
        },
        {
          title: 'Inconvenientes de un freelance',
          bullets: [
            'Capacidad limitada: un buen freelance no puede aceptar clientes ilimitados.',
            'Riesgo de continuidad en vacaciones o enfermedad si no hay un plan de respaldo.',
            'Perfil más acotado: diseño, vídeo, SEO o web pueden requerir otros proveedores.',
            'La calidad varía mucho: revisa bien las referencias.',
          ],
        },
        {
          title: 'Ventajas de una agencia de Google Ads',
          bullets: [
            'Un equipo con perfiles variados: estrategas, diseñadores, analistas, desarrolladores.',
            'Cobertura en las ausencias y procesos que no dependen de una sola persona.',
            'Un único proveedor para varios canales, más sencillo para empresas grandes.',
            'A menudo acceso a programas de partners, betas y herramientas propias.',
          ],
        },
        {
          title: 'Inconvenientes de una agencia',
          bullets: [
            'La persona experta que te vende el servicio no suele ser la que gestiona tu cuenta.',
            'Los gestores cambian, y cada cambio obliga a volver a explicar tu negocio.',
            'Tarifas más altas para cubrir estructura, comerciales y mandos intermedios.',
            'Cobrar por porcentaje puede empujar a subir el presupuesto en lugar de la rentabilidad.',
            'Las cuentas pequeñas pueden recibir menos atención que los grandes clientes.',
          ],
        },
        {
          title: 'El término medio: un freelance con red de colaboradores',
          paragraphs: [
            'Muchos freelances con experiencia trabajan con colaboradores de confianza para diseño, vídeo o web. Mantienes a un solo especialista al mando de tus campañas y de la estrategia, y sumas otros perfiles solo cuando hacen falta. Para muchas pymes, combina lo mejor de ambas opciones.',
          ],
        },
        {
          title: 'Tres situaciones típicas',
          table: {
            headers: ['Situación', 'Suele encajar mejor', 'Por qué'],
            rows: [
              ['Negocio de servicios local (fontanero, mudanzas, clínica) en un mercado y con presupuesto moderado', 'Freelance', 'Necesita control fino de búsquedas, llamadas y segmentación local más que un gran equipo'],
              ['Tienda online con varias categorías y presupuesto creciente', 'Freelance o agencia pequeña', 'Shopping y Performance Max exigen buen seguimiento y creatividades; revisa la experiencia en e-commerce'],
              ['Empresa en muchos países y canales con un gran presupuesto', 'Agencia', 'Necesita varias personas en paralelo, informes formales y cobertura permanente'],
            ],
          },
        },
        {
          title: 'Tabla de decisión',
          paragraphs: ['Responde cada pregunta: cuantas más respuestas caigan en una columna, más clara será la elección.'],
          table: {
            headers: ['Pregunta', 'Apunta a freelance', 'Apunta a agencia'],
            rows: [
              ['¿Cuántas cuentas y mercados?', 'Una o pocas', 'Muchas'],
              ['¿Necesitas diseño, vídeo o web cada mes?', 'De vez en cuando', 'Constantemente'],
              ['¿Es importante hablar con quien hace el trabajo?', 'Muy importante', 'Menos importante'],
              ['¿Te preocupa el coste de los honorarios?', 'Mucho', 'Menos'],
              ['¿Necesitas cobertura todos los días del año?', 'No', 'Sí'],
              ['¿Compras formales y varios interlocutores?', 'No', 'Sí'],
            ],
          },
        },
        {
          title: 'Preguntas que debes hacer antes de contratar',
          numbered: [
            '¿Quién gestionará mi cuenta en el día a día y qué experiencia tiene en mi sector?',
            '¿La cuenta de Google Ads estará a mi nombre, con acceso de administrador para mí?',
            '¿Cómo cobras, qué incluye y hay permanencia o preaviso?',
            '¿Cómo se configurará y verificará el seguimiento de conversiones?',
            '¿Qué métricas tendrán los informes y cada cuánto los recibiré?',
            '¿Qué pasa con las campañas si no estás disponible?',
            '¿Puedes enseñarme casos o referencias de negocios parecidos al mío?',
          ],
          after: [
            'Si las respuestas son vagas, sobre todo sobre la propiedad de la cuenta y las conversiones, es una señal de alarma. Para revisar a quien ya gestiona tu cuenta, usa la [auditoría de Google Ads en 10 puntos](page:guide-google-ads-audit).',
          ],
        },
        {
          title: 'Qué debe incluir el contrato',
          bullets: [
            'Que la cuenta de Google Ads, sus datos y el seguimiento de conversiones son tuyos.',
            'Los honorarios, qué incluyen y cómo se cobran los cambios de alcance.',
            'La permanencia (si la hay), el preaviso y qué ocurre al terminar.',
            'La frecuencia de los informes y las métricas incluidas.',
            'De quién son los anuncios, imágenes y textos creados para ti una vez pagados.',
          ],
        },
        {
          title: 'Cómo cambiar de proveedor sin perder datos',
          numbered: [
            'Asegúrate de tener acceso de administrador a la cuenta de Google Ads (y a Google Analytics y Tag Manager).',
            'Si la cuenta pertenece a tu proveedor actual, pide que te la transfiera antes de comunicarle la baja.',
            'Da acceso al nuevo freelance o agencia, y solo después retira el del anterior.',
            'Pide un traspaso breve: qué se ha probado, qué funciona y qué cambios hay pendientes.',
            'Deja que el nuevo gestor audite la cuenta antes de hacer grandes cambios, para no perder el historial ni el aprendizaje.',
          ],
        },
        {
          title: 'Cómo trabajo yo',
          paragraphs: [
            'Trabajo como consultor freelance: gestiono personalmente cada cuenta, con tarifa fija mensual, sin porcentaje sobre la inversión y sin permanencia, y la cuenta siempre es tuya. Si buscas un [especialista freelance en Google Ads](page:google-ads), la primera consulta es gratuita, y puedes empezar con una [auditoría de Google Ads gratis](page:audit). ¿Vas a contratar para Meta? Lee [¿agencia o freelance para Facebook Ads?](page:guide-meta-agency-vs-freelance).',
          ],
        },
      ],
      faq: [
        { q: '¿Es más barato un freelance que una agencia?', a: 'Suele serlo, porque no hay estructura ni márgenes de intermediación, pero depende del alcance. Compara el precio total y, sobre todo, quién hará el trabajo.' },
        { q: '¿Es más arriesgado un freelance que una agencia?', a: 'El principal riesgo es la continuidad. Se reduce si la cuenta está a tu nombre, el seguimiento está documentado y el freelance tiene un plan para sus ausencias.' },
        { q: '¿Puedo cambiar de agencia sin perder el historial de mi cuenta?', a: 'Sí, si la cuenta de Google Ads está a tu nombre: basta con dar acceso al nuevo gestor y retirar el del anterior. Si no, pide que te la transfieran antes de cambiar.' },
        { q: '¿Y si gestiono Google Ads yo mismo?', a: 'Es posible con poco presupuesto y tiempo para aprender, pero los errores de configuración se pagan en clics inútiles. Muchas empresas empiezan con una puesta en marcha profesional y luego deciden si siguen solas.' },
        { q: '¿Cuánto tiempo dar a un nuevo proveedor antes de juzgar?', a: 'Normalmente unos tres meses: las primeras semanas se dedican al seguimiento, la estructura y el aprendizaje. Para entonces el coste por contacto debería mejorar.' },
      ],
    },
  },

  'guide-conversion-tracking': {
    es: {
      metaTitle: 'Seguimiento de conversiones en Google Ads: guía | Admastr',
      metaDescription:
        'Cómo medir ventas, formularios y llamadas en Google Ads con la etiqueta de Google, Tag Manager o GA4, y cómo comprobar que funciona.',
      title: 'Cómo configurar el seguimiento de conversiones en Google Ads',
      summary:
        'Para medir conversiones en Google Ads tienes que: 1) crear en Google Ads las acciones de conversión que importan (compra, formulario, llamada); 2) instalar la etiqueta de Google en toda la web, directamente o con Google Tag Manager; 3) disparar la conversión solo cuando la acción se completa de verdad, por ejemplo en la página de agradecimiento; y 4) comprobarlo con Tag Assistant antes de optimizar. En el Espacio Económico Europeo necesitas además el modo de consentimiento.',
      sections: [
        {
          title: 'Por qué es lo primero que hay que arreglar',
          paragraphs: [
            'Las estrategias de puja de Google Ads aprenden de las conversiones que reciben. Si no hay seguimiento, o si mide cosas que no son clientes (visitas a una página, clics en un botón cuyo formulario nunca se envía), Google optimiza hacia lo que no te interesa y todos los informes engañan. Es uno de los fallos más habituales en las cuentas de Google Ads.',
          ],
        },
        {
          title: 'Paso 1: decide qué cuenta como conversión',
          bullets: [
            'Compras en tu tienda online, con su valor.',
            'Formularios de contacto o de presupuesto enviados correctamente.',
            'Llamadas desde los anuncios o desde la web.',
            'Otras acciones útiles (descargas, clics en WhatsApp) como conversiones secundarias: se observan, pero la puja no optimiza hacia ellas.',
          ],
          after: ['En Google Ads, marca como acción principal solo las conversiones hacia las que quieres que optimice la puja.'],
        },
        {
          title: 'Paso 2: instala la etiqueta',
          paragraphs: ['Hay tres caminos. Elige uno y no los mezcles, para no contar dos veces la misma conversión.'],
          table: {
            headers: ['Método', 'Cuándo elegirlo', 'A tener en cuenta'],
            rows: [
              ['Etiqueta de Google en el código', 'Webs sencillas en las que puedes editar el código', 'Cada cambio obliga a tocar la web'],
              ['Google Tag Manager', 'La mayoría de los casos: varias etiquetas y eventos', 'Añade la etiqueta Vinculador de conversiones y prueba cada cambio en modo vista previa'],
              ['Importar eventos clave de GA4', 'Si ya mides bien en Google Analytics 4', 'Los datos tardan más en llegar y la atribución es distinta a la de la etiqueta de Google Ads'],
            ],
          },
        },
        {
          title: 'Paso 3: dispara la conversión en el momento correcto',
          bullets: [
            'Formularios: en la página de agradecimiento o en el evento de envío correcto, nunca en el clic del botón.',
            'Compras: en la página de confirmación del pedido, con el valor y un ID de transacción para evitar duplicados.',
            'Llamadas: con los recursos de llamada de Google Ads o un número de desvío en la web.',
            'Ventas que se cierran fuera de la web: importa los resultados desde tu CRM (conversiones offline) para que Google sepa qué contactos acabaron comprando.',
          ],
        },
        {
          title: 'Paso 4: consentimiento y conversiones mejoradas',
          paragraphs: [
            'En el Espacio Económico Europeo, Google exige el modo de consentimiento (versión 2) para usar los datos de medición y remarketing. Si tu web tiene un banner de cookies, conecta la respuesta del usuario con las etiquetas de Google.',
            'Las conversiones mejoradas envían de forma cifrada datos del formulario, como el email, para recuperar conversiones que las cookies no captan. Activarlas suele mejorar la medición.',
          ],
        },
        {
          title: 'Paso 5: comprueba que funciona',
          numbered: [
            'Abre Google Tag Assistant y comprueba que la etiqueta se carga y que la conversión se dispara al completar la acción.',
            'Haz una conversión de prueba real (un formulario) y verifica que aparece en Google Ads en unas horas.',
            'Revisa en «Objetivos › Conversiones» que ninguna acción muestre errores y que no haya acciones duplicadas.',
            'Compara cada semana las conversiones de Google Ads con los contactos o ventas que recibes de verdad.',
          ],
          after: ['Si prefieres que lo revise un profesional, lo hago dentro de la [gestión de campañas de Google Ads](page:google-ads).'],
        },
      ],
      faq: [
        {
          q: '¿Puedo medir conversiones solo con Google Analytics 4?',
          a: 'Sí, importando los eventos clave de GA4 a Google Ads, pero la etiqueta de conversión de Google Ads suele ser más rápida y precisa para optimizar las pujas. Lo importante es no contar la misma conversión por los dos caminos.',
        },
        {
          q: '¿Por qué Google Ads muestra más conversiones que ventas reales?',
          a: 'Normalmente porque hay acciones duplicadas, porque se cuenta cada recarga de la página de agradecimiento o porque se miden clics en lugar de envíos. Revisa qué acciones son principales y cómo se cuentan.',
        },
        {
          q: '¿Cuánto tardan en aparecer las conversiones?',
          a: 'Las de la etiqueta de Google Ads suelen aparecer en pocas horas; las importadas de GA4 o de un CRM pueden tardar más.',
        },
      ],
    },
    en: {
      metaTitle: 'Google Ads Conversion Tracking, Step by Step | Admastr',
      metaDescription:
        'How to track sales, forms and calls in Google Ads with the Google tag, Tag Manager or GA4, and how to check it actually works.',
      title: 'How to set up conversion tracking in Google Ads',
      summary:
        'To track conversions in Google Ads you need to: 1) create the conversion actions that matter in Google Ads (purchase, form, call); 2) install the Google tag across your whole site, directly or through Google Tag Manager; 3) fire the conversion only when the action is truly completed, for example on the thank-you page; and 4) check it with Tag Assistant before optimising. In the European Economic Area you also need Consent Mode.',
      sections: [
        {
          title: 'Why it is the first thing to fix',
          paragraphs: [
            'Google Ads bidding strategies learn from the conversions they receive. Without tracking, or with tracking that measures things that are not customers (page views, clicks on a button whose form is never sent), Google optimises towards the wrong goal and every report is misleading. It is one of the most common problems in Google Ads accounts.',
          ],
        },
        {
          title: 'Step 1: decide what counts as a conversion',
          bullets: [
            'Purchases in your online shop, with their value.',
            'Contact or quote forms successfully submitted.',
            'Calls from your ads or your website.',
            'Other useful actions (downloads, WhatsApp clicks) as secondary conversions: you can see them, but bidding doesn’t optimise for them.',
          ],
          after: ['In Google Ads, set as primary only the conversions you want bidding to optimise for.'],
        },
        {
          title: 'Step 2: install the tag',
          paragraphs: ['There are three ways. Pick one and don’t mix them, or the same conversion will be counted twice.'],
          table: {
            headers: ['Method', 'When to choose it', 'Keep in mind'],
            rows: [
              ['Google tag in the site code', 'Simple sites where you can edit the code', 'Every change means editing the site'],
              ['Google Tag Manager', 'Most cases: several tags and events', 'Add the Conversion Linker tag and test each change in preview mode'],
              ['Import GA4 key events', 'If you already measure well in Google Analytics 4', 'Data arrives later and attribution differs from the Google Ads tag'],
            ],
          },
        },
        {
          title: 'Step 3: fire the conversion at the right moment',
          bullets: [
            'Forms: on the thank-you page or on the successful-submission event, never on the button click.',
            'Purchases: on the order confirmation page, with the value and a transaction ID to avoid duplicates.',
            'Calls: with Google Ads call assets or a forwarding number on your website.',
            'Sales closed offline: import results from your CRM (offline conversions) so Google knows which leads became customers.',
          ],
        },
        {
          title: 'Step 4: consent and enhanced conversions',
          paragraphs: [
            'In the European Economic Area, Google requires Consent Mode (version 2) to use measurement and remarketing data. If your site has a cookie banner, connect the visitor’s choice to your Google tags.',
            'Enhanced conversions send hashed form data, such as the email address, to recover conversions that cookies miss. Turning them on usually improves measurement.',
          ],
        },
        {
          title: 'Step 5: check that it works',
          numbered: [
            'Open Google Tag Assistant and check that the tag loads and the conversion fires when the action is completed.',
            'Complete a real test conversion (a form) and check that it shows up in Google Ads within a few hours.',
            'Under “Goals › Conversions”, check that no action shows errors and that there are no duplicate actions.',
            'Each week, compare Google Ads conversions with the leads or sales you actually receive.',
          ],
          after: ['If you would rather have a professional check it, I do it as part of [Google Ads campaign management](page:google-ads).'],
        },
      ],
      faq: [
        {
          q: 'Can I track conversions with Google Analytics 4 alone?',
          a: 'Yes, by importing GA4 key events into Google Ads, but the Google Ads conversion tag is usually faster and more precise for bidding. What matters is not counting the same conversion both ways.',
        },
        {
          q: 'Why does Google Ads show more conversions than real sales?',
          a: 'Usually because of duplicate actions, because every reload of the thank-you page is counted, or because clicks are measured instead of submissions. Check which actions are primary and how they are counted.',
        },
        {
          q: 'How long do conversions take to appear?',
          a: 'Conversions from the Google Ads tag usually appear within a few hours; those imported from GA4 or a CRM can take longer.',
        },
      ],
    },
    fr: {
      metaTitle: 'Suivi des conversions Google Ads, étape par étape | Admastr',
      metaDescription:
        'Comment mesurer ventes, formulaires et appels dans Google Ads avec la balise Google, Tag Manager ou GA4, et vérifier que tout fonctionne.',
      title: 'Comment configurer le suivi des conversions dans Google Ads',
      summary:
        'Pour mesurer les conversions dans Google Ads, il faut : 1) créer dans Google Ads les actions de conversion qui comptent (achat, formulaire, appel) ; 2) installer la balise Google sur tout le site, directement ou avec Google Tag Manager ; 3) déclencher la conversion uniquement quand l’action est vraiment terminée, par exemple sur la page de remerciement ; et 4) vérifier avec Tag Assistant avant d’optimiser. Dans l’Espace économique européen, le mode Consentement est également nécessaire.',
      sections: [
        {
          title: 'Pourquoi c’est la première chose à corriger',
          paragraphs: [
            'Les stratégies d’enchères de Google Ads apprennent des conversions qu’elles reçoivent. Sans suivi, ou avec un suivi qui mesure autre chose que des clients (pages vues, clics sur un bouton dont le formulaire n’est jamais envoyé), Google optimise vers le mauvais objectif et tous les rapports sont trompeurs. C’est l’un des problèmes les plus fréquents des comptes Google Ads.',
          ],
        },
        {
          title: 'Étape 1 : définir ce qui compte comme conversion',
          bullets: [
            'Les achats sur votre boutique en ligne, avec leur valeur.',
            'Les formulaires de contact ou de devis envoyés avec succès.',
            'Les appels depuis les annonces ou depuis le site.',
            'D’autres actions utiles (téléchargements, clics WhatsApp) en conversions secondaires : vous les voyez, mais les enchères ne les optimisent pas.',
          ],
          after: ['Dans Google Ads, ne définissez comme principales que les conversions vers lesquelles les enchères doivent optimiser.'],
        },
        {
          title: 'Étape 2 : installer la balise',
          paragraphs: ['Il existe trois méthodes. Choisissez-en une et ne les mélangez pas, sinon la même conversion sera comptée deux fois.'],
          table: {
            headers: ['Méthode', 'Quand la choisir', 'À savoir'],
            rows: [
              ['Balise Google dans le code', 'Sites simples dont vous pouvez modifier le code', 'Chaque changement oblige à modifier le site'],
              ['Google Tag Manager', 'La plupart des cas : plusieurs balises et événements', 'Ajoutez la balise Linker de conversion et testez chaque changement en mode aperçu'],
              ['Importer les événements clés GA4', 'Si vous mesurez déjà bien dans Google Analytics 4', 'Les données arrivent plus tard et l’attribution diffère de la balise Google Ads'],
            ],
          },
        },
        {
          title: 'Étape 3 : déclencher la conversion au bon moment',
          bullets: [
            'Formulaires : sur la page de remerciement ou sur l’événement d’envoi réussi, jamais sur le clic du bouton.',
            'Achats : sur la page de confirmation de commande, avec la valeur et un identifiant de transaction pour éviter les doublons.',
            'Appels : avec les éléments d’appel de Google Ads ou un numéro de transfert sur le site.',
            'Ventes conclues hors ligne : importez les résultats depuis votre CRM (conversions hors ligne) pour que Google sache quels contacts sont devenus clients.',
          ],
        },
        {
          title: 'Étape 4 : consentement et conversions avancées',
          paragraphs: [
            'Dans l’Espace économique européen, Google exige le mode Consentement (version 2) pour utiliser les données de mesure et de remarketing. Si votre site affiche un bandeau cookies, reliez le choix du visiteur aux balises Google.',
            'Les conversions avancées envoient de façon hachée des données du formulaire, comme l’e-mail, pour récupérer des conversions que les cookies ne voient pas. Les activer améliore généralement la mesure.',
          ],
        },
        {
          title: 'Étape 5 : vérifier que tout fonctionne',
          numbered: [
            'Ouvrez Google Tag Assistant et vérifiez que la balise se charge et que la conversion se déclenche à la fin de l’action.',
            'Faites une vraie conversion de test (un formulaire) et vérifiez qu’elle apparaît dans Google Ads sous quelques heures.',
            'Dans « Objectifs › Conversions », vérifiez qu’aucune action n’affiche d’erreur et qu’il n’y a pas de doublons.',
            'Chaque semaine, comparez les conversions Google Ads avec les contacts ou ventes réellement reçus.',
          ],
          after: ['Si vous préférez qu’un professionnel le vérifie, je m’en charge dans le cadre de la [gestion de campagnes Google Ads](page:google-ads).'],
        },
      ],
      faq: [
        {
          q: 'Puis-je mesurer les conversions uniquement avec Google Analytics 4 ?',
          a: 'Oui, en important les événements clés GA4 dans Google Ads, mais la balise de conversion Google Ads est généralement plus rapide et plus précise pour les enchères. L’important est de ne pas compter la même conversion des deux façons.',
        },
        {
          q: 'Pourquoi Google Ads affiche-t-il plus de conversions que de ventes réelles ?',
          a: 'Le plus souvent à cause d’actions en double, parce que chaque rechargement de la page de remerciement est compté, ou parce que des clics sont mesurés au lieu d’envois. Vérifiez quelles actions sont principales et comment elles sont comptées.',
        },
        {
          q: 'Combien de temps faut-il pour voir les conversions ?',
          a: 'Celles de la balise Google Ads apparaissent généralement en quelques heures ; celles importées de GA4 ou d’un CRM peuvent prendre plus de temps.',
        },
      ],
    },
  },

  'guide-ads-not-converting': {
    es: {
      metaTitle: '¿Por qué mis anuncios de Google no convierten? | Admastr',
      metaDescription:
        'Diagnóstico paso a paso cuando Google Ads trae clics pero no clientes: medición, búsquedas, anuncio, página de destino y oferta.',
      title: '¿Por qué mis anuncios de Google Ads no convierten?',
      summary:
        'Cuando Google Ads trae clics pero no clientes, el problema suele estar, por este orden, en la medición (las conversiones no se registran bien), en las búsquedas (los anuncios salen para términos que no son de compra), en la página de destino (lenta, confusa o sin una llamada a la acción clara) o en la oferta (precio, confianza o plazos). Revísalo en ese orden: cada paso depende del anterior.',
      sections: [
        {
          title: 'Paso 1: comprueba que de verdad no convierte',
          paragraphs: [
            'Antes de cambiar nada, confirma que la medición funciona. Si recibes contactos que Google Ads no registra, el problema no son las campañas sino el seguimiento. Tienes los pasos para [configurar el seguimiento de conversiones](page:guide-conversion-tracking) en otra guía.',
          ],
        },
        {
          title: 'Paso 2: revisa por qué búsquedas apareces',
          paragraphs: [
            'Abre el informe de términos de búsqueda de los últimos 30 días y pregúntate, búsqueda por búsqueda, si es de alguien que quiere comprar lo que vendes.',
          ],
          bullets: [
            'Búsquedas informativas («qué es», «cómo hacer», «gratis», «curso») que no compran.',
            'Búsquedas de otros servicios, de empleo o de competidores.',
            'Ubicaciones en las que no das servicio.',
          ],
          after: ['Añade esas palabras como negativas y ajusta los tipos de concordancia.'],
        },
        {
          title: 'Paso 3: el anuncio debe prometer lo que la página cumple',
          bullets: [
            'El texto del anuncio recoge la búsqueda y deja claro qué ofreces y a quién.',
            'La página de destino continúa exactamente lo que promete el anuncio: mismo servicio, mismo precio, misma oferta.',
            'Los recursos (enlaces de sitio, llamada, ubicación) llevan a acciones útiles.',
          ],
        },
        {
          title: 'Paso 4: la página de destino',
          table: {
            headers: ['Problema', 'Cómo detectarlo', 'Solución'],
            rows: [
              ['Carga lenta en móvil', 'PageSpeed Insights en modo móvil', 'Comprimir imágenes, quitar scripts innecesarios, mejor alojamiento'],
              ['No se entiende qué ofreces', 'Pide a alguien ajeno que lo explique tras 5 segundos', 'Un título claro con el servicio y la zona'],
              ['Llamada a la acción escondida o múltiple', '¿Se ve un botón sin hacer scroll?', 'Un solo objetivo: llamar, pedir presupuesto o comprar'],
              ['Formulario largo', 'Más de 5 o 6 campos', 'Pide solo lo imprescindible'],
              ['Falta de confianza', 'Sin opiniones, datos de contacto ni garantías', 'Testimonios reales, dirección, teléfono y garantías'],
            ],
          },
        },
        {
          title: 'Paso 5: la oferta y la competencia',
          paragraphs: [
            'Si la medición, las búsquedas y la página están bien y aun así no hay ventas, compara tu oferta con la de los competidores que aparecen en las mismas búsquedas: precio, plazos, garantías y facilidad de contacto. A veces el anuncio funciona, pero la oferta no es competitiva.',
          ],
        },
        {
          title: 'Paso 6: dale tiempo y presupuesto suficientes',
          paragraphs: [
            'Con muy pocos clics al mes es imposible sacar conclusiones. Si la campaña está limitada por presupuesto o en fase de aprendizaje tras un cambio importante, espera a tener datos antes de seguir cambiando cosas.',
            'Para una revisión más completa de la configuración de la cuenta, usa la [checklist de auditoría de Google Ads](page:guide-google-ads-audit), o pide una segunda opinión a un [experto en Google Ads](page:google-ads) con una [auditoría de Google Ads gratis](page:audit).',
          ],
        },
      ],
      faq: [
        {
          q: '¿Cuántos clics necesito antes de decidir que una campaña no funciona?',
          a: 'No hay una cifra única: depende de tu tasa de conversión. Como regla práctica, si con tu tasa esperada ya deberías tener varias conversiones y no hay ninguna, toca revisar.',
        },
        {
          q: 'Tengo muchos clics y ninguna llamada: ¿qué miro primero?',
          a: 'Que el seguimiento de llamadas funcione y que el teléfono se vea y se pueda pulsar en móvil; después, los términos de búsqueda.',
        },
        {
          q: '¿Debo pasarme a Performance Max si la búsqueda no convierte?',
          a: 'No como primera solución: Performance Max necesita conversiones fiables para aprender. Arregla antes la medición y la página de destino.',
        },
      ],
    },
    en: {
      metaTitle: 'Why Are My Google Ads Not Converting? | Admastr',
      metaDescription:
        'A step-by-step diagnosis when Google Ads brings clicks but no customers: tracking, search terms, ad, landing page and offer.',
      title: 'Why are my Google Ads not converting?',
      summary:
        'When Google Ads brings clicks but no customers, the problem usually lies, in this order, in measurement (conversions are not recorded properly), in search terms (ads show for queries that are not about buying), in the landing page (slow, confusing or without a clear call to action) or in the offer (price, trust or lead time). Check them in that order: each step depends on the one before.',
      sections: [
        {
          title: 'Step 1: check that it really isn’t converting',
          paragraphs: [
            'Before changing anything, confirm that measurement works. If you receive leads that Google Ads doesn’t record, the problem is tracking, not the campaigns. The steps to [set up conversion tracking](page:guide-conversion-tracking) are in a separate guide.',
          ],
        },
        {
          title: 'Step 2: review which searches you appear for',
          paragraphs: ['Open the search terms report for the last 30 days and ask, query by query, whether it comes from someone who wants to buy what you sell.'],
          bullets: [
            'Informational searches (“what is”, “how to”, “free”, “course”) that don’t buy.',
            'Searches for other services, jobs or competitors.',
            'Locations you don’t serve.',
          ],
          after: ['Add those terms as negatives and adjust match types.'],
        },
        {
          title: 'Step 3: the ad must promise what the page delivers',
          bullets: [
            'The ad copy reflects the search and makes clear what you offer and to whom.',
            'The landing page continues exactly what the ad promises: same service, same price, same offer.',
            'Assets (sitelinks, call, location) lead to useful actions.',
          ],
        },
        {
          title: 'Step 4: the landing page',
          table: {
            headers: ['Problem', 'How to spot it', 'Fix'],
            rows: [
              ['Slow on mobile', 'PageSpeed Insights in mobile mode', 'Compress images, remove unnecessary scripts, better hosting'],
              ['Unclear what you offer', 'Ask an outsider to explain it after 5 seconds', 'A clear headline with the service and the area'],
              ['Hidden or multiple calls to action', 'Is there a button visible without scrolling?', 'One goal only: call, request a quote or buy'],
              ['Long form', 'More than 5 or 6 fields', 'Ask only for what is essential'],
              ['Lack of trust', 'No reviews, contact details or guarantees', 'Real testimonials, address, phone and guarantees'],
            ],
          },
        },
        {
          title: 'Step 5: the offer and the competition',
          paragraphs: [
            'If measurement, search terms and the page are fine and there are still no sales, compare your offer with competitors showing for the same searches: price, lead time, guarantees and ease of contact. Sometimes the ad works but the offer isn’t competitive.',
          ],
        },
        {
          title: 'Step 6: give it enough time and budget',
          paragraphs: [
            'With very few clicks a month, it is impossible to draw conclusions. If the campaign is limited by budget or in a learning phase after a major change, wait for data before changing more.',
            'For a fuller review of your account settings, use the [Google Ads audit checklist](page:guide-google-ads-audit), or ask a [Google Ads expert](page:google-ads) for a second opinion with a [free Google Ads audit](page:audit).',
          ],
        },
      ],
      faq: [
        {
          q: 'How many clicks do I need before deciding a campaign doesn’t work?',
          a: 'There is no single number: it depends on your conversion rate. As a rule of thumb, if your expected rate means you should already have several conversions and you have none, it is time to review.',
        },
        {
          q: 'I get plenty of clicks but no calls: what should I check first?',
          a: 'That call tracking works and that the phone number is visible and tappable on mobile; then the search terms.',
        },
        {
          q: 'Should I switch to Performance Max if Search isn’t converting?',
          a: 'Not as a first fix: Performance Max needs reliable conversions to learn. Fix measurement and the landing page first.',
        },
      ],
    },
    fr: {
      metaTitle: 'Pourquoi Google Ads ne convertit pas ? | Admastr',
      metaDescription:
        'Diagnostic étape par étape quand Google Ads apporte des clics mais pas de clients : mesure, recherches, annonce, page et offre.',
      title: 'Pourquoi mes annonces Google Ads ne convertissent-elles pas ?',
      summary:
        'Quand Google Ads apporte des clics mais pas de clients, le problème se trouve généralement, dans cet ordre, dans la mesure (les conversions ne sont pas bien enregistrées), dans les recherches (les annonces s’affichent sur des requêtes sans intention d’achat), dans la page de destination (lente, confuse ou sans appel à l’action clair) ou dans l’offre (prix, confiance ou délais). Vérifiez dans cet ordre : chaque étape dépend de la précédente.',
      sections: [
        {
          title: 'Étape 1 : vérifier que rien ne convertit vraiment',
          paragraphs: [
            'Avant de modifier quoi que ce soit, assurez-vous que la mesure fonctionne. Si vous recevez des contacts que Google Ads n’enregistre pas, le problème vient du suivi, pas des campagnes. Les étapes pour [configurer le suivi des conversions](page:guide-conversion-tracking) sont dans un autre guide.',
          ],
        },
        {
          title: 'Étape 2 : analyser les recherches qui déclenchent vos annonces',
          paragraphs: ['Ouvrez le rapport sur les termes de recherche des 30 derniers jours et demandez-vous, requête par requête, si elle vient de quelqu’un qui veut acheter ce que vous vendez.'],
          bullets: [
            'Recherches informatives (« c’est quoi », « comment faire », « gratuit », « formation ») sans intention d’achat.',
            'Recherches d’autres services, d’emploi ou de concurrents.',
            'Zones géographiques que vous ne desservez pas.',
          ],
          after: ['Ajoutez ces termes en mots-clés négatifs et ajustez les types de correspondance.'],
        },
        {
          title: 'Étape 3 : l’annonce doit promettre ce que la page tient',
          bullets: [
            'Le texte de l’annonce reprend la recherche et dit clairement ce que vous proposez et à qui.',
            'La page de destination prolonge exactement la promesse de l’annonce : même service, même prix, même offre.',
            'Les éléments (liens annexes, appel, lieu) mènent à des actions utiles.',
          ],
        },
        {
          title: 'Étape 4 : la page de destination',
          table: {
            headers: ['Problème', 'Comment le repérer', 'Solution'],
            rows: [
              ['Lente sur mobile', 'PageSpeed Insights en mode mobile', 'Compresser les images, retirer les scripts inutiles, meilleur hébergement'],
              ['On ne comprend pas ce que vous proposez', 'Demandez à une personne extérieure de l’expliquer après 5 secondes', 'Un titre clair avec le service et la zone'],
              ['Appel à l’action caché ou multiple', 'Un bouton est-il visible sans défiler ?', 'Un seul objectif : appeler, demander un devis ou acheter'],
              ['Formulaire trop long', 'Plus de 5 ou 6 champs', 'Ne demandez que l’essentiel'],
              ['Manque de confiance', 'Pas d’avis, de coordonnées ni de garanties', 'Vrais témoignages, adresse, téléphone et garanties'],
            ],
          },
        },
        {
          title: 'Étape 5 : l’offre et la concurrence',
          paragraphs: [
            'Si la mesure, les recherches et la page sont bonnes et qu’il n’y a toujours pas de ventes, comparez votre offre à celle des concurrents qui apparaissent sur les mêmes recherches : prix, délais, garanties et facilité de contact. Parfois, l’annonce fonctionne mais l’offre n’est pas compétitive.',
          ],
        },
        {
          title: 'Étape 6 : laisser assez de temps et de budget',
          paragraphs: [
            'Avec très peu de clics par mois, impossible de conclure. Si la campagne est limitée par le budget ou en phase d’apprentissage après un changement important, attendez d’avoir des données avant de modifier autre chose.',
            'Pour une revue plus complète des réglages du compte, utilisez la [checklist d’audit Google Ads](page:guide-google-ads-audit), ou demandez un second avis à un [expert Google Ads](page:google-ads) grâce à un [audit Google Ads gratuit](page:audit).',
          ],
        },
      ],
      faq: [
        {
          q: 'Combien de clics faut-il avant de décider qu’une campagne ne marche pas ?',
          a: 'Il n’y a pas de chiffre unique : cela dépend de votre taux de conversion. En pratique, si votre taux attendu devrait déjà vous avoir donné plusieurs conversions et que vous n’en avez aucune, il faut analyser.',
        },
        {
          q: 'J’ai beaucoup de clics et aucun appel : que vérifier en premier ?',
          a: 'Que le suivi des appels fonctionne et que le numéro soit visible et cliquable sur mobile ; ensuite, les termes de recherche.',
        },
        {
          q: 'Faut-il passer à Performance Max si le Réseau de Recherche ne convertit pas ?',
          a: 'Pas en premier recours : Performance Max a besoin de conversions fiables pour apprendre. Corrigez d’abord la mesure et la page de destination.',
        },
      ],
    },
  },

  'guide-facebook-ads-budget': {
    es: {
      metaTitle: '¿Cuánto invertir en Facebook Ads en 2026? | Admastr',
      metaDescription:
        'Cuánto presupuesto necesitas en Facebook e Instagram Ads: mínimos de Meta, fase de aprendizaje, cómo calcularlo y cómo repartirlo.',
      title: '¿Cuánto invertir en Facebook Ads e Instagram Ads?',
      summary:
        'En Facebook e Instagram Ads tú fijas el presupuesto: Meta solo exige un mínimo diario pequeño, que depende de la moneda y del objetivo. Lo que de verdad marca el presupuesto útil es la fase de aprendizaje: un conjunto de anuncios se estabiliza cuando consigue unas 50 conversiones en 7 días. Como referencia, unos 300 € al mes suelen bastar para empezar con una sola campaña bien enfocada y aprender qué funciona.',
      sections: [
        {
          title: 'Cómo funciona el presupuesto en Meta',
          bullets: [
            'Diario o total: el diario se reparte cada día; el total, a lo largo de las fechas de la campaña.',
            'A nivel de campaña (Meta lo reparte entre los conjuntos de anuncios) o a nivel de cada conjunto.',
            'En la mayoría de objetivos pagas por impresiones; el coste por resultado depende de la competencia, la audiencia y la calidad del anuncio.',
          ],
        },
        {
          title: 'La fase de aprendizaje marca el presupuesto útil',
          paragraphs: [
            'Después de lanzar un conjunto de anuncios, o tras un cambio importante, Meta entra en fase de aprendizaje. Sale de ella cuando el conjunto consigue alrededor de 50 eventos de optimización en 7 días. Mientras tanto, los resultados son menos estables y suelen ser más caros.',
          ],
          table: {
            headers: ['Fórmula orientativa', 'Ejemplo ilustrativo'],
            rows: [
              ['Presupuesto semanal para aprender = coste por resultado × 50', '10 € por contacto × 50 = 500 € a la semana'],
              ['Presupuesto diario = presupuesto semanal ÷ 7', '500 € ÷ 7 ≈ 71 € al día'],
            ],
          },
          after: [
            'Con menos presupuesto la campaña funciona, pero tarda más en estabilizarse. En ese caso, concentra la inversión en una sola campaña y un solo conjunto de anuncios, u optimiza hacia un evento más frecuente (por ejemplo, contactos en lugar de ventas).',
          ],
        },
        {
          title: 'Cómo calcular tu presupuesto mensual',
          paragraphs: [
            'Parte de tu objetivo y del coste por resultado que puedes permitirte: presupuesto mensual = coste por resultado × resultados deseados al mes. Ese coste solo lo conocerás con certeza tras las primeras semanas; al principio, usa una estimación prudente y ajústala con datos reales.',
          ],
        },
        {
          title: 'Cómo repartirlo',
          bullets: [
            'Empieza con una sola campaña y un objetivo claro: ventas o contactos.',
            'Reserva una parte, como orientación entre un 10 % y un 20 %, para retargeting de visitantes y de personas que interactuaron con tu marca.',
            'Prueba varias creatividades dentro del mismo conjunto antes de multiplicar audiencias.',
            'Sube el presupuesto de forma gradual en lo que funciona: los cambios bruscos pueden reiniciar el aprendizaje.',
          ],
          after: [
            'Si dudas entre plataformas, lee [Google Ads o Facebook Ads: cuál elegir](page:guide-google-vs-facebook). Y si prefieres delegarlo, me encargo de tu [publicidad en Facebook e Instagram](page:facebook-ads) con tarifa fija y sin permanencia.',
          ],
        },
      ],
      faq: [
        {
          q: '¿Cuál es el presupuesto mínimo de Facebook Ads?',
          a: 'Meta fija un mínimo diario pequeño que varía según la moneda y el objetivo de la campaña. Técnicamente puedes empezar con muy poco, pero con presupuestos mínimos la campaña tarda mucho en aprender.',
        },
        {
          q: '¿Es mejor un presupuesto diario o total?',
          a: 'El diario es más fácil de controlar en campañas continuas; el total sirve para promociones con fechas cerradas. Lo importante es no cambiarlo cada día.',
        },
        {
          q: '¿Cuánto tarda Facebook Ads en dar resultados?',
          a: 'Las primeras señales suelen verse en 1 o 2 semanas, al terminar el aprendizaje; para resultados consolidados, cuenta al menos 3 meses de pruebas y optimización.',
        },
      ],
    },
    en: {
      metaTitle: 'How Much to Spend on Facebook Ads in 2026? | Admastr',
      metaDescription:
        'How much budget you need for Facebook and Instagram Ads: Meta’s minimums, the learning phase, how to calculate it and how to split it.',
      title: 'How much should you spend on Facebook and Instagram Ads?',
      summary:
        'With Facebook and Instagram Ads you set the budget: Meta only requires a small daily minimum, which depends on currency and objective. What really determines a useful budget is the learning phase: an ad set stabilises once it gets around 50 conversions in 7 days. As a guide, around €300 per month is usually enough to start with one well-focused campaign and learn what works.',
      sections: [
        {
          title: 'How budgets work in Meta',
          bullets: [
            'Daily or lifetime: a daily budget is spent each day; a lifetime budget across the campaign dates.',
            'At campaign level (Meta splits it across ad sets) or for each ad set.',
            'For most objectives you pay for impressions; cost per result depends on competition, audience and ad quality.',
          ],
        },
        {
          title: 'The learning phase sets the useful budget',
          paragraphs: [
            'After you launch an ad set, or after a significant edit, Meta enters the learning phase. It exits once the ad set gets around 50 optimisation events within 7 days. Until then, results are less stable and usually more expensive.',
          ],
          table: {
            headers: ['Rule-of-thumb formula', 'Illustrative example'],
            rows: [
              ['Weekly budget to learn = cost per result × 50', '€10 per lead × 50 = €500 per week'],
              ['Daily budget = weekly budget ÷ 7', '€500 ÷ 7 ≈ €71 per day'],
            ],
          },
          after: [
            'With less budget the campaign still works, but takes longer to stabilise. In that case, concentrate spend in one campaign and one ad set, or optimise for a more frequent event (for example, leads instead of sales).',
          ],
        },
        {
          title: 'How to calculate your monthly budget',
          paragraphs: [
            'Start from your goal and the cost per result you can afford: monthly budget = cost per result × results wanted per month. You will only know that cost for sure after the first few weeks; start with a cautious estimate and adjust it with real data.',
          ],
        },
        {
          title: 'How to split it',
          bullets: [
            'Start with one campaign and one clear goal: sales or leads.',
            'Set aside a share, as a guide between 10% and 20%, for retargeting visitors and people who engaged with your brand.',
            'Test several creatives within the same ad set before multiplying audiences.',
            'Increase budget gradually on what works: sudden changes can reset learning.',
          ],
          after: [
            'If you are torn between platforms, read [Google Ads vs Facebook Ads](page:guide-google-vs-facebook). And if you would rather hand it over, I run your [Facebook and Instagram advertising](page:facebook-ads) on a flat fee with no long-term contract.',
          ],
        },
      ],
      faq: [
        {
          q: 'What is the minimum budget for Facebook Ads?',
          a: 'Meta sets a small daily minimum that varies with currency and campaign objective. Technically you can start with very little, but with minimal budgets campaigns take a long time to learn.',
        },
        {
          q: 'Is a daily or a lifetime budget better?',
          a: 'A daily budget is easier to control for always-on campaigns; a lifetime budget suits promotions with fixed dates. What matters is not changing it every day.',
        },
        {
          q: 'How long does Facebook Ads take to deliver results?',
          a: 'First signals usually appear in 1 or 2 weeks, once learning ends; for consolidated results, allow at least 3 months of testing and optimisation.',
        },
      ],
    },
    fr: {
      metaTitle: 'Quel budget pour Facebook Ads en 2026 ? | Admastr',
      metaDescription:
        'Quel budget prévoir pour Facebook et Instagram Ads : minimums de Meta, phase d’apprentissage, comment le calculer et le répartir.',
      title: 'Quel budget investir dans Facebook Ads et Instagram Ads ?',
      summary:
        'Sur Facebook et Instagram Ads, c’est vous qui fixez le budget : Meta impose seulement un petit minimum quotidien, qui dépend de la devise et de l’objectif. Ce qui détermine vraiment un budget utile, c’est la phase d’apprentissage : un ensemble de publicités se stabilise quand il obtient environ 50 conversions en 7 jours. À titre indicatif, environ 300 € par mois suffisent généralement pour démarrer avec une seule campagne bien ciblée et apprendre ce qui fonctionne.',
      sections: [
        {
          title: 'Comment fonctionne le budget chez Meta',
          bullets: [
            'Quotidien ou global : le budget quotidien est dépensé chaque jour ; le budget global, sur les dates de la campagne.',
            'Au niveau de la campagne (Meta le répartit entre les ensembles de publicités) ou de chaque ensemble.',
            'Pour la plupart des objectifs, vous payez à l’impression ; le coût par résultat dépend de la concurrence, de l’audience et de la qualité de la publicité.',
          ],
        },
        {
          title: 'La phase d’apprentissage fixe le budget utile',
          paragraphs: [
            'Après le lancement d’un ensemble de publicités, ou après une modification importante, Meta entre en phase d’apprentissage. Il en sort quand l’ensemble obtient environ 50 événements d’optimisation en 7 jours. En attendant, les résultats sont moins stables et souvent plus chers.',
          ],
          table: {
            headers: ['Formule indicative', 'Exemple illustratif'],
            rows: [
              ['Budget hebdomadaire d’apprentissage = coût par résultat × 50', '10 € par contact × 50 = 500 € par semaine'],
              ['Budget quotidien = budget hebdomadaire ÷ 7', '500 € ÷ 7 ≈ 71 € par jour'],
            ],
          },
          after: [
            'Avec moins de budget, la campagne fonctionne, mais met plus de temps à se stabiliser. Dans ce cas, concentrez l’investissement sur une seule campagne et un seul ensemble de publicités, ou optimisez pour un événement plus fréquent (par exemple des contacts plutôt que des ventes).',
          ],
        },
        {
          title: 'Comment calculer votre budget mensuel',
          paragraphs: [
            'Partez de votre objectif et du coût par résultat que vous pouvez vous permettre : budget mensuel = coût par résultat × résultats souhaités par mois. Vous ne connaîtrez ce coût avec certitude qu’après les premières semaines ; commencez par une estimation prudente et ajustez-la avec les données réelles.',
          ],
        },
        {
          title: 'Comment le répartir',
          bullets: [
            'Commencez par une seule campagne avec un objectif clair : ventes ou contacts.',
            'Réservez une part, à titre indicatif entre 10 % et 20 %, au retargeting des visiteurs et des personnes ayant interagi avec votre marque.',
            'Testez plusieurs créations dans le même ensemble avant de multiplier les audiences.',
            'Augmentez progressivement le budget sur ce qui fonctionne : les changements brusques peuvent relancer l’apprentissage.',
          ],
          after: [
            'Si vous hésitez entre les plateformes, lisez [Google Ads ou Facebook Ads : lequel choisir](page:guide-google-vs-facebook). Et si vous préférez déléguer, je gère votre [publicité sur Facebook et Instagram](page:facebook-ads) au forfait fixe, sans engagement.',
          ],
        },
      ],
      faq: [
        {
          q: 'Quel est le budget minimum pour Facebook Ads ?',
          a: 'Meta fixe un petit minimum quotidien qui varie selon la devise et l’objectif de la campagne. Techniquement, vous pouvez démarrer avec très peu, mais avec un budget minimal la campagne apprend très lentement.',
        },
        {
          q: 'Vaut-il mieux un budget quotidien ou global ?',
          a: 'Le budget quotidien est plus facile à piloter pour des campagnes permanentes ; le budget global convient aux promotions à dates fixes. L’important est de ne pas le modifier tous les jours.',
        },
        {
          q: 'En combien de temps Facebook Ads donne-t-il des résultats ?',
          a: 'Les premiers signaux apparaissent généralement en 1 ou 2 semaines, à la fin de l’apprentissage ; pour des résultats consolidés, comptez au moins 3 mois de tests et d’optimisation.',
        },
      ],
    },
  },

  'guide-performance-max': {
    es: {
      metaTitle: 'Performance Max: cuándo usarla y cuándo no | Admastr',
      metaDescription:
        'Qué es Performance Max en Google Ads, cuándo funciona mejor que la búsqueda, cuándo evitarla y cómo configurarla sin perder el control.',
      title: 'Performance Max: cuándo usarla y cuándo no',
      summary:
        'Performance Max es un tipo de campaña de Google Ads que, con un único presupuesto, muestra anuncios en todos los canales de Google (Búsqueda, Shopping, YouTube, Display, Gmail, Discover y Maps) y decide automáticamente dónde y a quién. Suele funcionar bien con un seguimiento de conversiones fiable, un volumen razonable de conversiones y buenos recursos creativos, sobre todo en tiendas online. Conviene evitarla, o no usarla sola, si tienes poco presupuesto, pocas conversiones o necesitas controlar exactamente por qué búsquedas apareces.',
      sections: [
        {
          title: 'Cómo funciona',
          bullets: [
            'Tú aportas objetivos de conversión, presupuesto, recursos (textos, imágenes, vídeos) y señales de audiencia.',
            'Google combina los recursos en anuncios para cada canal y decide pujas y ubicaciones en tiempo real.',
            'Las señales de audiencia son sugerencias de partida, no una segmentación cerrada: Google puede mostrar los anuncios a otras personas si cree que convertirán.',
          ],
        },
        {
          title: 'Cuándo suele funcionar bien',
          bullets: [
            'Tiendas online con un feed de productos en Merchant Center.',
            'Cuentas con seguimiento de conversiones fiable y, a ser posible, con valor de conversión.',
            'Volumen suficiente de conversiones para que el algoritmo aprenda; como orientación práctica, varias decenas al mes.',
            'Buenos recursos: imágenes, vídeo y textos de calidad.',
          ],
        },
        {
          title: 'Cuándo es mejor evitarla (o no usarla sola)',
          bullets: [
            'Presupuestos pequeños: el gasto se reparte entre muchos canales y aprende despacio.',
            'Pocas conversiones o medición dudosa: optimizará hacia señales pobres.',
            'Servicios locales o B2B en los que necesitas controlar con precisión las búsquedas.',
            'Cuando tu campaña de búsqueda de marca ya capta casi todo: Performance Max puede atribuirse ventas que llegarían igualmente.',
          ],
        },
        {
          title: 'Performance Max frente a campañas de búsqueda',
          table: {
            headers: ['', 'Performance Max', 'Búsqueda'],
            rows: [
              ['Canales', 'Todos los de Google', 'Resultados de búsqueda (y socios de búsqueda si los activas)'],
              ['Control de palabras clave', 'Limitado: negativas a nivel de campaña y exclusiones de marca', 'Total: palabras clave, concordancias y negativas'],
              ['Informes', 'Menos detallados, aunque Google ha añadido datos por canal y de términos de búsqueda', 'Completos'],
              ['Mejor para', 'E-commerce y cuentas con muchas conversiones', 'Servicios, B2B y presupuestos ajustados'],
            ],
          },
        },
        {
          title: 'Cómo configurarla sin perder el control',
          numbered: [
            'Asegura primero el [seguimiento de conversiones en Google Ads](page:guide-conversion-tracking).',
            'Excluye tu marca si ya tienes una campaña de búsqueda de marca, para no pagar por clientes que ya te buscan.',
            'Añade palabras clave negativas a nivel de campaña para las búsquedas irrelevantes.',
            'Separa grupos de recursos por categoría de producto o servicio, con textos e imágenes específicos.',
            'Revisa cada semana los informes de canales, términos de búsqueda y recursos, y desactiva la expansión de URL final si quieres controlar las páginas de destino.',
          ],
          after: ['Si no tienes claro si Performance Max encaja en tu cuenta, lo vemos juntos como parte de la [gestión profesional de Google Ads](page:google-ads).'],
        },
      ],
      faq: [
        {
          q: '¿Performance Max sustituye a las campañas de búsqueda?',
          a: 'No necesariamente. En muchas cuentas conviven: búsqueda para las palabras clave más importantes y de marca, y Performance Max para ampliar el alcance. Si una búsqueda coincide exactamente con una palabra clave de una campaña de búsqueda, Google da prioridad a esa campaña.',
        },
        {
          q: '¿Cuánto presupuesto necesita Performance Max?',
          a: 'El suficiente para conseguir conversiones con regularidad, según tu coste por conversión. Con presupuestos muy bajos suele aprender despacio y es mejor empezar por campañas de búsqueda.',
        },
        {
          q: '¿Puedo ver por qué búsquedas aparece Performance Max?',
          a: 'En parte: Google ofrece informes de términos y categorías de búsqueda y de rendimiento por canal, aunque con menos detalle que una campaña de búsqueda.',
        },
      ],
    },
    en: {
      metaTitle: 'Performance Max: When to Use It and When Not | Admastr',
      metaDescription:
        'What Performance Max is in Google Ads, when it beats Search, when to avoid it and how to set it up without losing control.',
      title: 'Performance Max: when to use it and when not',
      summary:
        'Performance Max is a Google Ads campaign type that, from a single budget, shows ads across all Google channels (Search, Shopping, YouTube, Display, Gmail, Discover and Maps) and automatically decides where and to whom. It usually works well with reliable conversion tracking, a reasonable volume of conversions and good creative assets, especially for online shops. Avoid it, or don’t run it alone, if you have a small budget, few conversions or need precise control over which searches you appear for.',
      sections: [
        {
          title: 'How it works',
          bullets: [
            'You provide conversion goals, budget, assets (text, images, videos) and audience signals.',
            'Google combines the assets into ads for each channel and decides bids and placements in real time.',
            'Audience signals are starting suggestions, not strict targeting: Google may show ads to other people if it expects them to convert.',
          ],
        },
        {
          title: 'When it tends to work well',
          bullets: [
            'Online shops with a product feed in Merchant Center.',
            'Accounts with reliable conversion tracking and, ideally, conversion values.',
            'Enough conversions for the algorithm to learn; as a practical guide, several dozen a month.',
            'Good assets: quality images, video and copy.',
          ],
        },
        {
          title: 'When to avoid it (or not run it alone)',
          bullets: [
            'Small budgets: spend is spread across many channels and learning is slow.',
            'Few conversions or doubtful tracking: it will optimise towards weak signals.',
            'Local services or B2B where you need precise control over searches.',
            'When your brand Search campaign already captures almost everything: Performance Max may take credit for sales that would have happened anyway.',
          ],
        },
        {
          title: 'Performance Max vs Search campaigns',
          table: {
            headers: ['', 'Performance Max', 'Search'],
            rows: [
              ['Channels', 'All Google channels', 'Search results (and search partners if enabled)'],
              ['Keyword control', 'Limited: campaign-level negatives and brand exclusions', 'Full: keywords, match types and negatives'],
              ['Reporting', 'Less detailed, though Google has added channel and search term data', 'Complete'],
              ['Best for', 'E-commerce and accounts with many conversions', 'Services, B2B and tight budgets'],
            ],
          },
        },
        {
          title: 'How to set it up without losing control',
          numbered: [
            'First make sure your [Google Ads conversion tracking](page:guide-conversion-tracking) is reliable.',
            'Exclude your brand if you already run a brand Search campaign, so you don’t pay for customers already looking for you.',
            'Add campaign-level negative keywords for irrelevant searches.',
            'Split asset groups by product or service category, with specific copy and images.',
            'Review channel, search term and asset reports every week, and turn off final URL expansion if you want to control landing pages.',
          ],
          after: ['If you are not sure whether Performance Max fits your account, we can review it together as part of [professional Google Ads management](page:google-ads).'],
        },
      ],
      faq: [
        {
          q: 'Does Performance Max replace Search campaigns?',
          a: 'Not necessarily. In many accounts they coexist: Search for the most important and brand keywords, Performance Max to extend reach. When a search exactly matches a keyword in a Search campaign, Google gives that campaign priority.',
        },
        {
          q: 'How much budget does Performance Max need?',
          a: 'Enough to get conversions regularly, given your cost per conversion. With very small budgets it tends to learn slowly, and starting with Search campaigns is usually better.',
        },
        {
          q: 'Can I see which searches Performance Max shows for?',
          a: 'Partly: Google provides search term and search category reports and channel performance data, though with less detail than a Search campaign.',
        },
      ],
    },
    fr: {
      metaTitle: 'Performance Max : quand l’utiliser et quand l’éviter | Admastr',
      metaDescription:
        'Ce qu’est Performance Max dans Google Ads, quand elle fait mieux que le Search, quand l’éviter et comment la paramétrer sans perdre le contrôle.',
      title: 'Performance Max : quand l’utiliser et quand l’éviter',
      summary:
        'Performance Max est un type de campagne Google Ads qui, avec un budget unique, diffuse des annonces sur tous les canaux de Google (Recherche, Shopping, YouTube, Display, Gmail, Discover et Maps) et décide automatiquement où et auprès de qui. Elle fonctionne généralement bien avec un suivi des conversions fiable, un volume raisonnable de conversions et de bons éléments créatifs, surtout pour les boutiques en ligne. Mieux vaut l’éviter, ou ne pas l’utiliser seule, si vous avez un petit budget, peu de conversions ou besoin de contrôler précisément les recherches sur lesquelles vous apparaissez.',
      sections: [
        {
          title: 'Comment elle fonctionne',
          bullets: [
            'Vous fournissez les objectifs de conversion, le budget, les éléments (textes, images, vidéos) et des signaux d’audience.',
            'Google combine les éléments en annonces pour chaque canal et décide des enchères et des emplacements en temps réel.',
            'Les signaux d’audience sont des suggestions de départ, pas un ciblage fermé : Google peut diffuser auprès d’autres personnes s’il pense qu’elles convertiront.',
          ],
        },
        {
          title: 'Quand elle fonctionne bien',
          bullets: [
            'Boutiques en ligne avec un flux de produits dans Merchant Center.',
            'Comptes avec un suivi des conversions fiable et, idéalement, des valeurs de conversion.',
            'Assez de conversions pour que l’algorithme apprenne ; à titre pratique, plusieurs dizaines par mois.',
            'De bons éléments : images, vidéo et textes de qualité.',
          ],
        },
        {
          title: 'Quand l’éviter (ou ne pas l’utiliser seule)',
          bullets: [
            'Petits budgets : la dépense est répartie sur de nombreux canaux et l’apprentissage est lent.',
            'Peu de conversions ou mesure douteuse : elle optimisera vers des signaux faibles.',
            'Services locaux ou B2B pour lesquels vous devez contrôler précisément les recherches.',
            'Quand votre campagne Search sur la marque capte déjà presque tout : Performance Max peut s’attribuer des ventes qui seraient arrivées de toute façon.',
          ],
        },
        {
          title: 'Performance Max ou campagnes sur le Réseau de Recherche',
          table: {
            headers: ['', 'Performance Max', 'Réseau de Recherche'],
            rows: [
              ['Canaux', 'Tous les canaux Google', 'Résultats de recherche (et partenaires du Réseau de Recherche si activés)'],
              ['Contrôle des mots-clés', 'Limité : mots-clés négatifs au niveau de la campagne et exclusions de marque', 'Total : mots-clés, correspondances et négatifs'],
              ['Rapports', 'Moins détaillés, même si Google a ajouté des données par canal et sur les termes de recherche', 'Complets'],
              ['Idéal pour', 'E-commerce et comptes avec beaucoup de conversions', 'Services, B2B et budgets serrés'],
            ],
          },
        },
        {
          title: 'Comment la paramétrer sans perdre le contrôle',
          numbered: [
            'Assurez d’abord un [suivi des conversions Google Ads](page:guide-conversion-tracking) fiable.',
            'Excluez votre marque si vous avez déjà une campagne Search sur la marque, pour ne pas payer des clients qui vous cherchent déjà.',
            'Ajoutez des mots-clés négatifs au niveau de la campagne pour les recherches hors sujet.',
            'Séparez les groupes d’éléments par catégorie de produits ou de services, avec des textes et images spécifiques.',
            'Analysez chaque semaine les rapports par canal, termes de recherche et éléments, et désactivez l’extension de l’URL finale si vous voulez maîtriser les pages de destination.',
          ],
          after: ['Si vous ne savez pas si Performance Max convient à votre compte, nous pouvons l’étudier ensemble dans le cadre d’une [gestion professionnelle de Google Ads](page:google-ads).'],
        },
      ],
      faq: [
        {
          q: 'Performance Max remplace-t-elle les campagnes sur le Réseau de Recherche ?',
          a: 'Pas forcément. Dans beaucoup de comptes, elles cohabitent : le Search pour les mots-clés les plus importants et la marque, Performance Max pour élargir la portée. Quand une recherche correspond exactement à un mot-clé d’une campagne Search, Google donne la priorité à cette campagne.',
        },
        {
          q: 'Quel budget faut-il pour Performance Max ?',
          a: 'Assez pour obtenir des conversions régulièrement, compte tenu de votre coût par conversion. Avec un très petit budget, elle apprend lentement et il vaut mieux commencer par le Search.',
        },
        {
          q: 'Puis-je voir sur quelles recherches Performance Max apparaît ?',
          a: 'En partie : Google fournit des rapports sur les termes et catégories de recherche et des données par canal, mais avec moins de détail qu’une campagne Search.',
        },
      ],
    },
  },

  'guide-google-ads-luxembourg': {
    es: {
      metaTitle: 'Google Ads en Luxemburgo: guía para negocios locales | Admastr',
      metaDescription:
        'Cómo anunciarse con Google Ads en Luxemburgo: idiomas, zona geográfica, Gran Región, presupuesto y Perfil de Empresa de Google.',
      title: 'Google Ads para negocios locales en Luxemburgo',
      summary:
        'Anunciarse en Luxemburgo con Google Ads tiene tres particularidades: es un mercado pequeño (menos búsquedas que en países grandes), multilingüe (se busca en francés, alemán, inglés y otros idiomas) y abierto a la Gran Región, desde donde llegan cada día muchos trabajadores fronterizos. La clave es separar campañas por idioma, definir bien la zona geográfica y medir cada contacto, porque con pocos clics cada error cuesta más.',
      sections: [
        {
          title: 'Un mercado pequeño y multilingüe',
          paragraphs: [
            'Luxemburgo tiene tres lenguas oficiales (luxemburgués, francés y alemán), y el inglés y el portugués están muy presentes en el día a día. Una misma necesidad se busca en varios idiomas y el volumen de cada búsqueda es pequeño. Por eso conviene usar el Planificador de palabras clave con la ubicación Luxemburgo y comparar el volumen en cada idioma antes de decidir dónde invertir.',
          ],
        },
        {
          title: 'Idiomas: una campaña por idioma',
          bullets: [
            'Crea campañas o grupos de anuncios separados por idioma, con palabras clave y anuncios escritos en ese idioma.',
            'Configura la segmentación por idioma de forma coherente: Google la combina con otras señales para saber qué idiomas entiende cada usuario.',
            'Envía cada idioma a una página de destino en ese mismo idioma.',
            'Empieza por los idiomas de tus clientes reales: en muchos sectores, francés y alemán; para expatriados y empresas internacionales, inglés.',
          ],
        },
        {
          title: 'Zona geográfica: Luxemburgo y la Gran Región',
          paragraphs: ['Muchas personas que trabajan en Luxemburgo viven en Francia, Bélgica o Alemania y buscan desde allí. Decide si tu servicio también les interesa.'],
          bullets: [
            'Si solo atiendes en Luxemburgo, segmenta el país o un radio alrededor de tu negocio con la opción «presencia» (personas que están en la zona).',
            'Si das servicio a fronterizos, añade las zonas próximas (Thionville, Metz, Arlon, Tréveris) como ubicaciones separadas para ver sus resultados por separado.',
            'Ajusta los horarios a cuando realmente puedes atender.',
          ],
        },
        {
          title: 'Presupuesto y medición en un mercado pequeño',
          paragraphs: [
            'Con menos búsquedas, cada clic cuenta más. Mide todos los contactos (formularios, llamadas, WhatsApp) desde el primer día y no repartas un presupuesto pequeño entre demasiadas campañas: concéntralo en los servicios e idiomas que más venden. Para estimarlo, usa la [calculadora de presupuesto de Google Ads](page:calculator).',
          ],
        },
        {
          title: 'Complétalo con tu Perfil de Empresa de Google',
          paragraphs: [
            'En las búsquedas locales («cerca de mí», «en Luxemburgo»), tu Perfil de Empresa de Google pesa mucho. Vincúlalo a Google Ads para mostrar tu dirección en los anuncios y pide reseñas a tus clientes.',
            'Desde Dippach puedo ayudarte con campañas para Luxemburgo y la Gran Región en francés, inglés y español. Si buscas un [consultor de Google Ads en Luxemburgo](page:luxembourg), la primera consulta es gratuita.',
          ],
        },
      ],
      faq: [
        {
          q: '¿En qué idioma conviene anunciarse en Luxemburgo?',
          a: 'En el idioma en que buscan tus clientes. En muchos sectores el francés suele ser el más usado, seguido del alemán; para expatriados y empresas internacionales, el inglés. Si puedes, prueba varios y compara el coste por contacto.',
        },
        {
          q: '¿Es caro Google Ads en Luxemburgo?',
          a: 'Depende del sector y del idioma, porque el coste por clic se decide en una subasta. Compruébalo en el Planificador de palabras clave con la ubicación Luxemburgo antes de fijar el presupuesto.',
        },
        {
          q: '¿Puedo anunciarme en Luxemburgo y en Francia con la misma campaña?',
          a: 'Puedes, pero es mejor separarlas: los idiomas, los precios y la competencia cambian, y con campañas separadas controlas el presupuesto de cada mercado.',
        },
      ],
    },
    en: {
      metaTitle: 'Google Ads in Luxembourg: Local Business Guide | Admastr',
      metaDescription:
        'How to advertise with Google Ads in Luxembourg: languages, location targeting, the Greater Region, budget and your Google Business Profile.',
      title: 'Google Ads for local businesses in Luxembourg',
      summary:
        'Advertising in Luxembourg with Google Ads has three particularities: it is a small market (fewer searches than in large countries), multilingual (people search in French, German, English and other languages) and open to the Greater Region, from where many cross-border workers arrive every day. The key is to split campaigns by language, define the location carefully and track every lead, because with few clicks every mistake costs more.',
      sections: [
        {
          title: 'A small, multilingual market',
          paragraphs: [
            'Luxembourg has three official languages (Luxembourgish, French and German), and English and Portuguese are widely used day to day. The same need is searched in several languages and each search has a small volume. That is why it pays to use Keyword Planner with Luxembourg as the location and compare volume in each language before deciding where to invest.',
          ],
        },
        {
          title: 'Languages: one campaign per language',
          bullets: [
            'Create separate campaigns or ad groups per language, with keywords and ads written in that language.',
            'Set language targeting consistently: Google combines it with other signals to work out which languages each user understands.',
            'Send each language to a landing page in the same language.',
            'Start with your real customers’ languages: in many sectors, French and German; for expats and international companies, English.',
          ],
        },
        {
          title: 'Location: Luxembourg and the Greater Region',
          paragraphs: ['Many people who work in Luxembourg live in France, Belgium or Germany and search from there. Decide whether your service is relevant to them too.'],
          bullets: [
            'If you only serve Luxembourg, target the country or a radius around your business with the “presence” option (people located in the area).',
            'If you serve cross-border workers, add nearby areas (Thionville, Metz, Arlon, Trier) as separate locations to see their results separately.',
            'Set ad schedules to when you can actually respond.',
          ],
        },
        {
          title: 'Budget and tracking in a small market',
          paragraphs: [
            'With fewer searches, every click counts more. Track every lead (forms, calls, WhatsApp) from day one and don’t spread a small budget across too many campaigns: focus it on the services and languages that sell best. To estimate it, use the [Google Ads budget calculator](page:calculator).',
          ],
        },
        {
          title: 'Complete it with your Google Business Profile',
          paragraphs: [
            'For local searches (“near me”, “in Luxembourg”), your Google Business Profile carries a lot of weight. Link it to Google Ads to show your address in ads, and ask customers for reviews.',
            'From Dippach I can help with campaigns for Luxembourg and the Greater Region in French, English and Spanish. If you are looking for a [Google Ads consultant in Luxembourg](page:luxembourg), the first consultation is free.',
          ],
        },
      ],
      faq: [
        {
          q: 'Which language should I advertise in, in Luxembourg?',
          a: 'The language your customers search in. In many sectors French tends to be the most used, followed by German; for expats and international companies, English. If you can, test several and compare cost per lead.',
        },
        {
          q: 'Is Google Ads expensive in Luxembourg?',
          a: 'It depends on the sector and the language, because cost per click is set in an auction. Check it in Keyword Planner with Luxembourg as the location before setting your budget.',
        },
        {
          q: 'Can I advertise in Luxembourg and France with the same campaign?',
          a: 'You can, but it is better to separate them: languages, prices and competition differ, and separate campaigns let you control each market’s budget.',
        },
      ],
    },
    fr: {
      metaTitle: 'Google Ads au Luxembourg : guide pour les entreprises | Admastr',
      metaDescription:
        'Faire de la publicité Google Ads au Luxembourg : langues, ciblage géographique, Grande Région, budget et fiche d’établissement Google.',
      title: 'Google Ads pour les entreprises locales au Luxembourg',
      summary:
        'La publicité Google Ads au Luxembourg présente trois particularités : c’est un petit marché (moins de recherches que dans les grands pays), multilingue (on y cherche en français, en allemand, en anglais et dans d’autres langues) et ouvert sur la Grande Région, d’où arrivent chaque jour de nombreux frontaliers. La clé : séparer les campagnes par langue, bien définir la zone géographique et mesurer chaque contact, car avec peu de clics chaque erreur coûte plus cher.',
      sections: [
        {
          title: 'Un petit marché multilingue',
          paragraphs: [
            'Le Luxembourg compte trois langues officielles (luxembourgeois, français et allemand), et l’anglais et le portugais sont très présents au quotidien. Un même besoin se recherche dans plusieurs langues et chaque requête a un petit volume. Il est donc utile de consulter l’Outil de planification des mots clés avec le Luxembourg comme zone et de comparer le volume dans chaque langue avant de décider où investir.',
          ],
        },
        {
          title: 'Langues : une campagne par langue',
          bullets: [
            'Créez des campagnes ou des groupes d’annonces séparés par langue, avec des mots-clés et des annonces rédigés dans cette langue.',
            'Paramétrez le ciblage linguistique de façon cohérente : Google le combine avec d’autres signaux pour savoir quelles langues comprend chaque internaute.',
            'Envoyez chaque langue vers une page de destination dans la même langue.',
            'Commencez par les langues de vos clients réels : dans beaucoup de secteurs, le français et l’allemand ; pour les expatriés et les entreprises internationales, l’anglais.',
          ],
        },
        {
          title: 'Zone géographique : Luxembourg et Grande Région',
          paragraphs: ['Beaucoup de personnes qui travaillent au Luxembourg vivent en France, en Belgique ou en Allemagne et font leurs recherches depuis chez elles. Décidez si votre service les concerne aussi.'],
          bullets: [
            'Si vous ne servez que le Luxembourg, ciblez le pays ou un rayon autour de votre entreprise avec l’option « présence » (personnes situées dans la zone).',
            'Si vous servez les frontaliers, ajoutez les zones proches (Thionville, Metz, Arlon, Trèves) comme zones séparées pour suivre leurs résultats à part.',
            'Calez la diffusion sur les horaires où vous pouvez réellement répondre.',
          ],
        },
        {
          title: 'Budget et mesure sur un petit marché',
          paragraphs: [
            'Avec moins de recherches, chaque clic compte davantage. Mesurez tous les contacts (formulaires, appels, WhatsApp) dès le premier jour et ne dispersez pas un petit budget sur trop de campagnes : concentrez-le sur les services et les langues qui vendent le mieux. Pour l’estimer, utilisez le [calculateur de budget Google Ads](page:calculator).',
          ],
        },
        {
          title: 'Complétez avec votre fiche d’établissement Google',
          paragraphs: [
            'Pour les recherches locales (« près de chez moi », « au Luxembourg »), votre fiche d’établissement Google pèse lourd. Associez-la à Google Ads pour afficher votre adresse dans les annonces, et demandez des avis à vos clients.',
            'Depuis Dippach, je peux vous accompagner sur des campagnes pour le Luxembourg et la Grande Région, en français, en anglais et en espagnol. Si vous cherchez un [consultant Google Ads au Luxembourg](page:luxembourg), la première consultation est gratuite.',
          ],
        },
      ],
      faq: [
        {
          q: 'Dans quelle langue faire de la publicité au Luxembourg ?',
          a: 'Dans la langue dans laquelle vos clients recherchent. Dans beaucoup de secteurs, le français est souvent le plus utilisé, suivi de l’allemand ; pour les expatriés et les entreprises internationales, l’anglais. Si possible, testez-en plusieurs et comparez le coût par contact.',
        },
        {
          q: 'Google Ads est-il cher au Luxembourg ?',
          a: 'Cela dépend du secteur et de la langue, car le coût par clic se fixe aux enchères. Vérifiez-le dans l’Outil de planification des mots clés avec le Luxembourg comme zone avant de fixer votre budget.',
        },
        {
          q: 'Puis-je cibler le Luxembourg et la France avec la même campagne ?',
          a: 'C’est possible, mais mieux vaut les séparer : les langues, les prix et la concurrence diffèrent, et des campagnes séparées permettent de piloter le budget de chaque marché.',
        },
      ],
    },
  },
  'guide-meta-agency-vs-freelance': {
    en: {
      metaTitle: 'Facebook Ads Agency vs Freelancer: How to Choose | Admastr',
      metaDescription:
        'Facebook Ads agency or freelancer? Creatives, asset ownership, pixel and tracking, pricing and a decision scorecard to choose well for Meta Ads.',
      title: 'Facebook Ads agency vs freelancer: which one should you hire?',
      summary:
        'For Facebook and Instagram Ads, the deciding factor is usually creative production. A freelance Meta Ads consultant is the better fit when you need strategy, audiences, tracking and optimisation, and you can supply photos and videos of your business (or the freelancer works with a designer). An agency is the better fit when you need a constant flow of new visuals and videos, several markets at once or a large budget. Whatever you choose, make sure your Business Manager, ad account, page, pixel and audiences stay in your name.',
      sections: [
        {
          title: 'Why Meta Ads is a different decision from Google Ads',
          paragraphs: [
            'On Google, people are searching and the keyword does much of the work. On Facebook and Instagram, nobody is searching: the ad itself has to stop the scroll. That makes images, videos and copy the main lever of results, and ads wear out quickly when the same audience sees them again and again. So the question is not only who manages the campaigns, but who produces enough good creatives. If you are hiring for Google instead, read [Google Ads agency vs freelancer](page:guide-agency-vs-freelance).',
          ],
        },
        {
          title: 'The short version',
          table: {
            headers: ['', 'Freelance Meta Ads consultant', 'Agency'],
            rows: [
              ['Who manages your ads', 'The specialist you talk to', 'Often a junior media buyer supervised by an account lead'],
              ['Creatives', 'From your material, templates or a partner designer', 'In-house designers, video and sometimes UGC creators'],
              ['Pricing', 'Usually a flat monthly fee, creatives quoted separately', 'Flat fee, percentage of spend, plus creative packages'],
              ['Speed of tests', 'Fast decisions, limited production volume', 'More production capacity, slower approval loops'],
              ['Best for', 'Local businesses, services, small shops, lead generation', 'E-commerce at scale, many markets, brands needing constant content'],
            ],
          },
        },
        {
          title: 'Creatives: the factor that tips the balance',
          bullets: [
            'Meta needs several creatives per campaign to test: different images, videos, hooks and formats (feed, stories, reels).',
            'Creatives fatigue: when frequency rises, results usually drop and new ads are needed.',
            'Real content works well for local businesses: your team, your work, before/after photos, short customer testimonials filmed on a phone.',
            'An agency can produce volume; a freelancer can direct production and use your material, templates or a partner designer.',
          ],
          after: ['Before choosing, estimate how many new creatives you need per month and who will produce them. That answer often decides for you.'],
        },
        {
          title: 'Who should own your Meta assets',
          paragraphs: ['This is the most common problem when changing provider on Meta. Everything below should be created or owned in your Business Manager, with the provider added as a partner:'],
          bullets: [
            'Business Manager (Meta Business Suite) and the ad account, with your own payment method.',
            'Facebook page and Instagram account.',
            'Meta pixel, Conversions API setup and custom conversions.',
            'Custom and lookalike audiences built from your data.',
            'The ads, images and videos created for you, once they are paid for.',
          ],
        },
        {
          title: 'Tracking: pixel, Conversions API and attribution',
          paragraphs: [
            'Meta optimises towards the events it receives. A good provider sets up the pixel and the Conversions API, checks that leads or purchases are recorded once, and compares Meta’s figures with your real sales, because Meta’s attribution often credits more conversions than you see in your CRM. Ask how they will report this difference.',
          ],
        },
        {
          title: 'How each one charges',
          table: {
            headers: ['Model', 'How it works', 'What to watch'],
            rows: [
              ['Flat monthly fee', 'Fixed amount for strategy, setup, management and reporting', 'Check how many creatives are included, if any'],
              ['Percentage of ad spend', 'A share of what you spend on Meta', 'Income grows with spend, not with your profit'],
              ['Creative packages', 'A price per batch of images or videos', 'Ask for formats, number of variations and rights of use'],
              ['Hybrid', 'Base fee plus a percentage or creative packages', 'Get every component in writing'],
            ],
          },
          after: ['In every case, the ad budget should be charged to your own card in your own ad account, never resold through the provider.'],
        },
        {
          title: 'Advantages of a freelancer for Meta Ads',
          bullets: [
            'Direct contact with the person choosing audiences, budgets and creatives.',
            'Lower fees and quick decisions on what to test next.',
            'Strong fit for local businesses that can provide real photos and videos.',
            'Often combines Meta and Google Ads, so both channels follow the same strategy.',
          ],
        },
        {
          title: 'Disadvantages of a freelancer',
          bullets: [
            'Limited creative production unless working with partners or your own material.',
            'Continuity risk during holidays, unless there is a back-up plan.',
            'Fewer resources for large-scale video production or many languages at once.',
          ],
        },
        {
          title: 'Advantages and disadvantages of an agency',
          table: {
            headers: ['Advantages', 'Disadvantages'],
            rows: [
              ['In-house designers and video for a constant flow of creatives', 'Higher fees, especially with creative packages'],
              ['Team cover and processes', 'The person running the ads may be junior and may change'],
              ['Capacity for many markets and formats', 'Longer approval loops slow down testing'],
              ['Experience with large e-commerce budgets', 'Some agencies keep the Business Manager or pixel in their name'],
            ],
          },
        },
        {
          title: 'Three typical scenarios',
          table: {
            headers: ['Situation', 'Usually the better fit', 'Why'],
            rows: [
              ['Local service business wanting leads (renovation, removals, beauty, clinic)', 'Freelancer', 'Needs good targeting, lead forms and real photos more than heavy production'],
              ['Small online shop testing Meta for the first time', 'Freelancer', 'A few strong creatives and solid tracking matter more than volume'],
              ['Fast-growing e-commerce brand selling in several countries', 'Agency or freelancer with a creative studio', 'Needs many new videos every month and several languages'],
            ],
          },
        },
        {
          title: 'Decision scorecard',
          table: {
            headers: ['Question', 'Points to a freelancer', 'Points to an agency'],
            rows: [
              ['How many new creatives do you need per month?', 'A handful', 'Dozens'],
              ['Can you supply photos or videos of your business?', 'Yes', 'No'],
              ['How many markets and languages?', 'One or two', 'Many'],
              ['Is direct contact with the specialist important?', 'Very', 'Less'],
              ['Monthly ad budget', 'Small to medium', 'Large'],
            ],
          },
        },
        {
          title: 'Questions to ask before hiring',
          numbered: [
            'Will the Business Manager, ad account, pixel and audiences be in my name?',
            'Who will create the ads, how many per month, and who owns them?',
            'How will you set up and verify the pixel and the Conversions API?',
            'How do you report results, and how do you compare them with my real sales or leads?',
            'How do you charge, and are creatives included?',
            'Can you show me ads you have made for businesses like mine?',
          ],
        },
        {
          title: 'How to switch provider without losing your data',
          numbered: [
            'Check that you are an admin of the Business Manager, ad account, page and pixel.',
            'If anything belongs to the provider, ask for the transfer or for new assets in your name before giving notice.',
            'Download the ads and creatives you paid for.',
            'Add the new provider as a partner, then remove the previous one.',
            'Keep the same pixel and audiences so the learning history is not lost.',
          ],
        },
        {
          title: 'How I work',
          paragraphs: [
            'I work as a freelance consultant for [Facebook and Instagram Ads management](page:facebook-ads): I personally run every account on a flat monthly fee, everything stays in your Business Manager, and I design ads from your material or with partners when more production is needed. For businesses in Luxembourg, see my [Facebook Ads consultant in Luxembourg](page:luxembourg-meta) service. To plan spend, read [how much to invest in Facebook Ads](page:guide-facebook-ads-budget).',
          ],
        },
      ],
      faq: [
        { q: 'Is a freelancer enough for Facebook and Instagram Ads?', a: 'Yes for most small businesses, as long as there is a plan for creatives: your own photos and videos, templates, or a partner designer.' },
        { q: 'Who should pay Meta for the ads?', a: 'You, with your own payment method in your own ad account. The provider is only paid for their work.' },
        { q: 'How many creatives do I need?', a: 'Several per campaign to test at the start, and new ones regularly when results drop because the audience has seen them too often.' },
        { q: 'Can I keep my pixel and audiences if I change provider?', a: 'Yes, if they are in your Business Manager. If they are in the provider’s, ask for a transfer before ending the contract.' },
      ],
    },
    fr: {
      metaTitle: 'Agence ou freelance Facebook Ads ? Comment choisir | Admastr',
      metaDescription:
        'Agence ou freelance Facebook Ads ? Créations, propriété des actifs, pixel et suivi, tarifs et grille de décision pour bien choisir sur Meta.',
      title: 'Agence ou freelance Facebook Ads : qui choisir ?',
      summary:
        'Pour Facebook et Instagram Ads, le critère décisif est souvent la production de créations. Un consultant Meta Ads freelance convient quand vous avez besoin de stratégie, d’audiences, de suivi et d’optimisation, et que vous pouvez fournir des photos et vidéos de votre activité (ou qu’il travaille avec un graphiste). Une agence convient quand il faut un flux constant de nouveaux visuels et vidéos, plusieurs marchés ou un gros budget. Dans tous les cas, gardez à votre nom le Business Manager, le compte publicitaire, la page, le pixel et les audiences.',
      sections: [
        {
          title: 'Pourquoi Meta Ads est un choix différent de Google Ads',
          paragraphs: [
            'Sur Google, l’internaute cherche et le mot-clé fait une grande partie du travail. Sur Facebook et Instagram, personne ne cherche : la publicité doit arrêter le défilement. Images, vidéos et textes deviennent le principal levier, et les publicités s’usent vite quand la même audience les voit souvent. La question n’est donc pas seulement qui gère les campagnes, mais qui produit assez de bonnes créations. Si vous recrutez pour Google, lisez [agence ou freelance Google Ads](page:guide-agency-vs-freelance).',
          ],
        },
        {
          title: 'L’essentiel en un tableau',
          table: {
            headers: ['', 'Consultant Meta Ads freelance', 'Agence'],
            rows: [
              ['Qui gère vos publicités', 'Le spécialiste avec qui vous parlez', 'Souvent un media buyer junior supervisé'],
              ['Créations', 'À partir de votre matériel, de modèles ou d’un graphiste partenaire', 'Graphistes, vidéo et parfois créateurs UGC en interne'],
              ['Tarifs', 'Souvent un forfait mensuel, créations chiffrées à part', 'Forfait, pourcentage du budget et packs de créations'],
              ['Vitesse des tests', 'Décisions rapides, production limitée', 'Plus de production, validations plus longues'],
              ['Idéal pour', 'Commerces locaux, services, petites boutiques, génération de contacts', 'E-commerce à grande échelle, nombreux marchés, marques avec besoin constant de contenu'],
            ],
          },
        },
        {
          title: 'Les créations : le critère qui fait pencher la balance',
          bullets: [
            'Meta a besoin de plusieurs créations par campagne pour tester : images, vidéos, accroches et formats (fil, stories, reels).',
            'Les créations s’usent : quand la fréquence augmente, les résultats baissent souvent et il faut de nouvelles publicités.',
            'Le contenu authentique fonctionne bien pour les entreprises locales : votre équipe, vos réalisations, des avant/après, de courts témoignages filmés au téléphone.',
            'Une agence peut produire du volume ; un freelance peut diriger la production et utiliser votre matériel, des modèles ou un graphiste partenaire.',
          ],
          after: ['Avant de choisir, estimez combien de nouvelles créations il vous faut par mois et qui les produira. Cette réponse décide souvent pour vous.'],
        },
        {
          title: 'À qui doivent appartenir vos actifs Meta',
          paragraphs: ['C’est le problème le plus fréquent lors d’un changement de prestataire sur Meta. Tout ce qui suit doit être créé ou détenu dans votre Business Manager, le prestataire étant ajouté comme partenaire :'],
          bullets: [
            'Le Business Manager (Meta Business Suite) et le compte publicitaire, avec votre propre moyen de paiement.',
            'La page Facebook et le compte Instagram.',
            'Le pixel Meta, l’API Conversions et les conversions personnalisées.',
            'Les audiences personnalisées et similaires créées à partir de vos données.',
            'Les publicités, images et vidéos créées pour vous, une fois payées.',
          ],
        },
        {
          title: 'Le suivi : pixel, API Conversions et attribution',
          paragraphs: [
            'Meta optimise vers les événements qu’il reçoit. Un bon prestataire installe le pixel et l’API Conversions, vérifie que chaque contact ou achat n’est compté qu’une fois, et compare les chiffres de Meta à vos ventes réelles, car l’attribution de Meta attribue souvent plus de conversions que votre CRM. Demandez comment cet écart sera présenté.',
          ],
        },
        {
          title: 'Comment chacun facture',
          table: {
            headers: ['Modèle', 'Fonctionnement', 'À surveiller'],
            rows: [
              ['Forfait mensuel', 'Montant fixe pour stratégie, mise en place, gestion et rapports', 'Vérifiez combien de créations sont incluses'],
              ['Pourcentage du budget', 'Une part de ce que vous dépensez sur Meta', 'Les revenus augmentent avec la dépense, pas avec votre marge'],
              ['Packs de créations', 'Un prix par lot d’images ou de vidéos', 'Demandez formats, variantes et droits d’utilisation'],
              ['Hybride', 'Forfait plus pourcentage ou packs de créations', 'Faites tout préciser par écrit'],
            ],
          },
          after: ['Dans tous les cas, le budget publicitaire doit être débité sur votre carte, dans votre compte publicitaire, jamais refacturé par le prestataire.'],
        },
        {
          title: 'Avantages d’un freelance pour Meta Ads',
          bullets: [
            'Contact direct avec la personne qui choisit audiences, budgets et créations.',
            'Tarifs plus bas et décisions rapides sur les prochains tests.',
            'Très adapté aux entreprises locales qui peuvent fournir de vraies photos et vidéos.',
            'Combine souvent Meta et Google Ads, avec une stratégie commune.',
          ],
        },
        {
          title: 'Inconvénients d’un freelance',
          bullets: [
            'Production de créations limitée sans partenaires ou sans votre matériel.',
            'Risque de continuité pendant les congés, sans plan de secours.',
            'Moins de ressources pour la vidéo à grande échelle ou de nombreuses langues.',
          ],
        },
        {
          title: 'Avantages et inconvénients d’une agence',
          table: {
            headers: ['Avantages', 'Inconvénients'],
            rows: [
              ['Graphistes et vidéo en interne pour un flux constant de créations', 'Tarifs plus élevés, surtout avec les packs de créations'],
              ['Équipe et processus', 'La personne qui gère les publicités peut être junior et changer'],
              ['Capacité pour de nombreux marchés et formats', 'Validations plus longues qui ralentissent les tests'],
              ['Expérience des gros budgets e-commerce', 'Certaines agences gardent le Business Manager ou le pixel à leur nom'],
            ],
          },
        },
        {
          title: 'Trois situations types',
          table: {
            headers: ['Situation', 'Le plus adapté', 'Pourquoi'],
            rows: [
              ['Entreprise de services locale qui veut des contacts (rénovation, déménagement, beauté, cabinet)', 'Freelance', 'A besoin d’un bon ciblage, de formulaires et de vraies photos plus que d’une grosse production'],
              ['Petite boutique en ligne qui teste Meta pour la première fois', 'Freelance', 'Quelques bonnes créations et un suivi fiable comptent plus que le volume'],
              ['Marque e-commerce en forte croissance dans plusieurs pays', 'Agence ou freelance avec un studio créatif', 'A besoin de nombreuses vidéos chaque mois et de plusieurs langues'],
            ],
          },
        },
        {
          title: 'Grille de décision',
          table: {
            headers: ['Question', 'Plutôt freelance', 'Plutôt agence'],
            rows: [
              ['Combien de nouvelles créations par mois ?', 'Quelques-unes', 'Des dizaines'],
              ['Pouvez-vous fournir photos ou vidéos de votre activité ?', 'Oui', 'Non'],
              ['Combien de marchés et de langues ?', 'Un ou deux', 'Beaucoup'],
              ['Le contact direct avec le spécialiste est-il important ?', 'Très', 'Moins'],
              ['Budget publicitaire mensuel', 'Petit à moyen', 'Important'],
            ],
          },
        },
        {
          title: 'Les questions à poser avant de signer',
          numbered: [
            'Le Business Manager, le compte publicitaire, le pixel et les audiences seront-ils à mon nom ?',
            'Qui créera les publicités, combien par mois, et à qui appartiendront-elles ?',
            'Comment allez-vous installer et vérifier le pixel et l’API Conversions ?',
            'Comment présentez-vous les résultats, et comment les comparez-vous à mes ventes ou contacts réels ?',
            'Comment facturez-vous, et les créations sont-elles incluses ?',
            'Pouvez-vous me montrer des publicités réalisées pour des entreprises comme la mienne ?',
          ],
        },
        {
          title: 'Changer de prestataire sans perdre vos données',
          numbered: [
            'Vérifiez que vous êtes administrateur du Business Manager, du compte publicitaire, de la page et du pixel.',
            'Si un élément appartient au prestataire, demandez son transfert ou de nouveaux actifs à votre nom avant de donner votre préavis.',
            'Téléchargez les publicités et créations que vous avez payées.',
            'Ajoutez le nouveau prestataire comme partenaire, puis retirez l’ancien.',
            'Gardez le même pixel et les mêmes audiences pour ne pas perdre l’historique d’apprentissage.',
          ],
        },
        {
          title: 'Ma façon de travailler',
          paragraphs: [
            'Je travaille en consultant freelance pour la [gestion de publicités Facebook et Instagram](page:facebook-ads) : je gère personnellement chaque compte au forfait mensuel, tout reste dans votre Business Manager, et je conçois les publicités à partir de votre matériel ou avec des partenaires quand il faut plus de production. Pour les entreprises au Luxembourg, voir mon service de [consultant Facebook Ads au Luxembourg](page:luxembourg-meta). Pour prévoir votre dépense, lisez [quel budget pour Facebook Ads](page:guide-facebook-ads-budget).',
          ],
        },
      ],
      faq: [
        { q: 'Un freelance suffit-il pour Facebook et Instagram Ads ?', a: 'Oui pour la plupart des PME, à condition d’avoir un plan pour les créations : vos propres photos et vidéos, des modèles ou un graphiste partenaire.' },
        { q: 'Qui doit payer Meta pour les publicités ?', a: 'Vous, avec votre propre moyen de paiement dans votre propre compte publicitaire. Le prestataire n’est payé que pour son travail.' },
        { q: 'Combien de créations faut-il ?', a: 'Plusieurs par campagne pour tester au départ, puis de nouvelles régulièrement quand les résultats baissent parce que l’audience les a trop vues.' },
        { q: 'Puis-je garder mon pixel et mes audiences si je change de prestataire ?', a: 'Oui, s’ils sont dans votre Business Manager. S’ils sont dans celui du prestataire, demandez leur transfert avant la fin du contrat.' },
      ],
    },
    es: {
      metaTitle: '¿Agencia o freelance para Facebook Ads? Cómo elegir | Admastr',
      metaDescription:
        '¿Agencia o freelance de Facebook Ads? Creatividades, propiedad de los activos, píxel y medición, precios y tabla de decisión para Meta.',
      title: '¿Agencia o freelance para Facebook Ads?',
      summary:
        'En Facebook e Instagram Ads, lo que suele decidir es la producción de creatividades. Un consultor freelance de Meta Ads encaja cuando necesitas estrategia, audiencias, medición y optimización, y puedes aportar fotos y vídeos de tu negocio (o el freelance trabaja con un diseñador). Una agencia encaja cuando necesitas un flujo constante de imágenes y vídeos nuevos, varios mercados a la vez o un gran presupuesto. Elijas lo que elijas, asegúrate de que el Business Manager, la cuenta publicitaria, la página, el píxel y las audiencias estén a tu nombre.',
      sections: [
        {
          title: 'Por qué Meta Ads es una decisión distinta a Google Ads',
          paragraphs: [
            'En Google la gente busca y la palabra clave hace gran parte del trabajo. En Facebook e Instagram nadie busca: el anuncio tiene que frenar el scroll. Por eso imágenes, vídeos y textos son la palanca principal, y los anuncios se desgastan rápido cuando la misma audiencia los ve una y otra vez. La pregunta no es solo quién gestiona las campañas, sino quién produce suficientes creatividades buenas. Si vas a contratar para Google, lee [¿agencia o freelance para Google Ads?](page:guide-agency-vs-freelance).',
          ],
        },
        {
          title: 'Resumen en una tabla',
          table: {
            headers: ['', 'Consultor freelance de Meta Ads', 'Agencia'],
            rows: [
              ['Quién gestiona tus anuncios', 'El especialista con el que hablas', 'A menudo un media buyer junior supervisado'],
              ['Creatividades', 'Con tu material, plantillas o un diseñador colaborador', 'Diseñadores, vídeo y a veces creadores UGC propios'],
              ['Precio', 'Normalmente tarifa fija, creatividades aparte', 'Tarifa fija, porcentaje de la inversión y paquetes creativos'],
              ['Velocidad de pruebas', 'Decisiones rápidas, producción limitada', 'Más producción, aprobaciones más lentas'],
              ['Ideal para', 'Negocios locales, servicios, tiendas pequeñas, captación de contactos', 'E-commerce a gran escala, muchos mercados, marcas con necesidad constante de contenido'],
            ],
          },
        },
        {
          title: 'Las creatividades: lo que inclina la balanza',
          bullets: [
            'Meta necesita varias creatividades por campaña para probar: imágenes, vídeos, ganchos y formatos (feed, stories, reels).',
            'Las creatividades se desgastan: cuando sube la frecuencia, los resultados suelen bajar y hacen falta anuncios nuevos.',
            'El contenido real funciona bien en negocios locales: tu equipo, tus trabajos, antes y después, testimonios cortos grabados con el móvil.',
            'Una agencia puede producir volumen; un freelance puede dirigir la producción y usar tu material, plantillas o un diseñador colaborador.',
          ],
          after: ['Antes de elegir, calcula cuántas creatividades nuevas necesitas al mes y quién las va a producir. Esa respuesta suele decidir por ti.'],
        },
        {
          title: 'De quién deben ser tus activos de Meta',
          paragraphs: ['Es el problema más habitual al cambiar de proveedor en Meta. Todo lo siguiente debe crearse o estar en tu Business Manager, con el proveedor añadido como socio:'],
          bullets: [
            'El Business Manager (Meta Business Suite) y la cuenta publicitaria, con tu propio método de pago.',
            'La página de Facebook y la cuenta de Instagram.',
            'El píxel de Meta, la API de Conversiones y las conversiones personalizadas.',
            'Las audiencias personalizadas y similares creadas con tus datos.',
            'Los anuncios, imágenes y vídeos creados para ti, una vez pagados.',
          ],
        },
        {
          title: 'La medición: píxel, API de Conversiones y atribución',
          paragraphs: [
            'Meta optimiza hacia los eventos que recibe. Un buen proveedor configura el píxel y la API de Conversiones, comprueba que cada contacto o compra se cuenta una sola vez y compara las cifras de Meta con tus ventas reales, porque la atribución de Meta suele asignarse más conversiones de las que ves en tu CRM. Pregunta cómo te van a mostrar esa diferencia.',
          ],
        },
        {
          title: 'Cómo cobra cada uno',
          table: {
            headers: ['Modelo', 'Cómo funciona', 'Qué vigilar'],
            rows: [
              ['Tarifa fija mensual', 'Importe fijo por estrategia, puesta en marcha, gestión e informes', 'Comprueba cuántas creatividades incluye'],
              ['Porcentaje de la inversión', 'Una parte de lo que gastas en Meta', 'Los ingresos suben con el gasto, no con tu margen'],
              ['Paquetes creativos', 'Un precio por lote de imágenes o vídeos', 'Pregunta formatos, variantes y derechos de uso'],
              ['Híbrido', 'Tarifa base más porcentaje o paquetes creativos', 'Pide cada parte por escrito'],
            ],
          },
          after: ['En cualquier caso, la inversión en anuncios debe cargarse en tu tarjeta, en tu propia cuenta publicitaria, nunca revendida por el proveedor.'],
        },
        {
          title: 'Ventajas de un freelance para Meta Ads',
          bullets: [
            'Contacto directo con quien elige audiencias, presupuestos y creatividades.',
            'Tarifas más bajas y decisiones rápidas sobre qué probar después.',
            'Encaja muy bien con negocios locales que pueden aportar fotos y vídeos reales.',
            'A menudo combina Meta y Google Ads con una misma estrategia.',
          ],
        },
        {
          title: 'Inconvenientes de un freelance',
          bullets: [
            'Producción de creatividades limitada sin colaboradores o sin tu material.',
            'Riesgo de continuidad en vacaciones si no hay un plan de respaldo.',
            'Menos recursos para vídeo a gran escala o muchos idiomas a la vez.',
          ],
        },
        {
          title: 'Ventajas e inconvenientes de una agencia',
          table: {
            headers: ['Ventajas', 'Inconvenientes'],
            rows: [
              ['Diseñadores y vídeo propios para un flujo constante de creatividades', 'Tarifas más altas, sobre todo con paquetes creativos'],
              ['Equipo y procesos', 'Quien gestiona los anuncios puede ser junior y cambiar'],
              ['Capacidad para muchos mercados y formatos', 'Aprobaciones más largas que frenan las pruebas'],
              ['Experiencia con grandes presupuestos de e-commerce', 'Algunas agencias dejan el Business Manager o el píxel a su nombre'],
            ],
          },
        },
        {
          title: 'Tres situaciones típicas',
          table: {
            headers: ['Situación', 'Suele encajar mejor', 'Por qué'],
            rows: [
              ['Negocio de servicios local que busca contactos (reformas, mudanzas, estética, clínica)', 'Freelance', 'Necesita buena segmentación, formularios y fotos reales más que una gran producción'],
              ['Tienda online pequeña que prueba Meta por primera vez', 'Freelance', 'Unas pocas creatividades buenas y una medición fiable importan más que el volumen'],
              ['Marca de e-commerce que crece rápido en varios países', 'Agencia o freelance con estudio creativo', 'Necesita muchos vídeos nuevos cada mes y varios idiomas'],
            ],
          },
        },
        {
          title: 'Tabla de decisión',
          table: {
            headers: ['Pregunta', 'Apunta a freelance', 'Apunta a agencia'],
            rows: [
              ['¿Cuántas creatividades nuevas necesitas al mes?', 'Unas pocas', 'Decenas'],
              ['¿Puedes aportar fotos o vídeos de tu negocio?', 'Sí', 'No'],
              ['¿Cuántos mercados e idiomas?', 'Uno o dos', 'Muchos'],
              ['¿Es importante el contacto directo con el especialista?', 'Mucho', 'Menos'],
              ['Presupuesto mensual en anuncios', 'Pequeño a medio', 'Grande'],
            ],
          },
        },
        {
          title: 'Preguntas que debes hacer antes de contratar',
          numbered: [
            '¿El Business Manager, la cuenta publicitaria, el píxel y las audiencias estarán a mi nombre?',
            '¿Quién creará los anuncios, cuántos al mes y de quién serán?',
            '¿Cómo vas a configurar y verificar el píxel y la API de Conversiones?',
            '¿Cómo presentas los resultados y cómo los comparas con mis ventas o contactos reales?',
            '¿Cómo cobras y están incluidas las creatividades?',
            '¿Puedes enseñarme anuncios que hayas hecho para negocios como el mío?',
          ],
        },
        {
          title: 'Cómo cambiar de proveedor sin perder tus datos',
          numbered: [
            'Comprueba que eres administrador del Business Manager, la cuenta publicitaria, la página y el píxel.',
            'Si algo es del proveedor, pide el traspaso o activos nuevos a tu nombre antes de comunicar la baja.',
            'Descarga los anuncios y creatividades que has pagado.',
            'Añade al nuevo proveedor como socio y después retira al anterior.',
            'Mantén el mismo píxel y las mismas audiencias para no perder el historial de aprendizaje.',
          ],
        },
        {
          title: 'Cómo trabajo yo',
          paragraphs: [
            'Trabajo como consultor freelance de [publicidad en Facebook e Instagram](page:facebook-ads): gestiono personalmente cada cuenta con tarifa fija mensual, todo queda en tu Business Manager y diseño los anuncios con tu material o con colaboradores cuando hace falta más producción. Para negocios en Luxemburgo, mira mi servicio de [consultor de Facebook Ads en Luxemburgo](page:luxembourg-meta). Para planificar la inversión, lee [cuánto invertir en Facebook Ads](page:guide-facebook-ads-budget).',
          ],
        },
      ],
      faq: [
        { q: '¿Basta con un freelance para Facebook e Instagram Ads?', a: 'Sí para la mayoría de pymes, siempre que haya un plan para las creatividades: tus propias fotos y vídeos, plantillas o un diseñador colaborador.' },
        { q: '¿Quién debe pagar a Meta los anuncios?', a: 'Tú, con tu propio método de pago en tu propia cuenta publicitaria. Al proveedor solo se le paga por su trabajo.' },
        { q: '¿Cuántas creatividades necesito?', a: 'Varias por campaña para probar al principio, y nuevas con regularidad cuando los resultados bajan porque la audiencia ya las ha visto demasiado.' },
        { q: '¿Puedo conservar mi píxel y mis audiencias si cambio de proveedor?', a: 'Sí, si están en tu Business Manager. Si están en el del proveedor, pide el traspaso antes de terminar el contrato.' },
      ],
    },
  },
};
