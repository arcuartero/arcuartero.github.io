import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

const testimonials = [{
  id: 1,
  name: "tasadorpro",
  location: "Puerto Rico",
  quote: "Excelente experiencia y comunicación con Alberto. Conoce lo que hace y se esmera en soluciones. Lo recomiendo y continuaré utilizando sus servicios.",
  quoteEn: "Excellent experience and communication with Alberto. He knows what he is doing and strives for solutions. I recommend him and will continue to use his services.",
  countryCode: "PR",
  rating: 5
}, {
  id: 2,
  name: "tedmaster_org",
  location: "Senegal",
  quote: "Il est aimable, accessible et sans oublier disponible. Il fait un travail de qualité en peu de temps. Je continue la collaboration avec lui. Il est formidable.",
  quoteEn: "Il est aimable, accessible et sans oublier disponible. Il fait un travail de qualité en peu de temps. Je continue la collaboration avec lui. Il est formidable.",
  countryCode: "SN",
  rating: 5
}, {
  id: 3,
  name: "pulsetto",
  location: "Lituania",
  quote: "Alberto did a great job with our Google Ads campaign for the Spanish market. He really understood our audience and delivered thoughtful, well-structured ads that hit the mark. Thanks for your help!",
  quoteEn: "Alberto did a great job with our Google Ads campaign for the Spanish market. He really understood our audience and delivered thoughtful, well-structured ads that hit the mark. Thanks for your help!",
  countryCode: "LT",
  rating: 5
}, {
  id: 4,
  name: "shogix",
  location: "Canadá",
  quote: "Alberto was proactive and efficient and helped to resolve unseen issues with our website. High level of professionalism with very good communication. I recommend him without hesitation.",
  quoteEn: "Alberto was proactive and efficient and helped to resolve unseen issues with our website. High level of professionalism with very good communication. I recommend him without hesitation.",
  countryCode: "CA",
  rating: 5
}, {
  id: 5,
  name: "salvatorecipoll",
  location: "Reino Unido",
  quote: "Isn't first time I work with him. And always very professional and quick job delivering. Thanks",
  quoteEn: "Isn't first time I work with him. And always very professional and quick job delivering. Thanks",
  countryCode: "GB",
  rating: 5
}, {
  id: 6,
  name: "coraliefoucault",
  location: "Francia",
  quote: "Je suis ravie par la résultat de ma commande. Il a été réactif, a bien ciblé nos demandes. Je recommande les yeux fermés !",
  quoteEn: "Je suis ravie par la résultat de ma commande. Il a été réactif, a bien ciblé nos demandes. Je recommande les yeux fermés !",
  countryCode: "FR",
  rating: 4.3
}, {
  id: 7,
  name: "giskala704",
  location: "Dinamarca",
  quote: "I worked with Alberto on setting up LinkedIn ads and am thrilled with the results. He was responsive, professional, and knowledgeable throughout the process. Alberto took the time to understand my goals and created a tailored strategy that was both effective and efficient.",
  quoteEn: "I worked with Alberto on setting up LinkedIn ads and am thrilled with the results. He was responsive, professional, and knowledgeable throughout the process. Alberto took the time to understand my goals and created a tailored strategy that was both effective and efficient.",
  countryCode: "DK",
  rating: 5
}, {
  id: 8,
  name: "Salvador Valencia",
  location: "España",
  quote: "Muy profesional, ha hecho más lo que decías hacer. Lo recomendaría un millón de veces. Un trabajo echo perfectamente y con mucha profesionalidad",
  quoteEn: "Very professional, he did more than you said he would do. I would recommend him a million times. A job perfectly done and with great professionalism",
  countryCode: "ES",
  rating: 5
}, {
  id: 9,
  name: "CircleClub",
  location: "United States",
  quote: "Alberto es mi arma secreta. Muchas gracias por todo otra vez por nuestra empresa.",
  quoteEn: "Alberto is my secret weapon. Thank you very much for everything again for our company.",
  countryCode: "US",
  rating: 5
}];

const TestimonialsSection = () => {
  const {
    t,
    language
  } = useLanguage();

  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateEdges = () => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 8);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
  };

  // Move by one card.
  const scroll = (direction: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: direction * (card.offsetWidth + 20), behavior: 'smooth' });
  };

  const getLocalizedQuote = testimonial => {
    if (language === 'en' && testimonial.quoteEn) {
      return testimonial.quoteEn;
    }
    return testimonial.quote;
  };

  const renderStars = rating => {
    const fullStars = Math.floor(rating);
    const partialStar = rating % 1;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(<svg key={`full-${i}`} className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>);
    }

    if (partialStar > 0) {
      stars.push(<svg key="partial" className="w-5 h-5 text-yellow-500" viewBox="0 0 20 20">
          <defs>
            <linearGradient id={`partialFill`}>
              <stop offset={`${partialStar * 100}%`} stopColor="currentColor" />
              <stop offset={`${partialStar * 100}%`} stopColor="#D1D5DB" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <path fill={`url(#partialFill)`} d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>);
    }
    return stars;
  };

  return <section id="testimonials" className="section-padding bg-navy text-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 fade-up">
          <div className="max-w-3xl">
            <div className="eyebrow-on-dark mb-4">
              {t('testimonials.badge')}
            </div>
            <h2 className="section-title !text-white mb-4">
              {t('testimonials.title')}
            </h2>
            <p className="text-lg text-white/80">
              {t('testimonials.description')}
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <button type="button" onClick={() => scroll(-1)} disabled={atStart} aria-label="Previous" className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-navy transition hover:brightness-95 disabled:opacity-30 disabled:cursor-not-allowed">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => scroll(1)} disabled={atEnd} aria-label="Next" className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-navy transition hover:brightness-95 disabled:opacity-30 disabled:cursor-not-allowed">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div ref={track} onScroll={updateEdges} className="no-scrollbar flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2" tabIndex={0} aria-label={t('testimonials.title')}>
          {testimonials.map(testimonial => <figure key={testimonial.id} className="snap-start flex-shrink-0 w-[85%] sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.84rem)] rounded-2xl bg-white text-foreground p-6 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="flex">
                  {renderStars(testimonial.rating)}
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-navy" aria-hidden="true"><Quote className="h-5 w-5" /></span>
              </div>
              <blockquote className="text-base leading-relaxed text-foreground/85 flex-1">
                {getLocalizedQuote(testimonial)}
              </blockquote>
              <figcaption className="flex items-center gap-3 mt-6 pt-5 border-t border-border">
                <div className="w-10 h-10 rounded-full bg-secondary overflow-hidden flex-shrink-0">
                  <img src={`https://flagcdn.com/${testimonial.countryCode.toLowerCase()}.svg`} alt={`${testimonial.location} flag`} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="font-extrabold text-primary">{testimonial.name}</div>
                  <div className="text-sm text-foreground/70">{testimonial.location}</div>
                </div>
              </figcaption>
            </figure>)}
        </div>
      </div>
    </section>;
};

export default TestimonialsSection;
