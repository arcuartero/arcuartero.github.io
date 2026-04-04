
import { useState } from 'react';
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { t } = useLanguage();

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section-padding bg-secondary relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-80 h-80 rounded-full bg-primary/5 blur-3xl"></div>
        <div className="absolute bottom-0 left-1/3 w-64 h-64 rounded-full bg-accent/5 blur-3xl"></div>
      </div>
      
      <div className="container-tight relative">
        <div className="text-center mb-16 fade-up">
          <div className="inline-block mb-4 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
            {t('faq.badge')}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {t('faq.title')}
          </h2>
          <p className="text-lg text-foreground/80 max-w-3xl mx-auto">
            {t('faq.description')}
          </p>
        </div>

        <div className="space-y-4 scale-in">
          <FaqItem 
            question={t('faq.question1')} 
            answer={t('faq.answer1')} 
            index={0} 
            openIndex={openIndex} 
            toggleFaq={toggleFaq} 
          />
          <FaqItem 
            question={t('faq.question2')} 
            answer={t('faq.answer2')} 
            index={1} 
            openIndex={openIndex} 
            toggleFaq={toggleFaq} 
          />
          <FaqItem 
            question={t('faq.question3')} 
            answer={t('faq.answer3')} 
            index={2} 
            openIndex={openIndex} 
            toggleFaq={toggleFaq} 
          />
          <FaqItem 
            question={t('faq.question4')} 
            answer={t('faq.answer4')} 
            index={3} 
            openIndex={openIndex} 
            toggleFaq={toggleFaq} 
          />
          <FaqItem 
            question={t('faq.question5')} 
            answer={t('faq.answer5')} 
            index={4} 
            openIndex={openIndex} 
            toggleFaq={toggleFaq} 
          />
        </div>

        <div className="mt-16 text-center fade-up-delay-3">
          <h3 className="text-xl md:text-2xl font-semibold mb-4">
            {t('faq.unanswered')}
          </h3>
          <p className="text-foreground/80 mb-6">
            {t('faq.contactprompt')}
          </p>
          <a 
            href="#contact" 
            className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 py-2 text-base font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors"
          >
            {t('faq.contactcta')}
          </a>
        </div>
      </div>
    </section>
  );
};

interface FaqItemProps {
  question: string;
  answer: string;
  index: number;
  openIndex: number | null;
  toggleFaq: (index: number) => void;
}

const FaqItem = ({ question, answer, index, openIndex, toggleFaq }: FaqItemProps) => {
  return (
    <div className="glass-card transition-all duration-300 overflow-hidden">
      <button
        onClick={() => toggleFaq(index)}
        className="flex justify-between items-center w-full p-6 text-left font-medium"
      >
        <span>{question}</span>
        <span className={cn(
          "ml-2 flex-shrink-0 h-6 w-6 rounded-full flex items-center justify-center transition-transform duration-300",
          openIndex === index ? "rotate-180" : ""
        )}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      </button>
      <div
        className={cn(
          "overflow-hidden transition-all duration-300 px-6",
          openIndex === index ? "max-h-96 pb-6" : "max-h-0"
        )}
      >
        <div className="text-foreground/80">
          {answer}
        </div>
      </div>
    </div>
  );
};

export default FaqSection;
