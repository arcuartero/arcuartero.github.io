import { useState } from "react";
import { Calculator, Check, Target } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import RichText from "@/components/RichText";
import FaqList from "@/components/FaqList";
import { calculator } from "@/content/calculator";
import { serviceUi } from "@/content/services";
import { CALENDLY_URL, pagePath } from "@/site";

// Same formula as the Google Ads cost guide; Google bills at most ~30.4 × the daily budget per month.
const DAYS_PER_MONTH = 30.4;

const parse = (value: string) => {
  const n = Number(value.replace(/\s/g, '').replace(',', '.'));
  return Number.isFinite(n) ? n : NaN;
};

const Field = ({
  id,
  label,
  help,
  value,
  onChange,
  suffix,
}: {
  id: string;
  label: string;
  help?: string;
  value: string;
  onChange: (v: string) => void;
  suffix: string;
}) => {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-extrabold text-navy mb-1.5">{label}</label>
      <div className="flex items-center rounded-xl border-2 border-navy/15 bg-white focus-within:border-primary">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent px-3.5 py-2.5 text-base font-semibold text-navy outline-none"
          aria-describedby={help ? `${id}-help` : undefined}
        />
        <span className="px-3.5 text-sm font-bold text-navy" aria-hidden="true">{suffix}</span>
      </div>
      {help && <p id={`${id}-help`} className="mt-1 text-xs text-navy/75">{help}</p>}
    </div>
  );
};

