import type { Language } from '../contexts/LanguageContext';
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, OWNER_NAME, SITE_URL, type LegalKey } from '../site';

export interface LegalSection {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  after?: string[]; // paragraphs shown after the bullet list
}

export interface LegalDoc {
  title: string;
  metaDescription: string;
  sections: LegalSection[];
}

export const LEGAL_UPDATED = '2026-11-29';

export const legalUi: Record<Language, { updated: string; date: string }> = {
  es: { updated: 'Última actualización', date: '29 de noviembre de 2026' },
  en: { updated: 'Last updated', date: '29 November 2026' },
  fr: { updated: 'Dernière mise à jour', date: '29 novembre 2026' },
};

const HOST = 'GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA (https://github.com)';

export const legal: Record<LegalKey, Record<Language, LegalDoc>> = {
  legal: {
    es: {
      title: 'Aviso legal',
      metaDescription: 'Aviso legal de admastr.com: responsable del sitio, alojamiento, propiedad intelectual y ley aplicable.',
      sections: [
        {
          title: 'Responsable del sitio web',
          paragraphs: [
            `El sitio ${SITE_URL} es editado por ${OWNER_NAME}, profesional independiente establecido en Dippach (Luxemburgo), que presta servicios de consultoría en publicidad digital con el nombre comercial Admastr.`,
          ],
          bullets: [`Email: ${CONTACT_EMAIL}`, `Teléfono y WhatsApp: ${CONTACT_PHONE_DISPLAY}`, 'Dirección: 63 route de Luxembourg, Dippach (Luxemburgo)', 'RCS Luxemburgo: A44548'],
        },
        { title: 'Alojamiento', paragraphs: [`El sitio está alojado por ${HOST}, a través del servicio GitHub Pages.`] },
        {
          title: 'Propiedad intelectual',
          paragraphs: [
            'Los textos, imágenes, logotipos y demás contenidos de este sitio pertenecen a su responsable o se utilizan con autorización. No pueden reproducirse ni reutilizarse sin permiso previo por escrito, salvo las citas breves con mención de la fuente.',
            'Google Ads, Facebook, Instagram y Meta son marcas de sus respectivos titulares. Su mención en este sitio es solo descriptiva y no implica ninguna relación de patrocinio.',
          ],
        },
        {
          title: 'Responsabilidad',
          paragraphs: [
            'La información de este sitio es general y orientativa. Los resultados y cifras mostrados corresponden a campañas anteriores y no constituyen una garantía de resultados futuros. El responsable no se hace responsable del contenido de los sitios externos enlazados.',
          ],
        },
        {
          title: 'Datos personales y cookies',
          paragraphs: ['El tratamiento de datos personales se describe en la Política de privacidad y el uso de cookies en la Política de cookies.'],
        },
        { title: 'Ley aplicable', paragraphs: ['Este aviso legal se rige por la ley luxemburguesa.'] },
      ],
    },
    en: {
      title: 'Legal notice',
      metaDescription: 'Legal notice for admastr.com: site publisher, hosting, intellectual property and governing law.',
      sections: [
        {
          title: 'Site publisher',
          paragraphs: [
            `${SITE_URL} is published by ${OWNER_NAME}, an independent professional established in Dippach, Luxembourg, who provides digital advertising consulting services under the trade name Admastr.`,
          ],
          bullets: [`Email: ${CONTACT_EMAIL}`, `Phone and WhatsApp: ${CONTACT_PHONE_DISPLAY}`, 'Address: 63 route de Luxembourg, Dippach (Luxembourg)', 'RCS Luxembourg: A44548'],
        },
        { title: 'Hosting', paragraphs: [`The site is hosted by ${HOST}, via the GitHub Pages service.`] },
        {
          title: 'Intellectual property',
          paragraphs: [
            'The texts, images, logos and other content on this site belong to the publisher or are used with permission. They may not be reproduced or reused without prior written consent, except for short quotations citing the source.',
            'Google Ads, Facebook, Instagram and Meta are trademarks of their respective owners. They are mentioned on this site for descriptive purposes only and do not imply any endorsement.',
          ],
        },
        {
          title: 'Liability',
          paragraphs: [
            'The information on this site is general and indicative. Results and figures shown come from past campaigns and are not a guarantee of future results. The publisher is not responsible for the content of linked external sites.',
          ],
        },
        {
          title: 'Personal data and cookies',
          paragraphs: ['The processing of personal data is described in the Privacy policy and the use of cookies in the Cookie policy.'],
        },
        { title: 'Governing law', paragraphs: ['This legal notice is governed by Luxembourg law.'] },
      ],
    },
    fr: {
      title: 'Mentions légales',
      metaDescription: 'Mentions légales du site admastr.com : éditeur, hébergeur, propriété intellectuelle et droit applicable.',
      sections: [
        {
          title: 'Éditeur du site',
          paragraphs: [
            `Le site ${SITE_URL} est édité par ${OWNER_NAME}, indépendant établi à Dippach (Luxembourg), qui exerce une activité de conseil en publicité digitale sous le nom commercial Admastr.`,
          ],
          bullets: [`E-mail : ${CONTACT_EMAIL}`, `Téléphone et WhatsApp : ${CONTACT_PHONE_DISPLAY}`, 'Adresse : 63 route de Luxembourg, Dippach (Luxembourg)', 'RCS Luxembourg : A44548'],
        },
        { title: 'Hébergement', paragraphs: [`Le site est hébergé par ${HOST}, via le service GitHub Pages.`] },
        {
          title: 'Propriété intellectuelle',
          paragraphs: [
            'Les textes, images, logos et autres contenus de ce site appartiennent à l’éditeur ou sont utilisés avec autorisation. Toute reproduction ou réutilisation sans accord écrit préalable est interdite, sauf courtes citations mentionnant la source.',
            'Google Ads, Facebook, Instagram et Meta sont des marques de leurs titulaires respectifs. Leur mention sur ce site est purement descriptive et n’implique aucun partenariat.',
          ],
        },
        {
          title: 'Responsabilité',
          paragraphs: [
            'Les informations de ce site sont générales et indicatives. Les résultats et chiffres présentés proviennent de campagnes passées et ne constituent pas une garantie de résultats futurs. L’éditeur n’est pas responsable du contenu des sites externes vers lesquels il renvoie.',
          ],
        },
        {
          title: 'Données personnelles et cookies',
          paragraphs: ['Le traitement des données personnelles est décrit dans la Politique de confidentialité et l’usage des cookies dans la Politique de cookies.'],
        },
        { title: 'Droit applicable', paragraphs: ['Les présentes mentions légales sont régies par le droit luxembourgeois.'] },
      ],
    },
  },

  terms: {
    es: {
      title: 'Términos y condiciones',
      metaDescription: 'Condiciones de uso de admastr.com y condiciones generales de los servicios de gestión de Google Ads y Meta Ads.',
      sections: [
        {
          title: 'Objeto',
          paragraphs: [
            `Estas condiciones regulan el uso del sitio ${SITE_URL} y los servicios de consultoría y gestión de publicidad digital (Google Ads, Facebook Ads e Instagram Ads) prestados por ${OWNER_NAME} con el nombre comercial Admastr. Los servicios están dirigidos a empresas y profesionales.`,
          ],
        },
        {
          title: 'Propuesta y contratación',
          paragraphs: [
            'El alcance, el precio y el calendario de cada servicio se definen en una propuesta o presupuesto personalizado. El servicio se considera contratado cuando el cliente acepta la propuesta por escrito (el email es suficiente). En caso de diferencia, la propuesta aceptada prevalece sobre estas condiciones.',
          ],
        },
        {
          title: 'Precio y presupuesto publicitario',
          paragraphs: [
            'Los honorarios son una tarifa fija mensual indicada en la propuesta; no dependen de la inversión publicitaria. El presupuesto de los anuncios no está incluido: el cliente lo paga directamente a las plataformas (Google, Meta) a través de sus propias cuentas.',
          ],
        },
        {
          title: 'Duración y cancelación',
          paragraphs: [
            'No hay permanencia. Cualquiera de las partes puede poner fin al servicio en cualquier momento comunicándolo por escrito. Las condiciones aplicables al periodo en curso se indican en la propuesta.',
          ],
        },
        {
          title: 'Obligaciones del cliente',
          bullets: [
            'Dar acceso a las cuentas publicitarias, de analítica y a la web necesarias para prestar el servicio.',
            'Facilitar información veraz sobre su negocio, oferta y objetivos.',
            'Garantizar que tiene los derechos sobre los materiales que aporta (logotipos, imágenes, vídeos, textos).',
            'Asegurar que sus productos, servicios y web cumplen la ley y las políticas publicitarias de cada plataforma.',
          ],
        },
        {
          title: 'Resultados',
          paragraphs: [
            'Me comprometo a aplicar los medios y la experiencia necesarios para alcanzar los objetivos acordados (obligación de medios). Los resultados dependen también de factores ajenos, como la competencia, el mercado, la oferta del cliente o los cambios de las plataformas, por lo que no pueden garantizarse. Las cifras publicadas en este sitio son resultados medios de campañas anteriores.',
          ],
        },
        {
          title: 'Propiedad de cuentas y materiales',
          paragraphs: [
            'Las cuentas publicitarias y sus datos pertenecen al cliente. Los anuncios y materiales creados específicamente para el cliente pueden ser utilizados por él una vez abonados los servicios correspondientes.',
          ],
        },
        { title: 'Confidencialidad', paragraphs: ['Ambas partes se comprometen a mantener la confidencialidad de la información no pública a la que tengan acceso durante la colaboración.'] },
        {
          title: 'Responsabilidad',
          paragraphs: [
            'La responsabilidad del prestador se limita a los daños directos y, en todo caso, al importe de los honorarios abonados en los tres últimos meses. No responde de las decisiones de las plataformas publicitarias (rechazo de anuncios, suspensión de cuentas, cambios de algoritmo) ni del contenido aportado por el cliente.',
          ],
        },
        { title: 'Ley aplicable', paragraphs: ['Estas condiciones se rigen por la ley luxemburguesa. Las partes intentarán resolver cualquier desacuerdo de forma amistosa antes de acudir a los tribunales competentes.'] },
      ],
    },
    en: {
      title: 'Terms and conditions',
      metaDescription: 'Terms of use of admastr.com and general terms for Google Ads and Meta Ads management services.',
      sections: [
        {
          title: 'Purpose',
          paragraphs: [
            `These terms govern the use of ${SITE_URL} and the digital advertising consulting and management services (Google Ads, Facebook Ads and Instagram Ads) provided by ${OWNER_NAME} under the trade name Admastr. The services are intended for businesses and professionals.`,
          ],
        },
        {
          title: 'Proposal and engagement',
          paragraphs: [
            'The scope, price and timeline of each service are defined in a tailored proposal or quote. The service is engaged when the client accepts the proposal in writing (email is sufficient). In case of discrepancy, the accepted proposal prevails over these terms.',
          ],
        },
        {
          title: 'Fees and ad budget',
          paragraphs: [
            'Fees are a flat monthly rate stated in the proposal; they do not depend on ad spend. The ad budget is not included: the client pays it directly to the platforms (Google, Meta) through their own accounts.',
          ],
        },
        {
          title: 'Duration and cancellation',
          paragraphs: [
            'There is no minimum term. Either party may end the service at any time by giving written notice. The terms applying to the current period are stated in the proposal.',
          ],
        },
        {
          title: 'Client obligations',
          bullets: [
            'Provide access to the ad, analytics and website accounts needed to deliver the service.',
            'Provide accurate information about their business, offer and goals.',
            'Ensure they hold the rights to the materials they provide (logos, images, videos, copy).',
            'Ensure their products, services and website comply with the law and with each platform’s advertising policies.',
          ],
        },
        {
          title: 'Results',
          paragraphs: [
            'I commit to applying the effort and expertise needed to reach the agreed goals (best-efforts obligation). Results also depend on external factors such as competition, the market, the client’s offer and platform changes, so they cannot be guaranteed. Figures published on this site are average results from past campaigns.',
          ],
        },
        {
          title: 'Ownership of accounts and materials',
          paragraphs: [
            'Ad accounts and their data belong to the client. Ads and materials created specifically for the client may be used by the client once the corresponding services have been paid.',
          ],
        },
        { title: 'Confidentiality', paragraphs: ['Both parties agree to keep confidential any non-public information they access during the collaboration.'] },
        {
          title: 'Liability',
          paragraphs: [
            'The provider’s liability is limited to direct damages and, in any case, to the fees paid in the last three months. The provider is not liable for decisions made by advertising platforms (ad disapprovals, account suspensions, algorithm changes) or for content supplied by the client.',
          ],
        },
        { title: 'Governing law', paragraphs: ['These terms are governed by Luxembourg law. The parties will try to settle any dispute amicably before going to the competent courts.'] },
      ],
    },
    fr: {
      title: 'Conditions générales',
      metaDescription: 'Conditions d’utilisation du site admastr.com et conditions générales des services de gestion Google Ads et Meta Ads.',
      sections: [
        {
          title: 'Objet',
          paragraphs: [
            `Les présentes conditions régissent l’utilisation du site ${SITE_URL} et les prestations de conseil et de gestion de publicité digitale (Google Ads, Facebook Ads et Instagram Ads) réalisées par ${OWNER_NAME} sous le nom commercial Admastr. Les prestations s’adressent aux entreprises et aux professionnels.`,
          ],
        },
        {
          title: 'Proposition et commande',
          paragraphs: [
            'Le périmètre, le prix et le calendrier de chaque prestation sont définis dans une proposition ou un devis personnalisé. La prestation est commandée lorsque le client accepte la proposition par écrit (un e-mail suffit). En cas de différence, la proposition acceptée prévaut sur les présentes conditions.',
          ],
        },
        {
          title: 'Prix et budget publicitaire',
          paragraphs: [
            'Les honoraires sont un forfait mensuel fixe indiqué dans la proposition ; ils ne dépendent pas du budget publicitaire. Le budget des annonces n’est pas inclus : le client le règle directement aux plateformes (Google, Meta) via ses propres comptes.',
          ],
        },
        {
          title: 'Durée et résiliation',
          paragraphs: [
            'Il n’y a pas de durée minimale d’engagement. Chaque partie peut mettre fin à la prestation à tout moment par écrit. Les conditions applicables à la période en cours sont précisées dans la proposition.',
          ],
        },
        {
          title: 'Obligations du client',
          bullets: [
            'Donner accès aux comptes publicitaires, d’analyse et au site nécessaires à la prestation.',
            'Fournir des informations exactes sur son activité, son offre et ses objectifs.',
            'Garantir qu’il détient les droits sur les éléments fournis (logos, images, vidéos, textes).',
            'S’assurer que ses produits, services et site respectent la loi et les règles publicitaires de chaque plateforme.',
          ],
        },
        {
          title: 'Résultats',
          paragraphs: [
            'Je m’engage à mettre en œuvre les moyens et l’expertise nécessaires pour atteindre les objectifs convenus (obligation de moyens). Les résultats dépendent aussi de facteurs extérieurs comme la concurrence, le marché, l’offre du client ou les évolutions des plateformes ; ils ne peuvent donc pas être garantis. Les chiffres publiés sur ce site sont des résultats moyens de campagnes passées.',
          ],
        },
        {
          title: 'Propriété des comptes et des éléments',
          paragraphs: [
            'Les comptes publicitaires et leurs données appartiennent au client. Les annonces et éléments créés spécifiquement pour le client peuvent être utilisés par lui une fois les prestations correspondantes réglées.',
          ],
        },
        { title: 'Confidentialité', paragraphs: ['Les parties s’engagent à garder confidentielles les informations non publiques dont elles ont connaissance pendant la collaboration.'] },
        {
          title: 'Responsabilité',
          paragraphs: [
            'La responsabilité du prestataire est limitée aux dommages directs et, en tout état de cause, au montant des honoraires versés au cours des trois derniers mois. Le prestataire n’est pas responsable des décisions des plateformes publicitaires (refus d’annonces, suspension de comptes, changements d’algorithme) ni des contenus fournis par le client.',
          ],
        },
        { title: 'Droit applicable', paragraphs: ['Les présentes conditions sont régies par le droit luxembourgeois. Les parties rechercheront une solution amiable avant toute action devant les tribunaux compétents.'] },
      ],
    },
  },

  privacy: {
    es: {
      title: 'Política de privacidad',
      metaDescription: 'Cómo trata admastr.com tus datos personales: qué datos se recogen, para qué, durante cuánto tiempo y cómo ejercer tus derechos (RGPD).',
      sections: [
        {
          title: 'Responsable del tratamiento',
          paragraphs: [`${OWNER_NAME} (Admastr), profesional independiente establecido en Dippach (Luxemburgo). Contacto para cualquier cuestión sobre tus datos: ${CONTACT_EMAIL}.`],
        },
        {
          title: 'Qué datos recojo',
          bullets: [
            'Formulario de contacto: nombre, email, teléfono (opcional), empresa (opcional), servicio de interés y mensaje.',
            'Contacto directo por email, teléfono o WhatsApp: los datos que tú me envíes.',
            'Reserva de una consulta: si usas Calendly, este servicio recoge tu nombre, email y la información que añadas, según su propia política de privacidad.',
            'Datos técnicos: el alojamiento (GitHub Pages) puede registrar tu dirección IP por motivos de seguridad.',
          ],
          after: ['Este sitio no usa herramientas de analítica ni píxeles publicitarios.'],
        },
        {
          title: 'Para qué y con qué base legal',
          bullets: [
            'Responder a tu solicitud y preparar una propuesta: medidas precontractuales a petición tuya (art. 6.1.b RGPD).',
            'Prestar los servicios contratados y facturarlos: ejecución del contrato y obligaciones legales (art. 6.1.b y 6.1.c RGPD).',
            'Garantizar la seguridad del sitio: interés legítimo (art. 6.1.f RGPD).',
          ],
          after: ['No vendo ni cedo tus datos a terceros y no los uso para tomar decisiones automatizadas.'],
        },
        {
          title: 'Proveedores que tratan datos por mi cuenta',
          bullets: [
            'Formspree, Inc. (EE. UU.): recepción de los mensajes del formulario.',
            'Calendly LLC (EE. UU.): reserva de citas.',
            'GitHub, Inc. (EE. UU.): alojamiento del sitio.',
            'Google LLC (EE. UU.): correo electrónico.',
          ],
          after: [
            'Estas transferencias fuera de la Unión Europea se basan en el Marco de Privacidad de Datos UE-EE. UU. o en cláusulas contractuales tipo aprobadas por la Comisión Europea. Las banderas de la sección de testimonios se cargan desde flagcdn.com, que recibe tu dirección IP al mostrarlas.',
          ],
        },
        {
          title: 'Cuánto tiempo conservo tus datos',
          bullets: [
            'Solicitudes de contacto que no se convierten en clientes: 3 años desde el último contacto.',
            'Clientes: durante la relación comercial y, después, los plazos legales (10 años para los documentos contables en Luxemburgo).',
          ],
        },
        {
          title: 'Tus derechos',
          paragraphs: [
            `Puedes acceder a tus datos, rectificarlos, suprimirlos, limitar u oponerte a su tratamiento y solicitar su portabilidad. Escríbeme a ${CONTACT_EMAIL}; te responderé en un plazo máximo de un mes.`,
            'Si consideras que tus derechos no se han respetado, puedes presentar una reclamación ante la Comisión Nacional para la Protección de Datos de Luxemburgo (CNPD, cnpd.public.lu) o ante la autoridad de protección de datos de tu país.',
          ],
        },
      ],
    },
    en: {
      title: 'Privacy policy',
      metaDescription: 'How admastr.com handles your personal data: what is collected, why, for how long and how to exercise your rights (GDPR).',
      sections: [
        {
          title: 'Data controller',
          paragraphs: [`${OWNER_NAME} (Admastr), an independent professional established in Dippach, Luxembourg. Contact for any question about your data: ${CONTACT_EMAIL}.`],
        },
        {
          title: 'What data I collect',
          bullets: [
            'Contact form: name, email, phone (optional), company (optional), service of interest and message.',
            'Direct contact by email, phone or WhatsApp: the data you send me.',
            'Booking a consultation: if you use Calendly, it collects your name, email and any information you add, under its own privacy policy.',
            'Technical data: the host (GitHub Pages) may log your IP address for security purposes.',
          ],
          after: ['This site does not use analytics tools or advertising pixels.'],
        },
        {
          title: 'Purposes and legal basis',
          bullets: [
            'Answering your request and preparing a proposal: pre-contractual steps at your request (Art. 6(1)(b) GDPR).',
            'Delivering and invoicing the services: performance of a contract and legal obligations (Art. 6(1)(b) and 6(1)(c) GDPR).',
            'Keeping the site secure: legitimate interest (Art. 6(1)(f) GDPR).',
          ],
          after: ['I do not sell or share your data with third parties and do not use it for automated decision-making.'],
        },
        {
          title: 'Providers processing data on my behalf',
          bullets: [
            'Formspree, Inc. (USA): receiving contact form messages.',
            'Calendly LLC (USA): appointment booking.',
            'GitHub, Inc. (USA): website hosting.',
            'Google LLC (USA): email.',
          ],
          after: [
            'These transfers outside the European Union rely on the EU-US Data Privacy Framework or on standard contractual clauses approved by the European Commission. The flags in the testimonials section are loaded from flagcdn.com, which receives your IP address when displaying them.',
          ],
        },
        {
          title: 'How long I keep your data',
          bullets: [
            'Contact requests that do not become clients: 3 years from the last contact.',
            'Clients: for the duration of the business relationship and then the legal retention periods (10 years for accounting records in Luxembourg).',
          ],
        },
        {
          title: 'Your rights',
          paragraphs: [
            `You can access, rectify or erase your data, restrict or object to its processing and request its portability. Write to ${CONTACT_EMAIL}; I will reply within one month.`,
            'If you believe your rights have not been respected, you can lodge a complaint with Luxembourg’s National Commission for Data Protection (CNPD, cnpd.public.lu) or with the data protection authority in your country.',
          ],
        },
      ],
    },
    fr: {
      title: 'Politique de confidentialité',
      metaDescription: 'Comment admastr.com traite vos données personnelles : données collectées, finalités, durée de conservation et exercice de vos droits (RGPD).',
      sections: [
        {
          title: 'Responsable du traitement',
          paragraphs: [`${OWNER_NAME} (Admastr), indépendant établi à Dippach (Luxembourg). Contact pour toute question sur vos données : ${CONTACT_EMAIL}.`],
        },
        {
          title: 'Données collectées',
          bullets: [
            'Formulaire de contact : nom, e-mail, téléphone (facultatif), entreprise (facultatif), service souhaité et message.',
            'Contact direct par e-mail, téléphone ou WhatsApp : les données que vous m’envoyez.',
            'Réservation d’une consultation : si vous utilisez Calendly, ce service collecte votre nom, votre e-mail et les informations ajoutées, selon sa propre politique de confidentialité.',
            'Données techniques : l’hébergeur (GitHub Pages) peut enregistrer votre adresse IP pour des raisons de sécurité.',
          ],
          after: ['Ce site n’utilise ni outil de mesure d’audience ni pixel publicitaire.'],
        },
        {
          title: 'Finalités et bases légales',
          bullets: [
            'Répondre à votre demande et préparer une proposition : mesures précontractuelles prises à votre demande (art. 6.1.b RGPD).',
            'Réaliser et facturer les prestations : exécution du contrat et obligations légales (art. 6.1.b et 6.1.c RGPD).',
            'Assurer la sécurité du site : intérêt légitime (art. 6.1.f RGPD).',
          ],
          after: ['Je ne vends ni ne cède vos données à des tiers et je ne les utilise pas pour des décisions automatisées.'],
        },
        {
          title: 'Sous-traitants',
          bullets: [
            'Formspree, Inc. (États-Unis) : réception des messages du formulaire.',
            'Calendly LLC (États-Unis) : prise de rendez-vous.',
            'GitHub, Inc. (États-Unis) : hébergement du site.',
            'Google LLC (États-Unis) : messagerie électronique.',
          ],
          after: [
            'Ces transferts hors de l’Union européenne reposent sur le cadre de protection des données UE-États-Unis (Data Privacy Framework) ou sur des clauses contractuelles types approuvées par la Commission européenne. Les drapeaux de la section témoignages sont chargés depuis flagcdn.com, qui reçoit votre adresse IP lors de leur affichage.',
          ],
        },
        {
          title: 'Durée de conservation',
          bullets: [
            'Demandes de contact sans suite commerciale : 3 ans à compter du dernier contact.',
            'Clients : pendant la relation commerciale, puis pendant les durées légales (10 ans pour les pièces comptables au Luxembourg).',
          ],
        },
        {
          title: 'Vos droits',
          paragraphs: [
            `Vous pouvez accéder à vos données, les rectifier, les effacer, limiter ou vous opposer à leur traitement et demander leur portabilité. Écrivez-moi à ${CONTACT_EMAIL} ; je vous répondrai dans un délai d’un mois maximum.`,
            'Si vous estimez que vos droits ne sont pas respectés, vous pouvez introduire une réclamation auprès de la Commission nationale pour la protection des données du Luxembourg (CNPD, cnpd.public.lu) ou de l’autorité de protection des données de votre pays.',
          ],
        },
      ],
    },
  },

  cookies: {
    es: {
      title: 'Política de cookies',
      metaDescription: 'admastr.com no usa cookies de analítica ni de publicidad. Solo guarda tu preferencia de idioma en tu navegador.',
      sections: [
        {
          title: 'Este sitio no usa cookies de seguimiento',
          paragraphs: [
            'admastr.com no instala cookies propias ni de terceros con fines de analítica, publicidad o redes sociales. Por eso no verás un banner de consentimiento.',
          ],
        },
        {
          title: 'Almacenamiento local de tu preferencia de idioma',
          paragraphs: [
            'Cuando cambias de idioma, el sitio guarda tu elección en el almacenamiento local de tu navegador (clave «preferredLanguage»). No contiene datos personales, no se envía a ningún servidor y solo sirve para recordar el idioma que has elegido. Al ser estrictamente necesario para un servicio que tú solicitas, no requiere consentimiento según la normativa europea de privacidad electrónica (Directiva 2002/58/CE).',
          ],
        },
        {
          title: 'Servicios externos',
          paragraphs: [
            'Si haces clic en enlaces a servicios externos (Calendly para reservar una cita, LinkedIn o WhatsApp), esos sitios pueden usar sus propias cookies según sus políticas. Las banderas de los testimonios se cargan desde flagcdn.com, sin cookies.',
          ],
        },
        {
          title: 'Cómo borrar estos datos',
          paragraphs: [
            'Puedes borrar el almacenamiento local en cualquier momento desde la configuración de tu navegador (datos de sitios o «borrar datos de navegación»).',
            'Si en el futuro incorporo herramientas de analítica o publicidad, actualizaré esta política y te pediré el consentimiento antes de activarlas.',
          ],
        },
      ],
    },
    en: {
      title: 'Cookie policy',
      metaDescription: 'admastr.com uses no analytics or advertising cookies. It only stores your language preference in your browser.',
      sections: [
        {
          title: 'This site uses no tracking cookies',
          paragraphs: [
            'admastr.com does not set first-party or third-party cookies for analytics, advertising or social media. That is why you will not see a consent banner.',
          ],
        },
        {
          title: 'Local storage of your language preference',
          paragraphs: [
            'When you change language, the site saves your choice in your browser’s local storage (key “preferredLanguage”). It contains no personal data, is never sent to a server and is only used to remember the language you chose. Being strictly necessary for a service you request, it does not require consent under EU ePrivacy rules (Directive 2002/58/EC).',
          ],
        },
        {
          title: 'External services',
          paragraphs: [
            'If you click links to external services (Calendly to book a call, LinkedIn or WhatsApp), those sites may use their own cookies under their own policies. Testimonial flags are loaded from flagcdn.com without cookies.',
          ],
        },
        {
          title: 'How to delete this data',
          paragraphs: [
            'You can clear local storage at any time from your browser settings (site data or “clear browsing data”).',
            'If I add analytics or advertising tools in the future, I will update this policy and ask for your consent before enabling them.',
          ],
        },
      ],
    },
    fr: {
      title: 'Politique de cookies',
      metaDescription: 'admastr.com n’utilise aucun cookie de mesure d’audience ni de publicité. Seule votre préférence de langue est enregistrée dans votre navigateur.',
      sections: [
        {
          title: 'Ce site n’utilise pas de cookies de suivi',
          paragraphs: [
            'admastr.com ne dépose aucun cookie, propre ou tiers, à des fins de mesure d’audience, de publicité ou de réseaux sociaux. C’est pourquoi aucun bandeau de consentement n’est affiché.',
          ],
        },
        {
          title: 'Stockage local de votre préférence de langue',
          paragraphs: [
            'Lorsque vous changez de langue, le site enregistre votre choix dans le stockage local de votre navigateur (clé « preferredLanguage »). Il ne contient aucune donnée personnelle, n’est jamais envoyé à un serveur et sert uniquement à mémoriser la langue choisie. Strictement nécessaire à un service que vous demandez, il est exempté de consentement selon les règles européennes de vie privée en ligne (directive 2002/58/CE).',
          ],
        },
        {
          title: 'Services externes',
          paragraphs: [
            'Si vous cliquez sur des liens vers des services externes (Calendly pour réserver un rendez-vous, LinkedIn ou WhatsApp), ces sites peuvent utiliser leurs propres cookies selon leurs politiques. Les drapeaux des témoignages sont chargés depuis flagcdn.com, sans cookie.',
          ],
        },
        {
          title: 'Comment supprimer ces données',
          paragraphs: [
            'Vous pouvez effacer le stockage local à tout moment dans les paramètres de votre navigateur (données de site ou « effacer les données de navigation »).',
            'Si j’ajoute à l’avenir des outils de mesure d’audience ou de publicité, je mettrai à jour cette politique et vous demanderai votre consentement avant de les activer.',
          ],
        },
      ],
    },
  },
};
