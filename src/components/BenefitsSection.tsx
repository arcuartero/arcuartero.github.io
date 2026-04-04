
import { useLanguage } from "@/contexts/LanguageContext";

const BenefitsSection = () => {
  const { t } = useLanguage();

  return (
    <section id="benefits" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 left-1/3 w-80 h-80 rounded-full bg-accent/5 blur-3xl"></div>
        <div className="absolute bottom-0 right-1/3 w-64 h-64 rounded-full bg-primary/5 blur-3xl"></div>
      </div>
      
      <div className="container-tight relative">
        <div className="text-center mb-16 fade-up">
          <div className="inline-block mb-4 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
            {t('benefits.badge')}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {t('benefits.title')}
          </h2>
          <p className="text-lg text-foreground/80 max-w-3xl mx-auto">
            {t('benefits.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 fade-up">
          <div className="glass-card p-8 text-center">
            <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 8V16M12 11V16M8 14V16M6 20H18C19.1046 20 20 19.1046 20 18V6C20 4.89543 19.1046 4 18 4H6C4.89543 4 4 4.89543 4 6V18C4 19.1046 4.89543 20 6 20Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">{t('benefits.feature1.title')}</h3>
            <p className="text-foreground/70">{t('benefits.feature1.description')}</p>
          </div>
          
          <div className="glass-card p-8 text-center">
            <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14 10H18M14 6H18M14 14H18M14 18H18M6 18C4.89543 18 4 17.1046 4 16V11L8 7L12 11V16C12 17.1046 11.1046 18 10 18H6Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">{t('benefits.feature2.title')}</h3>
            <p className="text-foreground/70">{t('benefits.feature2.description')}</p>
          </div>
          
          <div className="glass-card p-8 text-center">
            <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 8L10.89 13.26C11.5645 13.7067 12.4355 13.7067 13.11 13.26L21 8M5 19H19C20.1046 19 21 18.1046 21 17V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V17C3 18.1046 3.89543 19 5 19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">{t('benefits.feature3.title')}</h3>
            <p className="text-foreground/70">{t('benefits.feature3.description')}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5 fade-up-delay-2">
          <div className="glass-card p-8 text-center">
            <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15M15 9L12 6M12 6L9 9M12 6V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">{t('benefits.feature4.title')}</h3>
            <p className="text-foreground/70">{t('benefits.feature4.description')}</p>
          </div>
          
          <div className="glass-card p-8 text-center">
            <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 5V7M15 11V13M15 17V19M5 5C3.89543 5 3 5.89543 3 7V10C4.10457 10 5 10.8954 5 12C5 13.1046 4.10457 14 3 14V17C3 18.1046 3.89543 19 5 19H19C20.1046 19 21 18.1046 21 17V14C19.8954 14 19 13.1046 19 12C19 10.8954 19.8954 10 21 10V7C21 5.89543 20.1046 5 19 5H5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">{t('benefits.feature5.title')}</h3>
            <p className="text-foreground/70">{t('benefits.feature5.description')}</p>
          </div>
          
          <div className="glass-card p-8 text-center">
            <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M19.4 15C19.1277 15.6171 19.2583 16.3378 19.73 16.82L19.79 16.88C20.1656 17.2553 20.3766 17.7642 20.3766 18.295C20.3766 18.8258 20.1656 19.3347 19.79 19.71C19.4147 20.0856 18.9058 20.2966 18.375 20.2966C17.8442 20.2966 17.3353 20.0856 16.96 19.71L16.9 19.65C16.4178 19.1783 15.6971 19.0477 15.08 19.32C14.4778 19.5791 14.0986 20.1718 14.1 20.82V21C14.1 22.1046 13.2046 23 12.1 23C10.9954 23 10.1 22.1046 10.1 21V20.91C10.0903 20.2494 9.68386 19.6582 9.06 19.41C8.44294 19.1377 7.7222 19.2683 7.24 19.74L7.18 19.8C6.80468 20.1756 6.29584 20.3866 5.765 20.3866C5.23416 20.3866 4.72532 20.1756 4.35 19.8C3.97444 19.4247 3.76339 18.9158 3.76339 18.385C3.76339 17.8542 3.97444 17.3453 4.35 16.97L4.41 16.91C4.88168 16.4278 5.01236 15.7071 4.74 15.09C4.48093 14.4878 3.88812 14.1086 3.24 14.11H3C1.89543 14.11 1 13.2146 1 12.11C1 11.0054 1.89543 10.11 3 10.11H3.09C3.75062 10.1003 4.34181 9.69384 4.59 9.07C4.86236 8.4529 4.73168 7.7322 4.26 7.25L4.2 7.19C3.82444 6.81468 3.61339 6.30584 3.61339 5.775C3.61339 5.24416 3.82444 4.73532 4.2 4.36C4.57532 3.98444 5.08416 3.77339 5.615 3.77339C6.14584 3.77339 6.65468 3.98444 7.03 4.36L7.09 4.42C7.5722 4.89168 8.2929 5.02236 8.91 4.75H9C9.60222 4.49093 9.98137 3.89812 9.98 3.25V3C9.98 1.89543 10.8754 1 11.98 1C13.0846 1 13.98 1.89543 13.98 3V3.09C13.9814 3.73825 14.3605 4.33086 14.98 4.59C15.5971 4.86236 16.3178 4.73168 16.8 4.26L16.86 4.2C17.2353 3.82444 17.7442 3.61339 18.275 3.61339C18.8058 3.61339 19.3147 3.82444 19.69 4.2C20.0656 4.57532 20.2766 5.08416 20.2766 5.615C20.2766 6.14584 20.0656 6.65468 19.69 7.03L19.63 7.09C19.1583 7.5722 19.0277 8.2929 19.3 8.91V9C19.5591 9.60222 20.1518 9.98137 20.8 9.98H21C22.1046 9.98 23 10.8754 23 11.98C23 13.0846 22.1046 13.98 21 13.98H20.91C20.2618 13.9814 19.6692 14.3605 19.41 14.98L19.4 15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">{t('benefits.feature6.title')}</h3>
            <p className="text-foreground/70">{t('benefits.feature6.description')}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
