import { ArrowRight, Check, Quote, TrendingUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqList from "@/components/FaqList";
import RichText from "@/components/RichText";
import { services, serviceUi } from "@/content/services";
import { CALENDLY_URL, GUIDE_PAGES, pagePath, SERVICE_PAGES, type ServiceKey } from "@/site";
import { guideMeta, guides } from "@/content/guides";
import { calculator } from "@/content/calculator";

const ServicePage = ({ service }: { service: ServiceKey }) => {
  const { language } = useLanguage();
  const c = services[service][language];
  const ui = serviceUi[language];
  const home = pagePath('home', language);
  const others = SERVICE_PAGES.filter((key) => key !== service);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header />
      <main>
        <article>
          <header className="hero-band pt-28 pb-16 md:pt-36 md:pb-20 px-4 sm:px-6 md:px-8">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-10 lg:gap-14 items-center">
              <div>
                <Breadcrumbs tone="dark" items={[{ name: ui.home, href: home }, { name: ui.services, href: `${home}#services` }, { name: c.name }]} />
                <div className="eyebrow-on-dark mb-5">{c.badge}</div>
                <h1 className="text-4xl md:text-5xl lg:leading-[1.08] font-extrabold tracking-tight text-white mb-6">{c.h1}</h1>
                {c.intro.map((p) => (
                  <p key={p} className="text-lg text-white/85 mb-4">{p}</p>
                ))}
                <div className="flex flex-col sm:flex-row gap-3 mt-8">
                  <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn-lime">
                    {ui.ctaButton}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                  <a href={`${home}#contact`} className="btn-ghost-dark">
                    {ui.contactButton}
                  </a>
                </div>
              </div>

              <section className="rounded-3xl bg-accent text-navy p-6 md:p-8 shadow-2xl shadow-navy/30" aria-labelledby="results-title">
                <div className="flex items-center gap-3 mb-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-navy/80"><TrendingUp className="h-6 w-6" aria-hidden="true" /></span>
                  <h2 id="results-title" className="text-xl md:text-2xl font-extrabold text-primary">{c.resultsTitle}</h2>
                </div>
                <p className="text-sm font-medium mb-5">{c.resultsIntro}</p>
                <dl className="rounded-2xl bg-navy p-5 grid grid-cols-3 gap-3 text-center">
                  {c.metrics.map((m) => (
                    <div key={m.label}>
                      <dd className="text-2xl md:text-3xl font-extrabold text-accent">{m.value}</dd>
                      <dt className="text-xs text-white/80 mt-1">{m.label}</dt>
                    </div>
                  ))}
                </dl>
              </section>
            </div>
          </header>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-16 md:py-20 space-y-16 md:space-y-20">
            {c.sections.map((section) => (
              <section key={section.title}>
                <h2 className="section-title mb-6">{section.title}</h2>
                {section.paragraphs?.map((p) => (
                  <p key={p} className="text-lg text-foreground/80 mb-4 max-w-3xl leading-relaxed"><RichText text={p} /></p>
                ))}
                {section.bullets && (
                  <ul className="grid gap-4 md:grid-cols-2">
                    {section.bullets.map((b) => (
                      <li key={b} className="glass-card p-5 flex items-start gap-4">
                        <span className="icon-tile h-10 w-10"><Check className="w-5 h-5" aria-hidden="true" /></span>
                        <span className="text-foreground/85 pt-2"><RichText text={b} /></span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.steps && (
                  <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                    {section.steps.map((step, i) => (
                      <li key={step.title} className="glass-card p-6">
                        <div className="w-12 h-12 rounded-xl bg-accent text-navy flex items-center justify-center text-lg font-extrabold mb-5">{String(i + 1).padStart(2, '0')}</div>
                        <h3 className="text-lg font-extrabold text-primary mb-2">{step.title}</h3>
                        <p className="text-sm text-foreground/75">{step.text}</p>
                      </li>
                    ))}
                  </ol>
                )}
              </section>
            ))}

            {c.quote && (
              <figure className="callout-lime p-6 md:p-8 flex flex-col sm:flex-row gap-5 sm:items-center">
                <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl border-2 border-navy/80" aria-hidden="true"><Quote className="h-7 w-7" /></span>
                <span className="hidden sm:block self-stretch w-px bg-navy/40" aria-hidden="true"></span>
                <div>
                  <blockquote className="text-lg font-semibold leading-relaxed">“{c.quote.text}”</blockquote>
                  <figcaption className="mt-3 text-sm font-medium">— {c.quote.author} · {c.quote.context}</figcaption>
                </div>
              </figure>
            )}

            <section>
              <h2 className="section-title mb-6">{ui.faqTitle}</h2>
              <FaqList items={c.faq} />
            </section>

            <section className="hero-band rounded-3xl p-8 md:p-12 text-center">
              <h2 className="text-2xl md:text-4xl font-extrabold text-white mb-4">{ui.ctaTitle}</h2>
              <p className="mb-8 text-white/85 max-w-2xl mx-auto">{ui.ctaText}</p>
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn-lime">
                {ui.ctaButton}
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </section>

            <aside>
              <h2 className="text-xl font-extrabold text-primary mb-4">{ui.otherService}</h2>
              <ul className="grid gap-3 md:grid-cols-2">
                {others.map((key) => (
                  <li key={key}>
                    <a href={pagePath(key, language)} className="glass-card flex items-center justify-between gap-3 p-4 font-bold text-primary hover:bg-accent hover:text-navy transition-colors">
                      {services[key][language].name}
                      <ArrowRight className="h-4 w-4 flex-shrink-0" />
                    </a>
                  </li>
                ))}
                {service === 'google-ads' && (
                  <li>
                    <a href={pagePath('calculator', language)} className="glass-card flex items-center justify-between gap-3 p-4 font-bold text-primary hover:bg-accent hover:text-navy transition-colors">
                      {calculator[language].name}
                      <ArrowRight className="h-4 w-4 flex-shrink-0" />
                    </a>
                  </li>
                )}
                {GUIDE_PAGES.filter((key) => guideMeta[key].service === service).map((key) => (
                  <li key={key}>
                    <a href={pagePath(key, language)} className="glass-card flex items-center justify-between gap-3 p-4 font-bold text-primary hover:bg-accent hover:text-navy transition-colors">
                      {guides[key][language].title}
                      <ArrowRight className="h-4 w-4 flex-shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default ServicePage;
