import { useLanguage } from "@/contexts/LanguageContext";
import { LINKEDIN_URL, pagePath, SERVICE_PAGES, LEGAL_PAGES, type GuideKey } from "@/site";
import { calculator } from "@/content/calculator";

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
    <footer className="bg-secondary py-16 px-4 sm:px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <a href={home} className="inline-block mb-6" aria-label="Admastr">
              <img src="/img/admastr-logo.webp" alt="Admastr" className="h-8 w-auto" width="137" height="32" loading="lazy" />
            </a>
            <p className="text-sm text-foreground/70 mb-6">{t('footer.description')}</p>
            <div className="flex space-x-4">
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M16 8C17.5913 8 19.1174 8.63214 20.2426 9.75736C21.3679 10.8826 22 12.4087 22 14V21H18V14C18 13.4696 17.7893 12.9609 17.4142 12.5858C17.0391 12.2107 16.5304 12 16 12C15.4696 12 14.9609 12.2107 14.5858 12.5858C14.2107 12.9609 14 13.4696 14 14V21H10V14C10 12.4087 10.6321 10.8826 11.7574 9.75736C12.8826 8.63214 14.4087 8 16 8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M6 9H2V21H6V9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M4 6C5.10457 6 6 5.10457 6 4C6 2.89543 5.10457 2 4 2C2.89543 2 2 2.89543 2 4C2 5.10457 2.89543 6 4 6Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-semibold mb-6 text-base">{t('header.services')}</h2>
            <ul className="space-y-3">
              {SERVICE_PAGES.map((key) => (
                <li key={key}>
                  <a href={pagePath(key, language)} className="text-sm text-foreground/70 hover:text-primary transition-colors">
                    {services[key][language].name}
                  </a>
                </li>
              ))}
            </ul>
            <h2 className="font-semibold mt-8 mb-6 text-base">
              <a href={pagePath('guides', language)} className="hover:text-primary transition-colors">{guidesUi[language].nav}</a>
            </h2>
            <ul className="space-y-3">
              <li>
                <a href={pagePath('calculator', language)} className="text-sm text-foreground/70 hover:text-primary transition-colors">
                  {calculator[language].name}
                </a>
              </li>
              {FOOTER_GUIDES.map((key) => (
                <li key={key}>
                  <a href={pagePath(key, language)} className="text-sm text-foreground/70 hover:text-primary transition-colors">
                    {guides[key][language].title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-semibold mb-6 text-base">{t('footer.quicklinks')}</h2>
            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item}>
                  <a href={`${home}#${item}`} className="text-sm text-foreground/70 hover:text-primary transition-colors">{t(`header.${item}`)}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-semibold mb-6 text-base">{t('footer.legal')}</h2>
            <ul className="space-y-3">
              {LEGAL_PAGES.map((key) => (
                <li key={key}>
                  <a href={pagePath(key, language)} className="text-sm text-foreground/70 hover:text-primary transition-colors">
                    {legal[key][language].title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center text-sm text-foreground/60">
          <p>© {new Date().getFullYear()} Admastr · Alberto Rodríguez Cuartero. {t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
