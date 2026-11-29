import { useEffect, useRef, useState } from "react";
import { LANGUAGES, useLanguage, type Language } from "@/contexts/LanguageContext";
import { pagePath } from "@/site";

const LABELS: Record<Language, { name: string; flag: string }> = {
  es: { name: 'Español', flag: '🇪🇸' },
  en: { name: 'English', flag: '🇬🇧' },
  fr: { name: 'Français', flag: '🇫🇷' },
};

// Plain links to the same page in each language: crawlable, and no menu library needed.
const LanguageSelector = () => {
  const { language, page } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent ? event.key === 'Escape' : !ref.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  const remember = (lang: Language) => {
    try {
      localStorage.setItem('preferredLanguage', lang);
    } catch {
      // storage unavailable: ignore
    }
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className="h-9 w-9 inline-flex items-center justify-center rounded-md text-foreground/80 hover:bg-secondary hover:text-primary transition-colors"
      >
        <span className="text-lg" aria-hidden="true">{LABELS[language].flag}</span>
        <span className="sr-only">Change language</span>
      </button>
      <ul
        className={`${open ? 'block' : 'hidden'} absolute right-0 mt-2 min-w-[140px] rounded-md border border-border bg-background p-1 shadow-md z-50`}
      >
        {LANGUAGES.map((lang) => (
          <li key={lang}>
            <a
              href={pagePath(page ?? 'home', lang)}
              hrefLang={lang}
              lang={lang}
              onClick={() => remember(lang)}
              aria-current={lang === language ? 'true' : undefined}
              className={`flex items-center gap-2 rounded-sm px-3 py-2 text-sm hover:bg-secondary ${lang === language ? 'bg-primary/10 text-primary' : ''}`}
            >
              <span aria-hidden="true">{LABELS[lang].flag}</span>
              {LABELS[lang].name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LanguageSelector;
