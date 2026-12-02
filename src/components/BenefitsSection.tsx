import { BarChart3, ClipboardList, Mail, RefreshCw, Settings, UserCog } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const ICONS = [BarChart3, UserCog, Mail, ClipboardList, RefreshCw, Settings];

const BenefitsSection = () => {
  const { t } = useLanguage();

  return (
    <section id="benefits" className="section-padding relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 md:mb-16 fade-up">
          <div className="eyebrow mb-4">{t('benefits.badge')}</div>
          <h2 className="section-title">{t('benefits.title')}</h2>
          <span className="block mx-auto mt-4 mb-6 h-1.5 w-24 rounded-full bg-accent" aria-hidden="true" />
          <p className="text-lg text-foreground/80 max-w-3xl mx-auto">{t('benefits.description')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 lg:items-stretch">
          <div className="lg:col-span-5 fade-up lg:min-h-full">
            <img
              src="/img/panel-resultados-campanas.webp"
              alt=""
              width="1200"
              height="800"
              loading="lazy"
              decoding="async"
              className="w-full rounded-3xl object-cover shadow-xl shadow-navy/15 aspect-[4/3] lg:aspect-auto lg:h-full"
            />
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-9 content-center py-2 fade-up-delay-1">
            {ICONS.map((Icon, i) => (
              <div key={i} className="flex items-start gap-4">
                <Icon className="h-8 w-8 flex-shrink-0 text-primary mt-0.5" strokeWidth={2} aria-hidden="true" />
                <div>
                  <h3 className="text-xl font-extrabold text-primary mb-1.5">{t(`benefits.feature${i + 1}.title`)}</h3>
                  <p className="text-foreground/75">{t(`benefits.feature${i + 1}.description`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
