
import React from "react";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useIsMobile } from "@/hooks/use-mobile";

const HeroSection = () => {
  const { t } = useLanguage();
  const isMobile = useIsMobile();

  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-primary/5 to-accent/5 opacity-70"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/10 blur-3xl animate-float"></div>
        <div
          className="absolute top-1/2 -left-24 w-80 h-80 rounded-full bg-accent/10 blur-3xl animate-float"
          style={{
            animationDelay: "2s",
          }}
        ></div>
      </div>

      <div className="container-tight relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="text-left mb-12 md:mb-16 fade-up">
            <div className="inline-block mb-4 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
              {t("hero.badge")}
            </div>
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
              dangerouslySetInnerHTML={{
                __html: t("hero.title").replace(
                  /<span>(.*?)<\/span>/,
                  '<span class="text-primary">$1</span>'
                ),
              }}
            ></h1>
            <p className="text-lg md:text-xl text-foreground/80 mb-8">
              {t("hero.description")}
            </p>
            <div className="flex flex-col sm:flex-row items-start gap-4 fade-up-delay-1">
              <a
                href="https://calendly.com/arcuartero/30min"
                className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-6 py-3 text-base font-medium text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors w-full sm:w-auto"
              >
                {t("hero.cta.primary")}
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
              <a
                href="#services"
                className="inline-flex h-12 items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-base font-medium hover:bg-secondary transition-colors w-full sm:w-auto"
              >
                {t("hero.cta.secondary")}
              </a>
            </div>
          </div>

          {/* Desktop image - hidden on mobile */}
          <div className="hidden md:block fade-in-left">
            <div className="relative w-full">
              <div className="absolute top-5 -left-5 w-20 h-20 bg-primary/10 rounded-full blur-xl"></div>
              <div className="absolute bottom-10 -right-5 w-20 h-20 bg-accent/10 rounded-full blur-xl"></div>
              <img
                alt="Digital Advertising Illustration"
                className="w-full max-w-lg mx-auto drop-shadow-xl animate-float"
                src="/lovable-uploads/1637cdfd-3f87-4eb2-919d-bb981b8d6bc5.png"
              />
            </div>
          </div>
        </div>

        {/* Mobile image - shown only on mobile, below the buttons */}
        {isMobile && (
          <div className="mt-8 mb-8 fade-in-up">
            <div className="relative w-full">
              <div className="absolute top-5 -left-5 w-20 h-20 bg-primary/10 rounded-full blur-xl"></div>
              <div className="absolute bottom-10 -right-5 w-20 h-20 bg-accent/10 rounded-full blur-xl"></div>
              <img
                alt="Digital Advertising Illustration"
                className="w-full max-w-xs mx-auto drop-shadow-xl animate-float"
                src="/lovable-uploads/1637cdfd-3f87-4eb2-919d-bb981b8d6bc5.png"
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 fade-up-delay-2 mt-8">
          <div className="glass-card p-6 flex flex-col items-center text-center">
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M16 8V16M12 11V16M8 14V16M6 20H18C19.1046 20 20 19.1046 20 18V6C20 4.89543 19.1046 4 18 4H6C4.89543 4 4 4.89543 4 6V18C4 19.1046 4.89543 20 6 20Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2">
              {t("hero.stat1.title")}
            </h3>
            <p className="text-foreground/70 text-sm">
              {t("hero.stat1.description")}
            </p>
          </div>
          <div className="glass-card p-6 flex flex-col items-center text-center">
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 6V12L16 14"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2">
              {t("hero.stat2.title")}
            </h3>
            <p className="text-foreground/70 text-sm">
              {t("hero.stat2.description")}
            </p>
          </div>
          <div className="glass-card p-6 flex flex-col items-center text-center">
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3 8L10.8906 13.2604C11.5624 13.7083 12.4376 13.7083 13.1094 13.2604L21 8M5 19H19C20.1046 19 21 18.1046 21 17V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V17C3 18.1046 3.89543 19 5 19Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2">
              {t("hero.stat3.title")}
            </h3>
            <p className="text-foreground/70 text-sm">
              {t("hero.stat3.description")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
export default HeroSection;
