
import { useLanguage } from "@/contexts/LanguageContext";

const ProcessSection = () => {
  const { t } = useLanguage();
  
  return (
    <section id="process" className="section-padding relative overflow-hidden">
      
      <div className="container-tight relative">
        <div className="text-center mb-16 fade-up">
          <div className="eyebrow mb-4">
            {t('process.badge')}
          </div>
          <h2 className="section-title mb-6">
            {t('process.title')}
          </h2>
          <p className="text-lg text-foreground/80 max-w-3xl mx-auto">
            {t('process.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <ProcessStep 
            number="01"
            title={t('process.step1.title')}
            description={t('process.step1.description')}
            delay={1}
          />
          
          <ProcessStep 
            number="02"
            title={t('process.step2.title')}
            description={t('process.step2.description')}
            delay={2}
          />
          
          <ProcessStep 
            number="03"
            title={t('process.step3.title')}
            description={t('process.step3.description')}
            delay={3}
          />
          
          <ProcessStep 
            number="04"
            title={t('process.step4.title')}
            description={t('process.step4.description')}
            delay={4}
          />
        </div>

        <div className="mt-12 rounded-3xl hero-band p-8 md:p-10 fade-up-delay-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-extrabold text-white mb-4">{t('process.support.title')}</h3>
              <p className="text-white/85 mb-6">
                {t('process.support.description')}
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>{t('process.support.point1')}</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>{t('process.support.point2')}</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>{t('process.support.point3')}</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>{t('process.support.point4')}</span>
                </li>
              </ul>
            </div>
            <div className="aspect-video overflow-hidden rounded-xl bg-primary/5 flex items-center justify-center text-primary">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 10L12 14L16 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface ProcessStepProps {
  number: string;
  title: string;
  description: string;
  delay: number;
}

const ProcessStep = ({ number, title, description, delay }: ProcessStepProps) => {
  return (
    <div className={`glass-card p-6 fade-up-delay-${delay}`}>
      <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-accent text-navy font-extrabold text-lg mb-5">
        {number}
      </div>
      <h3 className="text-lg font-extrabold text-primary mb-2">{title}</h3>
      <p className="text-foreground/80 text-sm">{description}</p>
    </div>
  );
};

export default ProcessSection;
