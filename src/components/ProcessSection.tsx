import { Check } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const PHOTOS = ['analisis', 'estrategia', 'implementacion', 'optimizacion'];

const ProcessSection = () => {
  const { t } = useLanguage();

  return (
    <section id="process" className="section-padding relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-12 fade-up">
          <div className="eyebrow mb-4">{t('process.badge')}</div>
          <h2 className="section-title mb-6">{t('process.title')}</h2>
          <p className="text-lg text-foreground/80 max-w-3xl mx-auto">{t('process.description')}</p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PHOTOS.map((photo, i) => (
            <li key={photo} className="fade-up">
              <img
                src={`/img/proceso-${photo}.webp`}
                alt=""
                width="560"
                height="560"
                loading="lazy"
                decoding="async"
                className="w-full aspect-square rounded-2xl object-cover shadow-lg shadow-navy/10 mb-4"
              />
              <div className="flex items-center gap-3 mb-2">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-accent text-navy font-extrabold">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-lg font-extrabold text-primary leading-tight">{t(`process.step${i + 1}.title`)}</h3>
              </div>
              <p className="text-foreground/75">{t(`process.step${i + 1}.description`)}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 rounded-3xl border-2 border-primary/15 bg-white p-8 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-0 md:divide-x divide-border fade-up">
          <div className="md:pr-10">
            <h3 className="text-2xl md:text-3xl font-extrabold text-primary mb-4">{t('process.support.title')}</h3>
            <p className="text-lg text-foreground/80">{t('process.support.description')}</p>
          </div>
          <ul className="md:pl-10 divide-y divide-border">
            {[1, 2, 3, 4].map((n) => (
              <li key={n} className="flex items-center gap-3 py-3">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-accent text-navy" aria-hidden="true">
                  <Check className="h-3.5 w-3.5" strokeWidth={3.5} />
                </span>
                <span className="text-foreground/85">{t(`process.support.point${n}`)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
