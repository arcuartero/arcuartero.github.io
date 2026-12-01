import React from 'react';
import { Check } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { CALENDLY_URL, pagePath, type ServiceKey } from "@/site";
import { serviceUi } from "@/content/services";

const ServicesSection = () => {
  const { t } = useLanguage();

  return (
    <section id="services" className="section-padding bg-secondary relative overflow-hidden">
      
      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-16 fade-up">
          <div className="eyebrow mb-4">
            {t('services.badge')}
          </div>
          <h2 className="section-title mb-6">
            {t('services.title')}
          </h2>
          <p className="text-lg text-foreground/80 max-w-3xl mx-auto">
            {t('services.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <ServiceCard 
            title={t('services.google.title')}
            icon={
              <img 
                src="/img/google-ads.webp"
                width="40"
                height="40"
                loading="lazy"
                alt="Google Ads Logo" 
                className="w-11 h-11 object-contain"
              />
            } 
            description={t('services.google.description')}
            features={[
              t('services.google.feature1'),
              t('services.google.feature2'),
              t('services.google.feature3'),
              t('services.google.feature4')
            ]}
            metrics={[
              { label: t('services.google.metric1.label'), value: t('services.google.metric1.value') },
              { label: t('services.google.metric2.label'), value: t('services.google.metric2.value') },
              { label: t('services.google.metric3.label'), value: t('services.google.metric3.value') }
            ]}
            illustration={<SearchIllustration />}
            page="google-ads"
          />

          <ServiceCard 
            title={t('services.facebook.title')}
            icon={
              <svg className="w-11 h-11" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 17.9895 4.38823 22.954 10.125 23.8542V15.4688H7.07812V12H10.125V9.35625C10.125 6.34875 11.9165 4.6875 14.6576 4.6875C15.9705 4.6875 17.3438 4.92188 17.3438 4.92188V7.875H15.8306C14.34 7.875 13.875 8.80008 13.875 9.75V12H17.2031L16.6711 15.4688H13.875V23.8542C19.6118 22.954 24 17.9895 24 12Z" fill="#1877F2"/>
                <path d="M16.6711 15.4688L17.2031 12H13.875V9.75C13.875 8.80102 14.34 7.875 15.8306 7.875H17.3438V4.92188C17.3438 4.92188 15.9705 4.6875 14.6576 4.6875C11.9165 4.6875 10.125 6.34875 10.125 9.35625V12H7.07812V15.4688H10.125V23.8542C11.3674 24.0486 12.6326 24.0486 13.875 23.8542V15.4688H16.6711Z" fill="white"/>
              </svg>
            } 
            description={t('services.facebook.description')}
            features={[
              t('services.facebook.feature1'),
              t('services.facebook.feature2'),
              t('services.facebook.feature3'),
              t('services.facebook.feature4')
            ]}
            metrics={[
              { label: t('services.facebook.metric1.label'), value: t('services.facebook.metric1.value') },
              { label: t('services.facebook.metric2.label'), value: t('services.facebook.metric2.value') },
              { label: t('services.facebook.metric3.label'), value: t('services.facebook.metric3.value') }
            ]}
            illustration={<SocialIllustration />}
            page="facebook-ads"
          />
        </div>
      </div>
    </section>
  );
};

const QUERIES = { fr: 'plombier urgent', es: 'fontanero urgente', en: 'plumber near me' } as const;

const Rays = ({ className }: { className: string }) => (
  <g className={className}>
    <path d="M0 0 L8 -14" /><path d="M14 6 L28 -4" /><path d="M18 22 L34 18" />
  </g>
);

// Decorative, gently animated illustrations (hidden from screen readers).
const SearchIllustration = () => {
  const { language } = useLanguage();
  return (
    <svg viewBox="0 0 400 210" className="w-full max-w-[380px] mx-auto overflow-visible" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g stroke="hsl(var(--primary))" strokeWidth="4">
        <rect x="40" y="118" width="230" height="34" rx="17" fill="#fff" />
        <rect x="40" y="166" width="230" height="34" rx="17" fill="#fff" />
        <circle cx="62" cy="135" r="7" strokeWidth="3" /><path d="M67 140 L72 145" strokeWidth="3" />
        <circle cx="62" cy="183" r="7" strokeWidth="3" /><path d="M67 188 L72 193" strokeWidth="3" />
        <path d="M86 135 H170" strokeWidth="3" /><path d="M86 183 H220" strokeWidth="3" />
        <rect x="44" y="58" width="236" height="44" rx="22" fill="hsl(var(--accent))" />
        <circle cx="72" cy="78" r="9" strokeWidth="3.5" /><path d="M78 84 L85 91" strokeWidth="3.5" />
        <text x="98" y="88" fill="hsl(var(--navy))" stroke="none" fontSize="19" fontWeight="800" fontFamily="inherit" className="svc-type">{QUERIES[language]}</text>
      </g>
      <g className="svc-magnifier">
        <circle cx="318" cy="84" r="50" stroke="hsl(var(--primary))" strokeWidth="11" fill="hsl(0 0% 100% / 0.35)" />
        <path d="M354 120 L384 152" stroke="hsl(var(--primary))" strokeWidth="17" />
      </g>
      <g transform="translate(360 26)" stroke="hsl(var(--accent))" strokeWidth="7"><Rays className="svc-rays" /></g>
    </svg>
  );
};

const PostCard = ({ x, y, w, rotate, network, className }: { x: number; y: number; w: number; rotate: number; network: 'fb' | 'ig'; className: string }) => {
  const h = w * 1.18;
  return (
    <g className={className} style={{ transformOrigin: `${x + w / 2}px ${y + h / 2}px` }}>
      <g transform={`rotate(${rotate} ${x + w / 2} ${y + h / 2})`}>
        <rect x={x} y={y} width={w} height={h} rx="12" fill="#fff" stroke="hsl(var(--primary))" strokeWidth="4" />
        {network === 'fb' ? (
          <g transform={`translate(${x + 14} ${y + 12})`}><circle cx="13" cy="13" r="13" fill="hsl(var(--primary))" /><path d="M15 26 V15 H19 L20 11 H15 V8.5 C15 7.3 15.5 6.6 17 6.6 H20 V3 C19 2.8 17.8 2.7 16.6 2.7 C13 2.7 11 4.6 11 8 V11 H7.5 V15 H11 V26" fill="#fff" /></g>
        ) : (
          <g transform={`translate(${x + 14} ${y + 12})`} stroke="hsl(var(--primary))" strokeWidth="3" fill="none"><rect x="1" y="1" width="22" height="22" rx="7" /><circle cx="12" cy="12" r="5" /><circle cx="18" cy="6" r="1" fill="hsl(var(--primary))" /></g>
        )}
        <path d={`M${x + 50} ${y + 20} H${x + w - 16} M${x + 50} ${y + 30} H${x + w - 36}`} stroke="hsl(var(--primary))" strokeWidth="3" />
        <rect x={x + 12} y={y + 46} width={w - 24} height={w * 0.55} rx="6" fill="hsl(var(--accent))" stroke="hsl(var(--primary))" strokeWidth="3" />
        <path d={`M${x + 14} ${y + 46 + w * 0.5} L${x + w * 0.32} ${y + 46 + w * 0.25} L${x + w * 0.5} ${y + 46 + w * 0.42} L${x + w * 0.66} ${y + 46 + w * 0.3} L${x + w - 14} ${y + 46 + w * 0.5}`} stroke="hsl(var(--primary))" strokeWidth="3" />
        <circle cx={x + w * 0.66} cy={y + 46 + w * 0.15} r={w * 0.06} fill="#fff" stroke="hsl(var(--primary))" strokeWidth="3" />
        <g transform={`translate(${x + 14} ${y + h - 26})`} stroke="hsl(var(--primary))" strokeWidth="2.6" fill="none">
          <path d="M8 15 C-3 7 3 -1 8 4 C13 -1 19 7 8 15 Z" /><circle cx="30" cy="8" r="7" /><path d="M46 2 L60 7 L50 11 L47 18 Z" />
        </g>
      </g>
    </g>
  );
};

const SocialIllustration = () => (
  <svg viewBox="0 0 400 210" className="w-full max-w-[380px] mx-auto overflow-visible" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <PostCard x={70} y={30} w={150} rotate={-4} network="fb" className="svc-post-1" />
    <PostCard x={232} y={56} w={112} rotate={5} network="ig" className="svc-post-2" />
    <g transform="translate(40 34) scale(-1 1)" stroke="hsl(var(--accent))" strokeWidth="7"><Rays className="svc-rays" /></g>
  </svg>
);

interface ServiceCardProps {
  title: string;
  icon: React.ReactNode;
  illustration: React.ReactNode;
  description: string;
  features: string[];
  metrics: { label: string; value: string }[];
  page: ServiceKey;
}

const ServiceCard = ({ title, icon, illustration, description, features, metrics, page }: ServiceCardProps) => {
  const { t, language } = useLanguage();

  return (
    <div className="fade-up rounded-3xl border-2 border-primary bg-white p-6 md:p-8 flex flex-col">
      <div className="mb-6">{illustration}</div>
      <div className="flex items-center gap-4 mb-4">
        <span className="flex-shrink-0">{icon}</span>
        <h3 className="text-2xl md:text-[1.7rem] font-extrabold text-primary leading-tight">
          <a href={pagePath(page, language)} className="hover:underline underline-offset-4">{title}</a>
        </h3>
      </div>
      <p className="text-lg text-foreground/85 mb-5">{description}</p>
      <ul className="space-y-2.5 mb-7">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary text-white" aria-hidden="true">
              <Check className="h-3 w-3" strokeWidth={3.5} />
            </span>
            <span className="text-foreground/85">{feature}</span>
          </li>
        ))}
      </ul>
      <div className="grid grid-cols-3 gap-3 mb-8 mt-auto">
        {metrics.map((metric) => (
          <div key={metric.label} className="text-center">
            <div className="text-2xl md:text-3xl font-extrabold text-primary">{metric.value}</div>
            <div className="text-xs md:text-sm text-foreground/65 mt-1">{metric.label}</div>
          </div>
        ))}
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn-lime flex-1 text-sm sm:text-base">
          {t('contact.alternativecta')}
        </a>
        <a href={pagePath(page, language)} className="btn-ghost-light flex-1 border-primary text-sm sm:text-base">
          {serviceUi[language].learnMore}<span className="sr-only">: {title}</span>
        </a>
      </div>
    </div>
  );
};

export default ServicesSection;
