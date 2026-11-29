import React from 'react';
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";
import { CALENDLY_URL, pagePath, type ServiceKey } from "@/site";
import { serviceUi } from "@/content/services";

const ServicesSection = () => {
  const { t } = useLanguage();

  return (
    <section id="services" className="section-padding bg-secondary relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 left-1/4 w-64 h-64 rounded-full bg-primary/5 blur-3xl"></div>
        <div className="absolute bottom-0 right-1/3 w-96 h-96 rounded-full bg-accent/5 blur-3xl"></div>
      </div>
      
      <div className="container-tight relative">
        <div className="text-center mb-16 fade-up">
          <div className="inline-block mb-4 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
            {t('services.badge')}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {t('services.title')}
          </h2>
          <p className="text-lg text-foreground/80 max-w-3xl mx-auto">
            {t('services.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          <ServiceCard 
            title={t('services.google.title')}
            icon={
              <img 
                src="/img/google-ads.webp"
                width="40"
                height="40"
                loading="lazy"
                alt="Google Ads Logo" 
                className="w-10 h-10 object-contain"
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
            color="primary"
            isLeft={true}
            page="google-ads"
          />

          <ServiceCard 
            title={t('services.facebook.title')}
            icon={
              <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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
            color="accent"
            isLeft={false}
            page="facebook-ads"
          />
        </div>
      </div>
    </section>
  );
};

interface ServiceCardProps {
  title: string;
  icon: React.ReactNode;
  description: string;
  features: string[];
  metrics: { label: string; value: string }[];
  color: "primary" | "accent";
  isLeft: boolean;
  page: ServiceKey;
}

const ServiceCard = ({ title, icon, description, features, metrics, color, isLeft, page }: ServiceCardProps) => {
  const { t, language } = useLanguage();
  const isAnimLeft = isLeft ? "fade-in-right" : "fade-in-left";
  const bgColor = color === "primary" ? "bg-primary/5" : "bg-accent/5";
  const iconColor = color === "primary" ? "text-primary" : "text-accent";

  return (
    <div className={cn("glass-card p-8 relative", isAnimLeft)}>
      <div className={cn("absolute top-0 -left-4 right-0 h-1 rounded-full", color === "primary" ? "bg-primary" : "bg-accent")}></div>
      <div className="flex items-center mb-6">
        <div className={cn("flex-shrink-0 w-16 h-16 flex items-center justify-center rounded-xl", bgColor, iconColor)}>
          {icon}
        </div>
        <h3 className="text-2xl font-bold ml-4"><a href={pagePath(page, language)} className="hover:text-primary transition-colors">{title}</a></h3>
      </div>
      
      <p className="text-foreground/80 mb-6">
        {description}
      </p>
      
      <ul className="space-y-2 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <svg className={cn("w-5 h-5 mr-2 flex-shrink-0 mt-0.5", color === "primary" ? "text-primary" : "text-accent")} viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-sm">{feature}</span>
          </li>
        ))}
      </ul>
      
      <div className="grid grid-cols-3 gap-4 mb-8">
        {metrics.map((metric, index) => (
          <div key={index} className="text-center">
            <div className={cn("text-xl md:text-2xl font-bold mb-1", color === "primary" ? "text-primary" : "text-accent")}>
              {metric.value}
            </div>
            <div className="text-xs text-foreground/60">
              {metric.label}
            </div>
          </div>
        ))}
      </div>
      
      <div className="flex flex-wrap gap-x-6 gap-y-3">
        <a
          href={pagePath(page, language)}
          className={cn("inline-flex items-center text-sm font-semibold hover:underline", color === "primary" ? "text-primary" : "text-accent")}
        >
          {serviceUi[language].learnMore}: {title}
          <ArrowRight className="ml-1 h-4 w-4" />
        </a>
        <a
          href={CALENDLY_URL}
          className="inline-flex items-center text-sm font-medium hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t('contact.alternativecta')}
          <ArrowRight className="ml-1 h-4 w-4" />
        </a>
      </div>
    </div>
  );
};

export default ServicesSection;
