
import { useState, useEffect } from 'react';
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSelector from './LanguageSelector';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const {
    t
  } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return <header className={cn("fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-4 sm:px-6 md:px-8", scrolled ? "bg-white/80 backdrop-blur-md shadow-sm" : "bg-transparent")}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div 
          className="text-xl font-semibold text-primary cursor-pointer" 
          onClick={scrollToTop}
          role="button"
          aria-label="Scroll to top"
        >
          <span className="sr-only">Admastr</span>
          <span className="flex items-center">
            <img alt="Admastr Logo" src="/lovable-uploads/9426dda7-648b-4cbf-98ba-45570277276e.png" className="h-8 w-auto object-scale-down" />
          </span>
        </div>
        <nav className="hidden md:flex items-center space-x-8 text-sm">
          <a href="#about" className="font-medium text-foreground/80 hover:text-primary transition-colors">
            {t('header.about')}
          </a>
          <a href="#services" className="font-medium text-foreground/80 hover:text-primary transition-colors">
            {t('header.services')}
          </a>
          <a href="#benefits" className="font-medium text-foreground/80 hover:text-primary transition-colors">
            {t('header.benefits')}
          </a>
          <a href="#testimonials" className="font-medium text-foreground/80 hover:text-primary transition-colors">
            {t('header.testimonials')}
          </a>
          <a href="#process" className="font-medium text-foreground/80 hover:text-primary transition-colors">
            {t('header.process')}
          </a>
          <a href="#faq" className="font-medium text-foreground/80 hover:text-primary transition-colors">
            {t('header.faq')}
          </a>
        </nav>
        <div className="hidden md:flex items-center space-x-4">
          <LanguageSelector />
          <a href="#contact" className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
            {t('header.contact')}
          </a>
        </div>
        <div className="md:hidden flex items-center space-x-2">
          <LanguageSelector />
          <button className="text-foreground/80 hover:text-primary transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 12H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M3 6H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </header>;
};

export default Header;
