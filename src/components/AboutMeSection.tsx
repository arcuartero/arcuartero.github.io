
import { BadgeCheck, Award, TrendingUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const AboutMeSection = () => {
  const { t } = useLanguage();
  // "Name, role" -> name as the heading, role underneath.
  const [name, ...rest] = t('about.subtitle').split(', ');
  const roleText = rest.join(', ');
  const role = roleText.charAt(0).toUpperCase() + roleText.slice(1);
  
  return (
    <section id="about" className="section-padding !pt-4 md:!pt-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-14 items-center">
          <div className="md:col-span-5 fade-up">
            <img alt={t('about.image.alt')} src="/img/alberto-rodriguez-cuartero-portatil.webp" width="900" height="900" loading="lazy" decoding="async" className="w-full aspect-square rounded-3xl object-cover shadow-xl shadow-navy/15" />
          </div>

          <div className="md:col-span-7 fade-up-delay-1">
            <h2 className="section-title mb-2">{name}</h2>
            <p className="text-xl md:text-2xl font-extrabold text-primary mb-6">{role}</p>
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
