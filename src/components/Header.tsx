
import { useState, useEffect } from 'react';
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSelector from './LanguageSelector';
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

  return <header className={cn("fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-4 sm:px-6 md:px-8", menuOpen ? "bg-white shadow-sm" : scrolled ? "bg-white/80 backdrop-blur-md shadow-sm" : "bg-transparent")}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href={home} className="text-xl font-semibold text-primary" aria-label="Admastr">
          <img alt="Admastr" src="/img/admastr-logo.webp" className="h-8 w-auto object-scale-down" width="137" height="32"/>
        </a>
        <nav className="hidden md:flex items-center space-x-8 text-sm" aria-label="Main">
          {NAV_ITEMS.map((item) => (
            <a key={item} href={`${home}#${item}`} className="font-medium text-foreground/80 hover:text-primary transition-colors">
              {t(`header.${item}`)}
            </a>
          ))}
          <a href={pagePath('guides', language)} className="font-medium text-foreground/80 hover:text-primary transition-colors">
            {guidesUi[language].nav}
          </a>
        </nav>
        <div className="hidden md:flex items-center space-x-4">
          <LanguageSelector />
          <a href={`${home}#contact`} className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
            {t('header.contact')}
          </a>
        </div>
        <div className="md:hidden flex items-center space-x-2">
          <LanguageSelector />
          <button
            type="button"
            className="text-foreground/80 hover:text-primary transition-colors p-1"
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
        <nav id="mobile-menu" className="md:hidden max-w-7xl mx-auto mt-4 pb-2 flex flex-col space-y-1" aria-label="Mobile">
          {NAV_ITEMS.map((item) => (
            <a key={item} href={`${home}#${item}`} onClick={() => setMenuOpen(false)} className="py-2 font-medium text-foreground/80 hover:text-primary transition-colors">
              {t(`header.${item}`)}
            </a>
          ))}
          <a href={pagePath('guides', language)} className="py-2 font-medium text-foreground/80 hover:text-primary transition-colors">
            {guidesUi[language].nav}
          </a>
          <a href={`${home}#contact`} onClick={() => setMenuOpen(false)} className="mt-2 inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground">
            {t('header.contact')}
          </a>
        </nav>
      )}
    </header>;
};

export default Header;
