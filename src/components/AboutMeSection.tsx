
import { Button } from "@/components/ui/button";
import { BadgeCheck, Award, TrendingUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const AboutMeSection = () => {
  const { t } = useLanguage();
  
  return (
    <section id="about" className="section-padding bg-secondary/30">
      <div className="container-tight">
        <h2 
          dangerouslySetInnerHTML={{
            __html: t('about.subtitle').replace('<span>', '<span class="text-primary">').replace('</span>', '</span>')
          }} 
          className="text-3xl md:text-4xl font-bold tracking-tight mb-12 mt-2 text-center fade-up mx-0"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-24 items-center">
          <div className="md:col-span-5 flex justify-center md:justify-start fade-up order-1 md:order-none">
            <div className="relative">
              <div className="absolute inset-0 rounded-xl border-8 border-primary/20 -rotate-6 scale-105"></div>
              <div className="relative overflow-hidden w-full max-w-[400px] aspect-square rounded-xl border-4 border-background shadow-xl">
                <img alt={t('about.image.alt')} src="/img/alberto-rodriguez-cuartero.webp" width="800" height="800" loading="lazy" decoding="async" className="w-full h-full rounded-lg object-contain" />
              </div>
            </div>
          </div>
          
          <div className="md:col-span-7 fade-up-delay-1 order-2 md:order-none">
            <p className="text-lg text-foreground/80 mb-6">
              {t('about.description')}
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="mt-1 p-1.5 rounded-full bg-primary/10 text-primary">
                  <BadgeCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">{t('about.credential1.title')}</h4>
                  <p className="text-foreground/70">{t('about.credential1.description')}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="mt-1 p-1.5 rounded-full bg-primary/10 text-primary">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">{t('about.credential2.title')}</h4>
                  <p className="text-foreground/70">{t('about.credential2.description')}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="mt-1 p-1.5 rounded-full bg-primary/10 text-primary">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">{t('about.credential3.title')}</h4>
                  <p className="text-foreground/70">{t('about.credential3.description')}</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="w-full sm:w-auto" size="lg" asChild>
                <a href="https://calendly.com/arcuartero/30min">{t('about.cta.primary')}</a>
              </Button>
              <Button variant="outline" className="w-full sm:w-auto" size="lg" asChild>
                <a href="#testimonials">{t('about.cta.secondary')}</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMeSection;
