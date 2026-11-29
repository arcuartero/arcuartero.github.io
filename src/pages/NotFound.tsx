import { useLanguage } from "@/contexts/LanguageContext";
import { serviceUi } from "@/content/services";
import { pagePath } from "@/site";

const text = {
  es: { title: 'Página no encontrada', body: 'La página que buscas no existe o se ha movido.' },
  en: { title: 'Page not found', body: 'The page you are looking for does not exist or has moved.' },
  fr: { title: 'Page introuvable', body: 'La page que vous cherchez n’existe pas ou a été déplacée.' },
};

const NotFound = () => {
  const { language } = useLanguage();
  const t = text[language];

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary px-4">
      <div className="text-center">
        <p className="text-5xl font-bold text-primary mb-4">404</p>
        <h1 className="text-2xl font-bold mb-2">{t.title}</h1>
        <p className="text-foreground/70 mb-6">{t.body}</p>
        <a href={pagePath('home', language)} className="text-primary underline">
          {serviceUi[language].home}
        </a>
      </div>
    </div>
  );
};

export default NotFound;
