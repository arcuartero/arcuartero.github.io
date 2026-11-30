import { ArrowRight, Clock, TrendingUp, Users } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { CALENDLY_URL } from "@/site";

const HeroSection = () => {
  const { t } = useLanguage();

  const stats = [
    { icon: TrendingUp, title: t("hero.stat1.title"), description: t("hero.stat1.description") },
    { icon: Clock, title: t("hero.stat2.title"), description: t("hero.stat2.description") },
    { icon: Users, title: t("hero.stat3.title"), description: t("hero.stat3.description") },
  ];

  return (
    <>
      <section className="hero-band pt-28 pb-16 md:pt-36 md:pb-24 px-4 sm:px-6 md:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="fade-up">
            <div className="eyebrow-on-dark mb-5">{t("hero.badge")}</div>
            <h1
              className="text-4xl lg:text-[3.4rem] lg:leading-[1.05] font-extrabold tracking-tight text-white mb-6"
              dangerouslySetInnerHTML={{
                __html: t("hero.title").replace(/<span>(.*?)<\/span>/, '<span class="text-accent">$1</span>'),
              }}
            ></h1>
            <p className="text-lg text-white/85 mb-8 max-w-xl">{t("hero.description")}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={CALENDLY_URL} className="btn-lime w-full sm:w-auto">
                {t("hero.cta.primary")}
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
              <a href="#services" className="btn-ghost-dark w-full sm:w-auto">
                {t("hero.cta.secondary")}
              </a>
            </div>
          </div>

          <div className="fade-in-left">
            <div className="rounded-3xl bg-accent p-6 md:p-8 shadow-2xl shadow-navy/30">
              <img
                alt={t("hero.image.alt")}
                className="w-full max-w-md mx-auto"
                src="/img/publicidad-digital.webp"
                width="746"
                height="438"
                {...{ fetchpriority: "high" }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 md:px-8 py-12 md:py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5 fade-up-delay-2">
          {stats.map(({ icon: Icon, title, description }) => (
            <div key={title} className="glass-card p-6 flex items-start gap-4">
              <span className="icon-tile">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-lg font-extrabold text-primary mb-1">{title}</p>
                <p className="text-sm text-foreground/75">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default HeroSection;
