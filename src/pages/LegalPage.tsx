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
      <main className="container-tight pt-28 pb-16 md:pt-36">
        <article className="max-w-3xl">
          <Breadcrumbs items={[{ name: serviceUi[language].home, href: pagePath('home', language) }, { name: d.title }]} />
          <h1 className="text-3xl md:text-4xl font-bold mb-3">{d.title}</h1>
          <p className="text-sm text-foreground/60 mb-10">
            {ui.updated}: <time dateTime={LEGAL_UPDATED}>{ui.date}</time>
          </p>
          {d.sections.map((section) => (
            <section key={section.title} className="mb-8">
              <h2 className="text-xl font-semibold mb-3">{section.title}</h2>
              {section.paragraphs?.map((p) => (
                <p key={p} className="text-foreground/80 mb-3 leading-relaxed">{p}</p>
              ))}
              {section.bullets && (
                <ul className="list-disc pl-6 space-y-2 text-foreground/80">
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
