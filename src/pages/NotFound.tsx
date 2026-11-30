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
    <div className="min-h-screen hero-band flex items-center justify-center px-4">
      <div className="text-center">
        <p className="text-7xl md:text-8xl font-extrabold text-accent mb-4">404</p>
        <h1 className="text-3xl font-extrabold text-white mb-3">{t.title}</h1>
        <p className="text-white/80 mb-8">{t.body}</p>
        <a href={pagePath('home', language)} className="btn-lime">
          {serviceUi[language].home}
        </a>
      </div>
    </div>
  );
};

export default NotFound;
