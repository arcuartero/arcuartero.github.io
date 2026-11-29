import { ArrowRight, Check } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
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
          <header className="relative pt-28 pb-12 md:pt-36 md:pb-16 bg-gradient-to-br from-primary/5 to-accent/5">
            <div className="container-tight">
              <Breadcrumbs items={[{ name: ui.home, href: home }, { name: ui.services, href: `${home}#services` }, { name: c.name }]} />
              <div className="inline-block mb-4 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">{c.badge}</div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 max-w-4xl">{c.h1}</h1>
              {c.intro.map((p) => (
                <p key={p} className="text-lg text-foreground/80 mb-4 max-w-3xl">{p}</p>
              ))}
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-6 text-base font-medium text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors">
                  {ui.ctaButton}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
                <a href={`${home}#contact`} className="inline-flex h-12 items-center justify-center rounded-md border border-input bg-background px-6 text-base font-medium hover:bg-secondary transition-colors">
                  {ui.contactButton}
                </a>
              </div>
            </div>
          </header>

          <div className="container-tight py-16 space-y-16">
            {c.sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-2xl md:text-3xl font-bold mb-6">{section.title}</h2>
                {section.paragraphs?.map((p) => (
                  <p key={p} className="text-foreground/80 mb-4 max-w-3xl leading-relaxed">{p}</p>
                ))}
                {section.bullets && (
                  <ul className="grid gap-3 md:grid-cols-2">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="text-foreground/80">{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.steps && (
                  <ol className="grid gap-6 md:grid-cols-4">
                    {section.steps.map((step, i) => (
                      <li key={step.title} className="glass-card p-6">
                        <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mb-4">{i + 1}</div>
                        <h3 className="font-semibold mb-2">{step.title}</h3>
                        <p className="text-sm text-foreground/70">{step.text}</p>
                      </li>
                    ))}
                  </ol>
                )}
              </section>
            ))}

            <section className="glass-card p-8">
              <h2 className="text-2xl md:text-3xl font-bold mb-3">{c.resultsTitle}</h2>
              <p className="text-foreground/80 mb-8">{c.resultsIntro}</p>
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
                {c.metrics.map((m) => (
                  <div key={m.label}>
                    <dd className="text-3xl md:text-4xl font-bold text-primary mb-1">{m.value}</dd>
                    <dt className="text-sm text-foreground/70">{m.label}</dt>
                  </div>
                ))}
              </dl>
              {c.quote && (
                <figure className="mt-10 border-l-4 border-primary pl-6">
                  <blockquote className="italic text-foreground/90">“{c.quote.text}”</blockquote>
                  <figcaption className="mt-3 text-sm text-foreground/60">— {c.quote.author} · {c.quote.context}</figcaption>
                </figure>
              )}
            </section>

            <section>
              <h2 className="text-2xl md:text-3xl font-bold mb-6">{ui.faqTitle}</h2>
              <div className="space-y-4">
                {c.faq.map((item) => (
                  <details key={item.q} className="glass-card p-6 group">
                    <summary className="font-semibold cursor-pointer list-none flex justify-between gap-4">
                      <h3 className="text-base">{item.q}</h3>
                      <span className="text-primary group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
                    </summary>
                    <p className="mt-4 text-foreground/80 leading-relaxed">{item.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <section className="rounded-2xl bg-primary text-primary-foreground p-8 md:p-12 text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">{ui.ctaTitle}</h2>
              <p className="mb-8 opacity-90 max-w-2xl mx-auto">{ui.ctaText}</p>
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center rounded-md bg-background text-foreground px-6 font-medium hover:bg-secondary transition-colors">
                {ui.ctaButton}
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </section>

            <aside>
              <h2 className="text-xl font-semibold mb-4">{ui.otherService}</h2>
              <ul className="flex flex-col gap-3">
                {others.map((key) => (
                  <li key={key}>
                    <a href={pagePath(key, language)} className="inline-flex items-center font-medium text-primary hover:underline">
                      {services[key][language].name}
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </a>
                  </li>
                ))}
                {service === 'google-ads' && (
                  <li>
                    <a href={pagePath('calculator', language)} className="inline-flex items-center font-medium text-primary hover:underline">
                      {calculator[language].name}
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </a>
                  </li>
                )}
                {GUIDE_PAGES.filter((key) => guideMeta[key].service === service).map((key) => (
                  <li key={key}>
                    <a href={pagePath(key, language)} className="inline-flex items-center font-medium text-primary hover:underline">
                      {guides[key][language].title}
                      <ArrowRight className="ml-1 h-4 w-4" />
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
