import { ArrowRight, Check } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import RichText from "@/components/RichText";
import { GUIDE_PUBLISHED, guideMeta, guides, guidesUi } from "@/content/guides";
import { services, serviceUi } from "@/content/services";
import { CALENDLY_URL, GUIDE_PAGES, LINKEDIN_URL, OWNER_NAME, pagePath, type GuideKey } from "@/site";

const GuidePage = ({ guide }: { guide: GuideKey }) => {
  const { language } = useLanguage();
  const g = guides[guide][language];
  const ui = guidesUi[language];
  const sui = serviceUi[language];
  const service = guideMeta[guide].service;
  const others = GUIDE_PAGES.filter((key) => key !== guide);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header />
      <main className="container-tight pt-28 pb-16 md:pt-36">
        <article className="max-w-3xl">
          <Breadcrumbs
            items={[
              { name: sui.home, href: pagePath('home', language) },
              { name: ui.nav, href: pagePath('guides', language) },
              { name: g.title },
            ]}
          />
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">{g.title}</h1>
          <p className="text-sm text-foreground/60 mb-8">
            {ui.by}{' '}
            <a href={LINKEDIN_URL} rel="author noopener noreferrer" target="_blank" className="font-medium text-foreground/80 hover:text-primary">
              {OWNER_NAME}
            </a>
            {' · '}
            {ui.published} <time dateTime={GUIDE_PUBLISHED}>{ui.date}</time>
            {' · '}
            {guideMeta[guide].readingMinutes} {ui.minutes}
          </p>

          <section className="rounded-xl border-l-4 border-primary bg-primary/5 p-6 mb-12" aria-labelledby="short-answer">
            <h2 id="short-answer" className="text-sm font-semibold uppercase tracking-wide text-primary mb-2">{ui.shortAnswer}</h2>
            <p className="text-lg leading-relaxed">{g.summary}</p>
          </section>

          {g.sections.map((section) => (
            <section key={section.title} className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-5">{section.title}</h2>
              {section.paragraphs?.map((p) => (
                <p key={p} className="text-foreground/80 mb-4 leading-relaxed"><RichText text={p} /></p>
              ))}
              {section.bullets && (
                <ul className="space-y-3 mb-4">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-foreground/80"><RichText text={b} /></span>
                    </li>
                  ))}
                </ul>
              )}
              {section.numbered && (
                <ol className="space-y-4 mb-4 list-decimal pl-6 marker:font-bold marker:text-primary">
                  {section.numbered.map((item) => (
                    <li key={item} className="text-foreground/80 leading-relaxed pl-1"><RichText text={item} /></li>
                  ))}
                </ol>
              )}
              {section.table && (
                <div className="overflow-x-auto mb-4 rounded-lg border border-border">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-secondary">
                      <tr>
                        {section.table.headers.map((h, i) => (
                          <th key={`${h}-${i}`} scope="col" className="px-4 py-3 font-semibold">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row) => (
                        <tr key={row.join('|')} className="border-t border-border align-top">
                          {row.map((cell, i) =>
                            i === 0 ? (
                              <th key={i} scope="row" className="px-4 py-3 font-medium">{cell}</th>
                            ) : (
                              <td key={i} className="px-4 py-3 text-foreground/80">{cell}</td>
                            )
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {section.after?.map((p) => (
                <p key={p} className="text-foreground/80 mb-4 leading-relaxed"><RichText text={p} /></p>
              ))}
            </section>
          ))}

          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-5">{sui.faqTitle}</h2>
            <div className="space-y-6">
              {g.faq.map((item) => (
                <div key={item.q}>
                  <h3 className="text-lg font-semibold mb-2">{item.q}</h3>
                  <p className="text-foreground/80 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          <aside className="glass-card p-6 mb-12 flex flex-col sm:flex-row gap-6 items-start">
            <img src="/img/alberto-rodriguez-cuartero.webp" alt={OWNER_NAME} width="96" height="96" loading="lazy" className="w-24 h-24 rounded-full object-cover flex-shrink-0" />
            <div>
              <p className="font-semibold">{OWNER_NAME}</p>
              <p className="text-sm text-foreground/70 mt-1 mb-4">{ui.authorBio}</p>
              <div className="flex flex-wrap gap-4">
                <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                  {sui.ctaButton}
                </a>
                <a href={pagePath(service, language)} className="inline-flex items-center text-sm font-semibold text-primary hover:underline">
                  {ui.relatedService}: {services[service][language].name}
                  <ArrowRight className="ml-1 h-4 w-4" />
                </a>
              </div>
            </div>
          </aside>

          <nav aria-label={ui.otherGuides}>
            <h2 className="text-xl font-semibold mb-4">{ui.otherGuides}</h2>
            <ul className="space-y-2">
              {others.map((key) => (
                <li key={key}>
                  <a href={pagePath(key, language)} className="inline-flex items-center font-medium text-primary hover:underline">
                    {guides[key][language].title}
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default GuidePage;
