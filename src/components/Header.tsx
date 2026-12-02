
import { useState, useEffect } from 'react';
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSelector from './LanguageSelector';
import Logo from './Logo';
import { pagePath } from '@/site';
import { guidesUi } from '@/content/guides';

const NAV_ITEMS = ['about', 'services', 'benefits', 'testimonials', 'process', 'faq'] as const;

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { t, language } = useLanguage();
  const home = pagePath('home', language);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return <header className={cn("fixed top-0 left-0 right-0 z-50 bg-primary text-white transition-shadow duration-300 py-4 px-4 sm:px-6 md:px-8", scrolled || menuOpen ? "shadow-lg shadow-navy/20" : "")}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href={home} aria-label="Admastr">
          <Logo />
        </a>
        <nav className="hidden lg:flex items-center space-x-8 text-sm" aria-label="Main">
          {NAV_ITEMS.map((item) => (
            <a key={item} href={`${home}#${item}`} className="font-semibold text-white/85 hover:text-white transition-colors">
              {t(`header.${item}`)}
            </a>
          ))}
          <a href={pagePath('guides', language)} className="font-semibold text-white/85 hover:text-white transition-colors">
            {guidesUi[language].nav}
          </a>
        </nav>
        <div className="hidden lg:flex items-center space-x-4">
          <LanguageSelector />
          <a href={`${home}#contact`} className="btn-lime h-10 px-5 text-sm">
            {t('header.contact')}
          </a>
        </div>
        <div className="lg:hidden flex items-center space-x-2">
          <LanguageSelector />
          <button
            type="button"
            className="text-white hover:text-accent transition-colors p-1"
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              {menuOpen ? (
                <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              ) : (
                <>
                  <path d="M3 12H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M3 6H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav id="mobile-menu" className="lg:hidden max-w-7xl mx-auto mt-4 mb-1 flex flex-col rounded-2xl bg-white p-3 shadow-2xl shadow-navy/40" aria-label="Mobile">
          {NAV_ITEMS.map((item) => (
            <a key={item} href={`${home}#${item}`} onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3 font-bold text-primary hover:bg-secondary transition-colors">
              {t(`header.${item}`)}
            </a>
          ))}
          <a href={pagePath('guides', language)} className="rounded-xl px-4 py-3 font-bold text-primary hover:bg-secondary transition-colors">
            {guidesUi[language].nav}
          </a>
          <a href={`${home}#contact`} onClick={() => setMenuOpen(false)} className="btn-lime mt-2">
            {t('header.contact')}
          </a>
        </nav>
      )}
    </header>;
};

export default Header;
