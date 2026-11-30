import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { legal, legalUi, LEGAL_UPDATED } from "@/content/legal";
import { serviceUi } from "@/content/services";
import { pagePath, type LegalKey } from "@/site";

const LegalPage = ({ doc }: { doc: LegalKey }) => {
  const { language } = useLanguage();
  const d = legal[doc][language];
  const ui = legalUi[language];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header />
      <main>
        <header className="hero-band pt-28 pb-12 md:pt-36 md:pb-16 px-4 sm:px-6 md:px-8">
          <div className="max-w-3xl mx-auto">
            <Breadcrumbs tone="dark" items={[{ name: serviceUi[language].home, href: pagePath('home', language) }, { name: d.title }]} />
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">{d.title}</h1>
            <p className="text-sm text-white/75">
              {ui.updated}: <time dateTime={LEGAL_UPDATED}>{ui.date}</time>
            </p>
          </div>
        </header>
        <article className="max-w-3xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16">
          {d.sections.map((section) => (
            <section key={section.title} className="mb-10">
              <h2 className="text-2xl font-extrabold text-primary mb-3">{section.title}</h2>
              {section.paragraphs?.map((p) => (
                <p key={p} className="text-foreground/80 mb-3 leading-relaxed">{p}</p>
              ))}
              {section.bullets && (
                <ul className="glass-card p-5 space-y-2 text-foreground/85 list-disc pl-10 marker:text-primary">
                  {section.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              )}
              {section.after?.map((p) => (
                <p key={p} className="text-foreground/80 mt-3 leading-relaxed">{p}</p>
              ))}
            </section>
          ))}
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default LegalPage;
