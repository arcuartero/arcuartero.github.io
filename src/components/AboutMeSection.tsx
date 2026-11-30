
import { BadgeCheck, Award, TrendingUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const AboutMeSection = () => {
  const { t } = useLanguage();
  
  return (
    <section id="about" className="section-padding">
      <div className="container-tight">
        <h2 
          dangerouslySetInnerHTML={{
            __html: t('about.subtitle').replace('<span>', '<span class="text-primary">').replace('</span>', '</span>')
          }} 
          className="section-title mb-12 mt-2 text-center fade-up"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-24 items-center">
          <div className="md:col-span-5 flex justify-center md:justify-start fade-up order-1 md:order-none">
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-accent -rotate-3 scale-[1.03]"></div>
              <div className="relative overflow-hidden w-full max-w-[400px] aspect-square rounded-3xl border-4 border-white bg-white shadow-xl shadow-navy/15">
                <img alt={t('about.image.alt')} src="/img/alberto-rodriguez-cuartero.webp" width="800" height="800" loading="lazy" decoding="async" className="w-full h-full rounded-[1.25rem] object-cover" />
              </div>
            </div>
          </div>
          
          <div className="md:col-span-7 fade-up-delay-1 order-2 md:order-none">
            <p className="text-lg text-foreground/80 mb-6">
              {t('about.description')}
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <div className="icon-tile">
                  <BadgeCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-primary">{t('about.credential1.title')}</h3>
                  <p className="text-foreground/70">{t('about.credential1.description')}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="icon-tile">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-primary">{t('about.credential2.title')}</h3>
                  <p className="text-foreground/70">{t('about.credential2.description')}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="icon-tile">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-primary">{t('about.credential3.title')}</h3>
                  <p className="text-foreground/70">{t('about.credential3.description')}</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a className="btn-blue w-full sm:w-auto" href="https://calendly.com/arcuartero/30min">{t('about.cta.primary')}</a>
              <a className="btn-ghost-light w-full sm:w-auto" href="#testimonials">{t('about.cta.secondary')}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMeSection;
