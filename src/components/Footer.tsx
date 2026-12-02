import { useLanguage } from "@/contexts/LanguageContext";
import { LINKEDIN_URL, pagePath, SERVICE_PAGES, LEGAL_PAGES, type GuideKey } from "@/site";
import { calculator } from "@/content/calculator";
import Logo from "@/components/Logo";

// The guides index (linked in the heading) lists every guide; the footer keeps the most commercial ones.
const FOOTER_GUIDES: GuideKey[] = ['guide-google-ads-cost', 'guide-agency-vs-freelance', 'guide-google-ads-luxembourg'];
import { guides, guidesUi } from "@/content/guides";
import { services } from "@/content/services";
import { legal } from "@/content/legal";

const Footer = () => {
  const { t, language } = useLanguage();
  const home = pagePath('home', language);
  const quickLinks = ['about', 'services', 'testimonials', 'faq', 'contact'];

  return (
    <footer className="bg-primary text-white py-16 px-4 sm:px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <a href={home} className="inline-block mb-6" aria-label="Admastr">
              <Logo />
            </a>
            <p className="text-sm text-white/70 mb-6">{t('footer.description')}</p>
            <div className="flex space-x-4">
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white hover:bg-accent hover:text-navy transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M16 8C17.5913 8 19.1174 8.63214 20.2426 9.75736C21.3679 10.8826 22 12.4087 22 14V21H18V14C18 13.4696 17.7893 12.9609 17.4142 12.5858C17.0391 12.2107 16.5304 12 16 12C15.4696 12 14.9609 12.2107 14.5858 12.5858C14.2107 12.9609 14 13.4696 14 14V21H10V14C10 12.4087 10.6321 10.8826 11.7574 9.75736C12.8826 8.63214 14.4087 8 16 8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M6 9H2V21H6V9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M4 6C5.10457 6 6 5.10457 6 4C6 2.89543 5.10457 2 4 2C2.89543 2 2 2.89543 2 4C2 5.10457 2.89543 6 4 6Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <p className="font-extrabold mb-5 text-white">{t('header.services')}</p>
            <ul className="space-y-3">
              {SERVICE_PAGES.map((key) => (
                <li key={key}>
                  <a href={pagePath(key, language)} className="text-sm text-white/70 hover:text-accent transition-colors">
                    {services[key][language].name}
                  </a>
                </li>
              ))}
            </ul>
            <p className="font-extrabold mt-8 mb-5 text-white">
              <a href={pagePath('guides', language)} className="hover:text-accent transition-colors">{guidesUi[language].nav}</a>
            </p>
            <ul className="space-y-3">
              <li>
                <a href={pagePath('calculator', language)} className="text-sm text-white/70 hover:text-accent transition-colors">
                  {calculator[language].name}
                </a>
              </li>
              {FOOTER_GUIDES.map((key) => (
                <li key={key}>
                  <a href={pagePath(key, language)} className="text-sm text-white/70 hover:text-accent transition-colors">
                    {guides[key][language].title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-extrabold mb-5 text-white">{t('footer.quicklinks')}</p>
            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item}>
                  <a href={`${home}#${item}`} className="text-sm text-white/70 hover:text-accent transition-colors">{t(`header.${item}`)}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-extrabold mb-5 text-white">{t('footer.legal')}</p>
            <ul className="space-y-3">
              {LEGAL_PAGES.map((key) => (
                <li key={key}>
                  <a href={pagePath(key, language)} className="text-sm text-white/70 hover:text-accent transition-colors">
                    {legal[key][language].title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/15 mt-12 pt-8 text-center text-sm text-white/60">
          <p>© {new Date().getFullYear()} Admastr · Alberto Rodríguez Cuartero. {t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
