import type { Language } from '../contexts/LanguageContext';
import type { GuideSection } from './guides';

export interface CalculatorContent {
  metaTitle: string;
  metaDescription: string;
  name: string;
  title: string;
  intro: string;
  locale: string;
  inputs: {
    cpc: string;
    cpcHelp: string;
    conversion: string;
    conversionHelp: string;
    close: string;
    closeHelp: string;
    customers: string;
    value: string;
    valueHelp: string;
  };
  results: {
    title: string;
    budget: string;
    daily: string;
    clicks: string;
    leads: string;
    costPerLead: string;
    costPerCustomer: string;
    revenue: string;
    roas: string;
    invalid: string;
    note: string;
  };
  sections: GuideSection[];
  faq: { q: string; a: string }[];
}

export const calculator: Record<Language, CalculatorContent> = {
  es: {
    metaTitle: 'Calculadora de presupuesto de Google Ads (gratis) | Admastr',
    metaDescription:
      'Calcula cuánto invertir en Google Ads según tu coste por clic, tu tasa de conversión y los clientes que quieres. Gratis y sin registro.',
    name: 'Calculadora de presupuesto de Google Ads',
    title: 'Calculadora de presupuesto de Google Ads',
    intro:
      'Calcula en segundos cuánto necesitas invertir al mes en Google Ads para conseguir los clientes que quieres, a partir de tu coste por clic y de tus tasas de conversión.',
    locale: 'es-ES',
    inputs: {
      cpc: 'Coste por clic (€)',
      cpcHelp: 'Estímalo con el Planificador de palabras clave de Google.',
      conversion: 'Tasa de conversión de la web (%)',
      conversionHelp: 'Porcentaje de visitas que te contactan o compran.',
      close: 'Contactos que se convierten en clientes (%)',
      closeHelp: 'Si vendes online y cada conversión es una venta, pon 100.',
      customers: 'Clientes que quieres al mes',
      value: 'Valor medio de un cliente (€, opcional)',
      valueHelp: 'Lo que te deja de media cada cliente.',
    },
    results: {
      title: 'Resultado',
      budget: 'Presupuesto mensual en anuncios',
      daily: 'Presupuesto diario aproximado',
      clicks: 'Clics necesarios al mes',
      leads: 'Contactos al mes',
      costPerLead: 'Coste por contacto',
      costPerCustomer: 'Coste por cliente',
      revenue: 'Ingresos estimados al mes',
      roas: 'Ingresos por cada euro invertido',
      invalid: 'Introduce valores mayores que cero en los cuatro primeros campos.',
      note: 'Es una estimación: el coste por clic y las tasas de conversión cambian según el sector, la competencia y la calidad de tu web. No incluye los honorarios de gestión.',
    },
    sections: [
      {
        title: 'Cómo se calcula',
        numbered: [
          'Contactos necesarios = clientes deseados ÷ % de contactos que compran.',
          'Clics necesarios = contactos ÷ tasa de conversión de la web.',
          'Presupuesto mensual = clics × coste por clic.',
          'Presupuesto diario ≈ presupuesto mensual ÷ 30,4, que es como reparte Google el gasto a lo largo del mes.',
        ],
      },
      {
        title: 'Dónde encontrar tus datos',
        bullets: [
          'Coste por clic: el Planificador de palabras clave de Google o el CPC medio de tu cuenta.',
          'Tasa de conversión: Google Analytics o tus campañas anteriores. Si no tienes datos, prueba varios escenarios.',
          'Contactos que compran: tu CRM o tu experiencia comercial.',
        ],
        after: [
          'Tienes la explicación completa en la guía [¿Cuánto cuesta Google Ads?](page:guide-google-ads-cost). Si quieres que alguien lo ajuste con datos reales, mira mi servicio de [gestión de Google Ads con tarifa fija](page:google-ads).',
        ],
      },
    ],
    faq: [
      {
        q: '¿Cuánto debería invertir en Google Ads al mes?',
        a: 'Lo que te permita conseguir tus clientes objetivo con un coste por cliente rentable. Como referencia, unos 300 € al mes suelen bastar para empezar a obtener datos; después se ajusta con resultados reales.',
      },
      {
        q: '¿La calculadora incluye el coste de la gestión?',
        a: 'No. Calcula solo la inversión en anuncios que pagas a Google. La gestión profesional se suma aparte; en mi caso, con una tarifa fija mensual.',
      },
      {
        q: '¿Por qué mi presupuesto real puede ser distinto?',
        a: 'Porque el coste por clic y la conversión reales dependen de la competencia y de la calidad de tus anuncios y de tu web. Usa el resultado como punto de partida y ajústalo con los datos de las primeras semanas.',
      },
    ],
  },
  en: {
    metaTitle: 'Google Ads Budget Calculator (Free) | Admastr',
    metaDescription:
      'Work out how much to spend on Google Ads from your cost per click, conversion rate and the customers you want. Free, no sign-up.',
    name: 'Google Ads budget calculator',
    title: 'Google Ads budget calculator',
    intro:
      'Work out in seconds how much you need to spend on Google Ads each month to get the customers you want, based on your cost per click and conversion rates.',
    locale: 'en-GB',
    inputs: {
      cpc: 'Cost per click (€)',
      cpcHelp: 'Estimate it with Google Keyword Planner.',
      conversion: 'Website conversion rate (%)',
      conversionHelp: 'Share of visitors who contact you or buy.',
      close: 'Leads that become customers (%)',
      closeHelp: 'If you sell online and every conversion is a sale, enter 100.',
      customers: 'Customers wanted per month',
      value: 'Average value of a customer (€, optional)',
      valueHelp: 'What each customer brings you on average.',
    },
    results: {
      title: 'Result',
      budget: 'Monthly ad budget',
      daily: 'Approximate daily budget',
      clicks: 'Clicks needed per month',
      leads: 'Leads per month',
      costPerLead: 'Cost per lead',
      costPerCustomer: 'Cost per customer',
      revenue: 'Estimated monthly revenue',
      roas: 'Revenue per euro spent',
      invalid: 'Enter values greater than zero in the first four fields.',
      note: 'This is an estimate: cost per click and conversion rates vary with industry, competition and the quality of your website. Management fees are not included.',
    },
    sections: [
      {
        title: 'How it is calculated',
        numbered: [
          'Leads needed = customers wanted ÷ % of leads who buy.',
          'Clicks needed = leads ÷ website conversion rate.',
          'Monthly budget = clicks × cost per click.',
          'Daily budget ≈ monthly budget ÷ 30.4, which is how Google spreads spend across the month.',
        ],
      },
      {
        title: 'Where to find your numbers',
        bullets: [
          'Cost per click: Google Keyword Planner or your account’s average CPC.',
          'Conversion rate: Google Analytics or your past campaigns. Without data, try several scenarios.',
          'Leads who buy: your CRM or your sales experience.',
        ],
        after: [
          'The full explanation is in the guide [How much does Google Ads cost?](page:guide-google-ads-cost). If you want someone to fine-tune it with real data, see my [flat-fee Google Ads management](page:google-ads) service.',
        ],
      },
    ],
    faq: [
      {
        q: 'How much should I spend on Google Ads per month?',
        a: 'Whatever lets you reach your target number of customers at a profitable cost per customer. As a guide, around €300 per month is usually enough to start collecting data; then adjust it with real results.',
      },
      {
        q: 'Does the calculator include management costs?',
        a: 'No. It only calculates the ad spend you pay to Google. Professional management comes on top; in my case, as a flat monthly fee.',
      },
      {
        q: 'Why might my real budget be different?',
        a: 'Because real cost per click and conversion depend on competition and on the quality of your ads and website. Use the result as a starting point and adjust it with data from the first few weeks.',
      },
    ],
  },
  fr: {
    metaTitle: 'Calculateur de budget Google Ads (gratuit) | Admastr',
    metaDescription:
      'Calculez combien investir dans Google Ads selon votre coût par clic, votre taux de conversion et le nombre de clients visés. Gratuit, sans inscription.',
    name: 'Calculateur de budget Google Ads',
    title: 'Calculateur de budget Google Ads',
    intro:
      'Calculez en quelques secondes combien investir chaque mois dans Google Ads pour obtenir le nombre de clients souhaité, à partir de votre coût par clic et de vos taux de conversion.',
    locale: 'fr-FR',
    inputs: {
      cpc: 'Coût par clic (€)',
      cpcHelp: 'Estimez-le avec l’Outil de planification des mots clés de Google.',
      conversion: 'Taux de conversion du site (%)',
      conversionHelp: 'Part des visiteurs qui vous contactent ou achètent.',
      close: 'Contacts qui deviennent clients (%)',
      closeHelp: 'Si vous vendez en ligne et que chaque conversion est une vente, indiquez 100.',
      customers: 'Clients souhaités par mois',
      value: 'Valeur moyenne d’un client (€, facultatif)',
      valueHelp: 'Ce que vous rapporte un client en moyenne.',
    },
    results: {
      title: 'Résultat',
      budget: 'Budget publicitaire mensuel',
      daily: 'Budget quotidien approximatif',
      clicks: 'Clics nécessaires par mois',
      leads: 'Contacts par mois',
      costPerLead: 'Coût par contact',
      costPerCustomer: 'Coût par client',
      revenue: 'Chiffre d’affaires estimé par mois',
      roas: 'Chiffre d’affaires par euro investi',
      invalid: 'Saisissez des valeurs supérieures à zéro dans les quatre premiers champs.',
      note: 'Il s’agit d’une estimation : le coût par clic et les taux de conversion varient selon le secteur, la concurrence et la qualité de votre site. Les honoraires de gestion ne sont pas inclus.',
    },
    sections: [
      {
        title: 'Comment c’est calculé',
        numbered: [
          'Contacts nécessaires = clients souhaités ÷ % de contacts qui achètent.',
          'Clics nécessaires = contacts ÷ taux de conversion du site.',
          'Budget mensuel = clics × coût par clic.',
          'Budget quotidien ≈ budget mensuel ÷ 30,4, c’est ainsi que Google répartit la dépense sur le mois.',
        ],
      },
      {
        title: 'Où trouver vos chiffres',
        bullets: [
          'Coût par clic : l’Outil de planification des mots clés de Google ou le CPC moyen de votre compte.',
          'Taux de conversion : Google Analytics ou vos campagnes précédentes. Sans données, testez plusieurs scénarios.',
          'Contacts qui achètent : votre CRM ou votre expérience commerciale.',
        ],
        after: [
          'L’explication complète se trouve dans le guide [Combien coûte Google Ads ?](page:guide-google-ads-cost). Si vous voulez qu’un professionnel l’ajuste avec des données réelles, découvrez ma [gestion Google Ads au forfait](page:google-ads).',
        ],
      },
    ],
    faq: [
      {
        q: 'Combien investir dans Google Ads par mois ?',
        a: 'Le montant qui vous permet d’atteindre votre objectif de clients avec un coût par client rentable. À titre indicatif, environ 300 € par mois suffisent généralement pour commencer à collecter des données ; ensuite, on ajuste avec les résultats réels.',
      },
      {
        q: 'Le calculateur inclut-il le coût de la gestion ?',
        a: 'Non. Il calcule uniquement le budget publicitaire payé à Google. La gestion professionnelle s’ajoute à part ; dans mon cas, au forfait mensuel fixe.',
      },
      {
        q: 'Pourquoi mon budget réel peut-il être différent ?',
        a: 'Parce que le coût par clic et le taux de conversion réels dépendent de la concurrence et de la qualité de vos annonces et de votre site. Utilisez le résultat comme point de départ et ajustez-le avec les données des premières semaines.',
      },
    ],
  },
};
