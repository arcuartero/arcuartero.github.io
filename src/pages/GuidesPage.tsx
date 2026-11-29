import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { guideMeta, guides, guidesUi } from "@/content/guides";
import { serviceUi } from "@/content/services";
import { GUIDE_PAGES, pagePath } from "@/site";

const GuidesPage = () => {
  const { language } = useLanguage();
  const ui = guidesUi[language];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header />
      <main className="container-tight pt-28 pb-16 md:pt-36">
        <Breadcrumbs items={[{ name: serviceUi[language].home, href: pagePath('home', language) }, { name: ui.nav }]} />
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">{ui.indexTitle}</h1>
        <p className="text-lg text-foreground/80 max-w-3xl mb-12">{ui.indexIntro}</p>
        <ul className="grid gap-6 md:grid-cols-3">
          {GUIDE_PAGES.map((key) => {
            const g = guides[key][language];
            return (
              <li key={key} className="glass-card p-6 flex flex-col">
                <h2 className="text-xl font-semibold mb-3">
                  <a href={pagePath(key, language)} className="hover:text-primary transition-colors">{g.title}</a>
                </h2>
                <p className="text-sm text-foreground/70 mb-4 flex-1">{g.metaDescription}</p>
                <p className="text-xs text-foreground/50 mb-4">{guideMeta[key].readingMinutes} {ui.minutes}</p>
                <a href={pagePath(key, language)} className="inline-flex items-center text-sm font-semibold text-primary hover:underline">
                  {ui.readGuide}
                  <ArrowRight className="ml-1 h-4 w-4" />
                </a>
              </li>
            );
          })}
        </ul>
      </main>
      <Footer />
    </div>
  );
};

export default GuidesPage;
