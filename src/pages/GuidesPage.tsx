import { ArrowRight, Calculator, Clock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { guideMeta, guides, guidesUi } from "@/content/guides";
import { serviceUi } from "@/content/services";
import { calculator } from "@/content/calculator";
import { GUIDE_PAGES, pagePath } from "@/site";

const GuidesPage = () => {
  const { language } = useLanguage();
  const ui = guidesUi[language];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header />
      <main>
        <header className="hero-band pt-28 pb-14 md:pt-36 md:pb-20 px-4 sm:px-6 md:px-8">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-14 items-center">
            <div>
              <Breadcrumbs tone="dark" items={[{ name: serviceUi[language].home, href: pagePath('home', language) }, { name: ui.nav }]} />
              <div className="eyebrow-on-dark mb-5">{ui.nav}</div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">{ui.indexTitle}</h1>
              <p className="text-lg text-white/85 max-w-2xl">{ui.indexIntro}</p>
            </div>
            <div className="relative rounded-3xl bg-accent text-navy p-6 md:p-8 shadow-2xl shadow-navy/30">
              <div className="flex items-center gap-3 mb-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-navy/80" aria-hidden="true">
                  <Calculator className="h-6 w-6" />
                </span>
                <h2 className="text-xl md:text-2xl font-extrabold text-primary">
                  <a href={pagePath('calculator', language)} className="after:absolute after:inset-0 hover:underline !text-primary">{calculator[language].name}</a>
                </h2>
              </div>
              <p className="text-sm font-medium mb-5">{calculator[language].intro}</p>
              <span className="inline-flex items-center rounded-full bg-navy px-5 h-11 text-sm font-bold text-white" aria-hidden="true">
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </div>
        </header>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-14 md:py-20">
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {GUIDE_PAGES.map((key) => {
              const g = guides[key][language];
              return (
                <li key={key} className="glass-card p-6 flex flex-col relative transition-transform hover:-translate-y-1">
                  <span className="eyebrow self-start mb-4 !bg-white">{ui.nav}</span>
                  <h2 className="text-xl font-extrabold text-primary mb-3">
                    <a href={pagePath(key, language)} className="after:absolute after:inset-0">{g.title}</a>
                  </h2>
                  <p className="text-sm text-foreground/75 mb-5 flex-1">{g.metaDescription}</p>
                  <p className="flex items-center gap-2 text-xs font-semibold text-primary">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    {guideMeta[key].readingMinutes} {ui.minutes}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default GuidesPage;
