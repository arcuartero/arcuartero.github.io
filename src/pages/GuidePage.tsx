import { ArrowRight, Check, Target } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import RichText from "@/components/RichText";
import FaqList from "@/components/FaqList";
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
      <main>
        <article>
          <header className="hero-band pt-28 pb-14 md:pt-36 md:pb-20 px-4 sm:px-6 md:px-8">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-14 items-center">
              <div>
                <Breadcrumbs
                  tone="dark"
                  items={[
                    { name: sui.home, href: pagePath('home', language) },
                    { name: ui.nav, href: pagePath('guides', language) },
                    { name: g.title },
                  ]}
                />
                <div className="eyebrow-on-dark mb-5">{ui.nav}</div>
                <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] lg:leading-[1.06] font-extrabold tracking-tight text-white mb-6">{g.title}</h1>
                <p className="text-sm text-white/75">
                  {ui.by}{' '}
                  <a href={LINKEDIN_URL} rel="author noopener noreferrer" target="_blank" className="font-semibold underline-offset-4 hover:underline">
                    {OWNER_NAME}
                  </a>
                  {' · '}
                  {ui.published} <time dateTime={GUIDE_PUBLISHED}>{ui.date}</time>
                  {' · '}
                  {guideMeta[guide].readingMinutes} {ui.minutes}
                </p>
              </div>

              <section className="rounded-3xl bg-accent text-navy p-6 md:p-8 shadow-2xl shadow-navy/30" aria-labelledby="short-answer">
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-navy/80" aria-hidden="true">
                    <Target className="h-6 w-6" />
                  </span>
                  <h2 id="short-answer" className="text-xl md:text-2xl font-extrabold text-primary">{ui.shortAnswer}</h2>
                </div>
                <p className="text-base md:text-[1.05rem] leading-relaxed font-medium">{g.summary}</p>
              </section>
            </div>
          </header>

          <div className="max-w-3xl mx-auto px-4 sm:px-6 md:px-8 py-14 md:py-20">
            {g.sections.map((section) => (
              <section key={section.title} className="mb-14">
                <h2 className="section-title mb-6">{section.title}</h2>
                {section.paragraphs?.map((p) => (
                  <p key={p} className="text-lg text-foreground/80 mb-4 leading-relaxed"><RichText text={p} /></p>
                ))}
                {section.bullets && (
                  <ul className="space-y-3 mb-5">
                    {section.bullets.map((b) => (
                      <li key={b} className="glass-card p-4 flex items-start gap-3">
                        <span className="icon-tile h-9 w-9 rounded-lg"><Check className="w-5 h-5" aria-hidden="true" /></span>
                        <span className="text-foreground/85 pt-1.5"><RichText text={b} /></span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.numbered && (
                  <ol className="space-y-3 mb-5">
                    {section.numbered.map((item, i) => (
                      <li key={item} className="glass-card p-4 flex items-start gap-4">
                        <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-accent text-navy font-extrabold">{i + 1}</span>
                        <span className="text-foreground/85 leading-relaxed pt-1"><RichText text={item} /></span>
                      </li>
                    ))}
                  </ol>
                )}
                {section.table && (
                  <div className="overflow-x-auto mb-5 rounded-2xl border border-border">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-primary text-white">
                        <tr>
                          {section.table.headers.map((h, i) => (
                            <th key={`${h}-${i}`} scope="col" className="px-4 py-3 font-bold">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, r) => (
                          <tr key={row.join('|')} className={`align-top ${r % 2 ? 'bg-secondary' : 'bg-white'}`}>
                            {row.map((cell, i) =>
                              i === 0 ? (
                                <th key={i} scope="row" className="px-4 py-3 font-bold text-primary">{cell}</th>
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
                  <p key={p} className="text-lg text-foreground/80 mb-4 leading-relaxed"><RichText text={p} /></p>
                ))}
              </section>
            ))}

            <section className="mb-14">
              <h2 className="section-title mb-6">{sui.faqTitle}</h2>
              <FaqList items={g.faq} />
            </section>

            <aside className="hero-band rounded-3xl p-6 md:p-8 mb-14 flex flex-col sm:flex-row gap-6 items-start">
              <img src="/img/alberto-rodriguez-cuartero.webp" alt={OWNER_NAME} width="96" height="96" loading="lazy" className="w-24 h-24 rounded-2xl object-cover flex-shrink-0 border-4 border-accent" />
              <div>
                <p className="text-lg font-extrabold text-white">{OWNER_NAME}</p>
                <p className="text-sm text-white/80 mt-1 mb-5">{ui.authorBio}</p>
                <div className="flex flex-wrap items-center gap-4">
                  <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn-lime h-11 text-sm">
                    {sui.ctaButton}
                  </a>
                  <a href={pagePath(service, language)} className="inline-flex items-center text-sm font-bold hover:underline">
                    {ui.relatedService}: {services[service][language].name}
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </a>
                </div>
              </div>
            </aside>

            <nav aria-label={ui.otherGuides}>
              <h2 className="text-xl font-extrabold text-primary mb-4">{ui.otherGuides}</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {others.map((key) => (
                  <li key={key}>
                    <a href={pagePath(key, language)} className="glass-card h-full flex items-center justify-between gap-3 p-4 text-sm font-bold text-primary hover:bg-accent hover:text-navy transition-colors">
                      {guides[key][language].title}
                      <ArrowRight className="h-4 w-4 flex-shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default GuidePage;
