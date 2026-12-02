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
const AD_LABEL = { fr: 'Annonce', es: 'Anuncio', en: 'Ad' } as const;

const P = 'hsl(var(--primary))';
const L = 'hsl(var(--accent))';
const N = 'hsl(var(--navy))';

// Decorative, gently animated illustrations (hidden from screen readers).
const SearchIllustration = () => {
  const { language } = useLanguage();
  return (
    <svg viewBox="0 0 400 230" className="w-full max-w-[400px] mx-auto overflow-visible" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* browser window */}
      <rect x="20" y="10" width="300" height="210" rx="18" fill="#fff" stroke={P} strokeWidth="4" />
      <path d="M20 40 H320" stroke={P} strokeWidth="3" />
      <circle cx="40" cy="25" r="4" fill={P} /><circle cx="54" cy="25" r="4" fill={L} stroke={P} strokeWidth="1.5" /><circle cx="68" cy="25" r="4" fill="#fff" stroke={P} strokeWidth="2" />
      {/* search bar */}
      <rect x="38" y="54" width="264" height="34" rx="17" fill="#fff" stroke={P} strokeWidth="3" />
      <circle cx="58" cy="71" r="6.5" stroke={P} strokeWidth="3" /><path d="M63 76 L68 81" stroke={P} strokeWidth="3" />
      <text x="78" y="77" fill={N} fontSize="15" fontWeight="700" fontFamily="inherit">{QUERIES[language]}</text>
      <rect x="0" y="0" width="2.5" height="18" rx="1" fill={P} className="svc-caret" transform={`translate(${82 + QUERIES[language].length * 8} 62)`} />
      {/* sponsored result */}
      <g className="svc-ad">
        <rect x="38" y="100" width="264" height="58" rx="12" fill={L} stroke={P} strokeWidth="3" />
        <rect x="50" y="110" width="44" height="16" rx="8" fill={P} />
        <text x="72" y="122" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="800" fontFamily="inherit">{AD_LABEL[language]}</text>
        <path d="M102 118 H200" stroke={P} strokeWidth="3.5" />
        <path d="M50 138 H250 M50 147 H200" stroke={N} strokeWidth="2.5" opacity="0.6" />
      </g>
      {/* organic results */}
      <path d="M40 176 H190 M40 186 H260 M40 204 H170" stroke={P} strokeWidth="3" opacity="0.35" />
      {/* magnifier with glass shine */}
      <g className="svc-magnifier">
        <circle cx="318" cy="118" r="46" fill="hsl(0 0% 100% / 0.4)" stroke={P} strokeWidth="10" />
        <path d="M292 102 A30 30 0 0 1 312 88" stroke="#fff" strokeWidth="6" />
        <path d="M351 151 L382 182" stroke={P} strokeWidth="16" />
      </g>
      {/* click cursor */}
      <g className="svc-click">
        <path d="M236 128 L262 156 L249 156 L243 169 Z" fill={L} stroke={N} strokeWidth="2.5" />
        <path d="M228 120 L222 114 M236 116 L236 108 M244 120 L250 114" stroke={P} strokeWidth="3" className="svc-click-rays" />
      </g>
      {/* sparkle */}
      <g className="svc-rays" stroke={L} strokeWidth="6"><path d="M362 34 L370 20 M374 44 L388 36 M376 58 L392 58" /></g>
    </svg>
  );
};

const PostCard = ({ x, y, w, network, className, likes }: { x: number; y: number; w: number; network: 'fb' | 'ig'; className: string; likes: string }) => {
  const h = w * 1.25;
  const img = { x: x + 12, y: y + 44, w: w - 24, h: w * 0.62 };
  return (
    <g className={className}>
      <rect x={x} y={y} width={w} height={h} rx="14" fill="#fff" stroke={P} strokeWidth="4" />
      {network === 'fb' ? (
        <g transform={`translate(${x + 12} ${y + 10})`}><circle cx="12" cy="12" r="12" fill={P} /><path d="M14 24 V14 H17.5 L18.3 10.5 H14 V8.3 C14 7.2 14.5 6.5 15.8 6.5 H18.5 V3.3 C17.6 3.1 16.6 3 15.5 3 C12.3 3 10.4 4.8 10.4 7.9 V10.5 H7.2 V14 H10.4 V24" fill="#fff" /></g>
      ) : (
        <g transform={`translate(${x + 12} ${y + 10})`} stroke={P} strokeWidth="2.8"><rect x="1" y="1" width="22" height="22" rx="7" /><circle cx="12" cy="12" r="5" /><circle cx="18" cy="6" r="0.8" fill={P} /></g>
      )}
      <path d={`M${x + 44} ${y + 18} H${x + w - 18} M${x + 44} ${y + 28} H${x + w - 40}`} stroke={P} strokeWidth="3" />
      <rect x={img.x} y={img.y} width={img.w} height={img.h} rx="8" fill={L} stroke={P} strokeWidth="3" />
      <path d={`M${img.x + 4} ${img.y + img.h - 6} L${img.x + img.w * 0.32} ${img.y + img.h * 0.45} L${img.x + img.w * 0.52} ${img.y + img.h * 0.7} L${img.x + img.w * 0.68} ${img.y + img.h * 0.52} L${img.x + img.w - 4} ${img.y + img.h - 6}`} stroke={P} strokeWidth="3" />
      <circle cx={img.x + img.w * 0.72} cy={img.y + img.h * 0.26} r={w * 0.055} fill="#fff" stroke={P} strokeWidth="3" />
      <g transform={`translate(${x + 14} ${y + h - 24})`} stroke={P} strokeWidth="2.6">
        <path d="M8 14 C-2 7 3 -1 8 4 C13 -1 18 7 8 14 Z" fill={L} className="svc-like" />
        <circle cx="29" cy="8" r="6.5" /><path d="M44 2 L57 7 L48 10 L45 16 Z" />
      </g>
      <rect x={x + w - 48} y={y + h - 30} width="36" height="18" rx="9" fill={P} className="svc-count" />
      <text x={x + w - 30} y={y + h - 17.5} textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800" fontFamily="inherit">{likes}</text>
    </g>
  );
};

const Heart = ({ x, y, className }: { x: number; y: number; className: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <path className={className} d="M10 18 C-3 9 3 -1 10 5 C17 -1 23 9 10 18 Z" fill={L} stroke={P} strokeWidth="2.5" />
  </g>
);

const SocialIllustration = () => (
  <svg viewBox="0 0 400 230" className="w-full max-w-[400px] mx-auto overflow-visible" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <PostCard x={58} y={18} w={150} network="fb" className="svc-post-1" likes="+128" />
    <PostCard x={228} y={48} w={122} network="ig" className="svc-post-2" likes="+96" />
    <Heart x={196} y={150} className="svc-heart svc-heart-1" />
    <Heart x={340} y={120} className="svc-heart svc-heart-2" />
    <Heart x={40} y={120} className="svc-heart svc-heart-3" />
    <g className="svc-rays" stroke={L} strokeWidth="6"><path d="M38 34 L30 20 M26 44 L12 36 M24 58 L8 58" /></g>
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