const CalculatorPage = () => {
  const { language } = useLanguage();
  const c = calculator[language];
  const ui = serviceUi[language];
  const decimal = language === 'en' ? '.' : ',';

  const [cpc, setCpc] = useState(`1${decimal}50`);
  const [conversion, setConversion] = useState('5');
  const [close, setClose] = useState('25');
  const [customers, setCustomers] = useState('10');
  const [value, setValue] = useState('');

  const n = { cpc: parse(cpc), conversion: parse(conversion), close: parse(close), customers: parse(customers), value: parse(value) };
  const valid = [n.cpc, n.conversion, n.close, n.customers].every((x) => x > 0) && n.conversion <= 100 && n.close <= 100;

  const leads = valid ? n.customers / (n.close / 100) : 0;
  const clicks = valid ? leads / (n.conversion / 100) : 0;
  const budget = clicks * n.cpc;
  const hasValue = valid && n.value > 0;
  const revenue = hasValue ? n.customers * n.value : 0;

  const money = (v: number) =>
    new Intl.NumberFormat(c.locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: v < 100 ? 2 : 0 }).format(v);
  const count = (v: number) => new Intl.NumberFormat(c.locale, { maximumFractionDigits: 0 }).format(Math.ceil(v));
  const ratio = (v: number) => new Intl.NumberFormat(c.locale, { maximumFractionDigits: 1 }).format(v);

  const rows: [string, string][] = valid
    ? [
        [c.results.daily, money(budget / DAYS_PER_MONTH)],
        [c.results.clicks, count(clicks)],
        [c.results.leads, count(leads)],
        [c.results.costPerLead, money(budget / leads)],
        [c.results.costPerCustomer, money(budget / n.customers)],
        ...(hasValue
          ? ([
              [c.results.revenue, money(revenue)],
              [c.results.roas, ratio(revenue / budget)],
            ] as [string, string][])
          : []),
      ]
    : [];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header />
      <main>
        <header className="hero-band pt-28 pb-14 md:pt-36 md:pb-20 px-4 sm:px-6 md:px-8">
          <div className="max-w-6xl mx-auto flex flex-col gap-10">
            <div className="max-w-3xl">
              <Breadcrumbs tone="dark" items={[{ name: ui.home, href: pagePath('home', language) }, { name: c.name }]} />
              <h1 className="text-4xl md:text-5xl lg:leading-[1.08] font-extrabold tracking-tight text-white mb-6">{c.title}</h1>
              <p className="text-lg text-white/85">{c.intro}</p>
            </div>

            <section className="rounded-3xl bg-accent text-navy p-5 md:p-7 shadow-2xl shadow-navy/30" aria-label={c.name}>
              <div className="flex items-center gap-3 mb-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-navy/80" aria-hidden="true">
                  <Calculator className="h-6 w-6" />
                </span>
                <p className="text-xl md:text-2xl font-extrabold text-primary">{c.name}</p>
              </div>
              <div className="grid gap-6 lg:grid-cols-2 lg:gap-8 items-start">
              <form className="grid gap-4 sm:grid-cols-2 content-start" onSubmit={(e) => e.preventDefault()}>
                <Field id="calc-cpc" label={c.inputs.cpc} help={c.inputs.cpcHelp} value={cpc} onChange={setCpc} suffix="€" />
                <Field id="calc-conversion" label={c.inputs.conversion} help={c.inputs.conversionHelp} value={conversion} onChange={setConversion} suffix="%" />
                <Field id="calc-close" label={c.inputs.close} help={c.inputs.closeHelp} value={close} onChange={setClose} suffix="%" />
                <Field id="calc-customers" label={c.inputs.customers} value={customers} onChange={setCustomers} suffix="#" />
                <div className="sm:col-span-2">
                  <Field id="calc-value" label={c.inputs.value} help={c.inputs.valueHelp} value={value} onChange={setValue} suffix="€" />
                </div>
              </form>

              <div>
              <div className="rounded-2xl bg-navy text-white p-5 md:p-6" aria-live="polite">
                {valid ? (
                  <>
                    <div className="flex items-center gap-4">
                      <span className="hidden sm:flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl border-2 border-accent text-accent" aria-hidden="true">
                        <Target className="h-7 w-7" />
                      </span>
                      <span className="hidden sm:block self-stretch w-px bg-white/25" aria-hidden="true"></span>
                      <div>
                        <h2 className="text-sm font-bold text-white">{c.results.budget}</h2>
                        <p className="text-4xl md:text-5xl font-extrabold text-accent leading-tight">{money(budget)}</p>
                      </div>
                    </div>
                    <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-sm border-t border-white/15 pt-5">
                      {rows.map(([label, v]) => (
                        <div key={label}>
                          <dt className="text-white/70">{label}</dt>
                          <dd className="text-lg font-extrabold">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </>
                ) : (
                  <p className="text-base">{c.results.invalid}</p>
                )}
                <p className="mt-5 text-xs text-white/70">{c.results.note}</p>
              </div>
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn-blue mt-5 w-full">
                {ui.ctaButton}
              </a>
              </div>
              </div>
            </section>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 md:px-8 py-14 md:py-20">
          {c.sections.map((section) => (
            <section key={section.title} className="mb-10">
              <h2 className="section-title mb-5">{section.title}</h2>
              {section.numbered && (
                <ol className="space-y-3 mb-4">
                  {section.numbered.map((item, i) => (
                    <li key={item} className="glass-card p-4 flex items-start gap-4">
                      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-accent text-navy font-extrabold">{i + 1}</span>
                      <span className="text-foreground/85 leading-relaxed pt-1"><RichText text={item} /></span>
                    </li>
                  ))}
                </ol>
              )}
              {section.bullets && (
                <ul className="space-y-3 mb-4">
                  {section.bullets.map((b) => (
                    <li key={b} className="glass-card p-4 flex items-start gap-3">
                      <span className="icon-tile h-9 w-9 rounded-lg"><Check className="w-5 h-5" aria-hidden="true" /></span>
                      <span className="text-foreground/85 pt-1.5"><RichText text={b} /></span>
                    </li>
                  ))}
                </ul>
              )}
              {section.after?.map((p) => (
                <p key={p} className="text-lg text-foreground/80 mb-4 leading-relaxed"><RichText text={p} /></p>
              ))}
            </section>
          ))}

          <section>
            <h2 className="section-title mb-5">{ui.faqTitle}</h2>
            <FaqList items={c.faq} />
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CalculatorPage;
