import { useState } from "react";
import { Check } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import RichText from "@/components/RichText";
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
      <label htmlFor={id} className="block text-sm font-medium mb-1">{label}</label>
      <div className="flex items-center rounded-md border border-input bg-background focus-within:ring-2 focus-within:ring-ring">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent px-3 py-2 text-base outline-none"
          aria-describedby={help ? `${id}-help` : undefined}
        />
        <span className="px-3 text-sm text-foreground/60" aria-hidden="true">{suffix}</span>
      </div>
      {help && <p id={`${id}-help`} className="mt-1 text-xs text-foreground/60">{help}</p>}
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
      <main className="container-tight pt-28 pb-16 md:pt-36">
        <Breadcrumbs items={[{ name: ui.home, href: pagePath('home', language) }, { name: c.name }]} />
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">{c.title}</h1>
        <p className="text-lg text-foreground/80 max-w-3xl mb-10">{c.intro}</p>

        <section className="grid gap-8 lg:grid-cols-2 mb-16" aria-label={c.name}>
          <form className="glass-card p-6 space-y-5" onSubmit={(e) => e.preventDefault()}>
            <Field id="calc-cpc" label={c.inputs.cpc} help={c.inputs.cpcHelp} value={cpc} onChange={setCpc} suffix="€" />
            <Field id="calc-conversion" label={c.inputs.conversion} help={c.inputs.conversionHelp} value={conversion} onChange={setConversion} suffix="%" />
            <Field id="calc-close" label={c.inputs.close} help={c.inputs.closeHelp} value={close} onChange={setClose} suffix="%" />
            <Field id="calc-customers" label={c.inputs.customers} value={customers} onChange={setCustomers} suffix="#" />
            <Field id="calc-value" label={c.inputs.value} help={c.inputs.valueHelp} value={value} onChange={setValue} suffix="€" />
          </form>

          <div className="rounded-xl bg-primary text-primary-foreground p-6 flex flex-col" aria-live="polite">
            <h2 className="text-sm font-semibold uppercase tracking-wide opacity-80 mb-2">{c.results.title}</h2>
            {valid ? (
              <>
                <p className="text-sm opacity-90">{c.results.budget}</p>
                <p className="text-4xl md:text-5xl font-bold mb-6">{money(budget)}</p>
                <dl className="grid grid-cols-2 gap-4 text-sm">
                  {rows.map(([label, v]) => (
                    <div key={label}>
                      <dt className="opacity-80">{label}</dt>
                      <dd className="text-lg font-semibold">{v}</dd>
                    </div>
                  ))}
                </dl>
              </>
            ) : (
              <p className="text-base">{c.results.invalid}</p>
            )}
            <p className="mt-auto pt-6 text-xs opacity-80">{c.results.note}</p>
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex h-11 items-center justify-center rounded-md bg-background text-foreground px-5 text-sm font-medium hover:bg-secondary">
              {ui.ctaButton}
            </a>
          </div>
        </section>

        <div className="max-w-3xl">
          {c.sections.map((section) => (
            <section key={section.title} className="mb-10">
              <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
              {section.numbered && (
                <ol className="space-y-3 mb-4 list-decimal pl-6 marker:font-bold marker:text-primary">
                  {section.numbered.map((item) => (
                    <li key={item} className="text-foreground/80 leading-relaxed pl-1"><RichText text={item} /></li>
                  ))}
                </ol>
              )}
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
              {section.after?.map((p) => (
                <p key={p} className="text-foreground/80 mb-4 leading-relaxed"><RichText text={p} /></p>
              ))}
            </section>
          ))}

          <section>
            <h2 className="text-2xl font-bold mb-4">{ui.faqTitle}</h2>
            <div className="space-y-6">
              {c.faq.map((item) => (
                <div key={item.q}>
                  <h3 className="text-lg font-semibold mb-2">{item.q}</h3>
                  <p className="text-foreground/80 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CalculatorPage;
