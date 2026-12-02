import { useState } from 'react';
import { useLanguage } from "@/contexts/LanguageContext";
import { CalendarDays, Phone, Mail } from "lucide-react";
import { CONTACT_EMAIL, FORMSPREE_ENDPOINT, pagePath } from "@/site";

const ContactSection = () => {
  const { t, language } = useLanguage();

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    service: 'both'
  });
  
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  const resetForm = () =>
    setFormState({ name: '', email: '', phone: '', company: '', message: '', service: 'both' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');

    const serviceLabel = t(`contact.form.service.${formState.service}`);

    if (!FORMSPREE_ENDPOINT) {
      // No form backend configured yet: hand the message to the visitor's email app.
      const body = [
        `${t('contact.form.name')}: ${formState.name}`,
        `${t('contact.form.email')}: ${formState.email}`,
        `${t('contact.form.phone')}: ${formState.phone}`,
        `${t('contact.form.company')}: ${formState.company}`,
        `${t('contact.form.service')}: ${serviceLabel}`,
        '',
        formState.message,
      ].join('\n');
      const subject = `Admastr – ${formState.name}`;
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setFormStatus('idle');
      return;
    }

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...formState, service: serviceLabel, language, _subject: `Admastr – ${formState.name}` }),
      });
      if (!response.ok) throw new Error(`Form submission failed: ${response.status}`);
      setFormStatus('success');
      resetForm();
    } catch (error) {
      console.error(error);
      setFormStatus('error');
    }
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      
      <div className="container-tight relative">
        <div className="text-center mb-16 fade-up">
          <div className="eyebrow mb-4">
            {t('contact.badge')}
          </div>
          <h2 className="section-title mb-6">
            {t('contact.title')}
          </h2>
          <p className="text-lg text-foreground/80 max-w-3xl mx-auto">
            {t('contact.description')}
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[2fr_3fr] rounded-3xl border-2 border-primary overflow-hidden bg-white fade-up">
          <aside className="hero-band p-8 md:p-10 flex flex-col">
            <h3 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-8">{t('contact.info.title')}</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Phone className="h-7 w-7 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold">{t('contact.info.phone')}</p>
                  <a href="tel:+33624154552" className="!text-accent text-lg font-extrabold hover:underline">+33 6 24 15 45 52</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="h-7 w-7 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-semibold">{t('contact.info.email')}</p>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="!text-accent text-lg font-extrabold break-all hover:underline">{CONTACT_EMAIL}</a>
                </div>
              </div>
            </div>
            <hr className="my-8 border-white/40" />
            <div className="flex items-center gap-3 mb-5">
              <CalendarDays className="h-6 w-6" aria-hidden="true" />
              <p className="text-lg font-extrabold">{t('contact.hours.title')}</p>
            </div>
            <ul className="space-y-3">
              <li className="flex justify-between gap-4"><span>{t('contact.hours.weekdays')}</span><span className="font-extrabold text-accent">{t('contact.hours.weekdays.hours')}</span></li>
              <li className="flex justify-between gap-4"><span>{t('contact.hours.weekend')}</span><span className="font-extrabold text-accent">{t('contact.hours.weekend.hours')}</span></li>
            </ul>
          </aside>
          <div className="p-6 md:p-8">
            {formStatus === 'success' ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-accent text-navy rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4">{t('contact.form.success.title')}</h3>
                <p className="text-foreground/80 mb-6">
                  {t('contact.form.success.message')}
                </p>
                <button 
                  onClick={() => setFormStatus('idle')} 
                  className="btn-blue"
                >
                  {t('contact.form.success.button')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-bold text-navy mb-2">
                      {t('contact.form.name')} *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      required
                      className="flex h-11 w-full rounded-xl border-2 border-primary/60 bg-white px-3.5 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      placeholder={t('contact.form.name')}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-navy mb-2">
                      {t('contact.form.email')} *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      required
                      className="flex h-11 w-full rounded-xl border-2 border-primary/60 bg-white px-3.5 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-bold text-navy mb-2">
                      {t('contact.form.phone')}
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formState.phone}
                      onChange={handleChange}
                      className="flex h-11 w-full rounded-xl border-2 border-primary/60 bg-white px-3.5 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      placeholder="+33 624 15 45 52"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-bold text-navy mb-2">
                      {t('contact.form.company')}
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formState.company}
                      onChange={handleChange}
                      className="flex h-11 w-full rounded-xl border-2 border-primary/60 bg-white px-3.5 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      placeholder={t('contact.form.company')}
                    />
                  </div>
                </div>
                
                <div className="mb-6">
                  <label htmlFor="service" className="block text-sm font-bold text-navy mb-2">
                    {t('contact.form.service')} *
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formState.service}
                    onChange={handleChange}
                    required
                    className="flex h-11 w-full rounded-xl border-2 border-primary/60 bg-white px-3.5 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <option value="both">{t('contact.form.service.both')}</option>
                    <option value="google">{t('contact.form.service.google')}</option>
                    <option value="facebook">{t('contact.form.service.facebook')}</option>
                  </select>
                </div>
                
                <div className="mb-6">
                  <label htmlFor="message" className="block text-sm font-bold text-navy mb-2">
                    {t('contact.form.message')} *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="flex w-full rounded-xl border-2 border-primary/60 bg-white px-3.5 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    placeholder={t('contact.form.message')}
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className="btn-blue w-full"
                >
                  {formStatus === 'submitting' ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      {t('contact.form.submitting')}
                    </>
                  ) : t('contact.form.submit')}
                </button>
                {formStatus === 'error' && (
                  <p role="alert" className="mt-4 text-sm text-red-600">
                    {t('contact.form.error')} <a href={`mailto:${CONTACT_EMAIL}`} className="underline">{CONTACT_EMAIL}</a>
                  </p>
                )}
                <p className="mt-4 text-xs text-foreground/80">
                  {t('contact.form.privacy')}{' '}
                  <a href={pagePath('privacy', language)} className="underline hover:text-primary">{t('footer.privacy')}</a>.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
