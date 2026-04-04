
import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutMeSection from "@/components/AboutMeSection";
import ServicesSection from "@/components/ServicesSection";
import BenefitsSection from "@/components/BenefitsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ProcessSection from "@/components/ProcessSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import DynamicTitle from "@/components/DynamicTitle";

const Index = () => {
  const {
    t
  } = useLanguage();
  return <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <DynamicTitle />
      <Header />
      <main>
        <HeroSection />
        <AboutMeSection />
        <ServicesSection />
        <BenefitsSection />
        <TestimonialsSection />
        <ProcessSection />
        <FaqSection />
        <ContactSection />
      </main>
      
      <footer className="bg-secondary py-16 px-4 sm:px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="text-xl font-semibold text-primary mb-6">
                <span className="flex items-center">
                  <img 
                    src="/lovable-uploads/9426dda7-648b-4cbf-98ba-45570277276e.png" 
                    alt="Admastr Logo" 
                    className="h-8"
                  />
                </span>
              </div>
              <p className="text-sm text-foreground/70 mb-6">
                {t('footer.description')}
              </p>
              <div className="flex space-x-4">
                <a href="https://www.linkedin.com/in/albertorodriguezcuartero/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16 8C17.5913 8 19.1174 8.63214 20.2426 9.75736C21.3679 10.8826 22 12.4087 22 14V21H18V14C18 13.4696 17.7893 12.9609 17.4142 12.5858C17.0391 12.2107 16.5304 12 16 12C15.4696 12 14.9609 12.2107 14.5858 12.5858C14.2107 12.9609 14 13.4696 14 14V21H10V14C10 12.4087 10.6321 10.8826 11.7574 9.75736C12.8826 8.63214 14.4087 8 16 8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M6 9H2V21H6V9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M4 6C5.10457 6 6 5.10457 6 4C6 2.89543 5.10457 2 4 2C2.89543 2 2 2.89543 2 4C2 5.10457 2.89543 6 4 6Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-6">{t('footer.quicklinks')}</h3>
              <ul className="space-y-3">
                <li>
                  <a href="#about" className="text-sm text-foreground/70 hover:text-primary transition-colors">{t('header.about')}</a>
                </li>
                <li>
                  <a href="#services" className="text-sm text-foreground/70 hover:text-primary transition-colors">{t('header.services')}</a>
                </li>
                <li>
                  <a href="#benefits" className="text-sm text-foreground/70 hover:text-primary transition-colors">{t('header.benefits')}</a>
                </li>
                <li>
                  <a href="#testimonials" className="text-sm text-foreground/70 hover:text-primary transition-colors">{t('header.testimonials')}</a>
                </li>
                <li>
                  <a href="#process" className="text-sm text-foreground/70 hover:text-primary transition-colors">{t('header.process')}</a>
                </li>
                <li>
                  <a href="#faq" className="text-sm text-foreground/70 hover:text-primary transition-colors">{t('header.faq')}</a>
                </li>
                <li>
                  <a href="#contact" className="text-sm text-foreground/70 hover:text-primary transition-colors">{t('header.contact')}</a>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-6">{t('footer.legal')}</h3>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-sm text-foreground/70 hover:text-primary transition-colors">{t('footer.terms')}</a>
                </li>
                <li>
                  <a href="#" className="text-sm text-foreground/70 hover:text-primary transition-colors">{t('footer.privacy')}</a>
                </li>
                <li>
                  <a href="#" className="text-sm text-foreground/70 hover:text-primary transition-colors">{t('footer.cookies')}</a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border mt-12 pt-8 text-center text-sm text-foreground/60">
            <p>© {new Date().getFullYear()} Admastr. {t('footer.copyright')}</p>
          </div>
        </div>
      </footer>
    </div>;
};
export default Index;
