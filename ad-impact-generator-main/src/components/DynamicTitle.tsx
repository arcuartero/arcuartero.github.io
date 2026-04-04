
import { useEffect } from 'react';
import { useLanguage } from "@/contexts/LanguageContext";

const DynamicTitle = () => {
  const { language } = useLanguage();

  useEffect(() => {
    const titles = {
      es: "Admastr - Convierte tus clics en clientes",
      en: "Admastr - Turn your clicks into customers",
      fr: "Admastr - Transformez vos clics en clients"
    };

    document.title = titles[language] || titles.es;
    
    // Also update OpenGraph and meta description
    const metaDescription = {
      es: "Admastr - Experto en publicidad digital",
      en: "Admastr - Digital advertising expert",
      fr: "Admastr - Expert en publicité digitale"
    };
    
    // Update meta description
    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) {
      descriptionTag.setAttribute('content', metaDescription[language] || metaDescription.es);
    }
    
    // Update OG title
    const ogTitleTag = document.querySelector('meta[property="og:title"]');
    if (ogTitleTag) {
      ogTitleTag.setAttribute('content', titles[language] || titles.es);
    }
    
    // Update OG description
    const ogDescriptionTag = document.querySelector('meta[property="og:description"]');
    if (ogDescriptionTag) {
      ogDescriptionTag.setAttribute('content', metaDescription[language] || metaDescription.es);
    }
  }, [language]);

  return null; // This component doesn't render anything
};

export default DynamicTitle;
