import { useState } from 'react';
import { useLanguage } from "@/contexts/LanguageContext";
import { CalendarDays, Clock, Phone, Mail } from "lucide-react";
import { CALENDLY_URL, CONTACT_EMAIL, FORMSPREE_ENDPOINT, pagePath } from "@/site";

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
  
  const [calendarOpen, setCalendarOpen] = useState(false);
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

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 fade-up">
          <div className="glass-card p-6 md:p-8">
            <h3 className="text-2xl font-extrabold text-primary mb-6">{t('contact.form.title')}</h3>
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
                      className="flex h-11 w-full rounded-xl border border-white bg-white px-3.5 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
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
                      className="flex h-11 w-full rounded-xl border border-white bg-white px-3.5 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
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
                      className="flex h-11 w-full rounded-xl border border-white bg-white px-3.5 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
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
                      className="flex h-11 w-full rounded-xl border border-white bg-white px-3.5 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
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
                    className="flex h-11 w-full rounded-xl border border-white bg-white px-3.5 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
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
                    className="flex w-full rounded-xl border border-white bg-white px-3.5 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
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

          <div className="rounded-3xl border-2 border-primary/25 bg-white p-6 md:p-8 flex flex-col">
            <div className="flex items-center justify-between gap-3 mb-6">
              <h3 className="text-2xl font-extrabold text-primary">{t('contact.calendar.title')}</h3>
              <span className="rounded-full bg-accent px-3 py-1 text-xs font-extrabold text-navy">Calendly</span>
            </div>
            {calendarOpen ? (
              <iframe
                src={`${CALENDLY_URL}?embed_type=Inline&hide_event_type_details=1&hide_gdpr_banner=1&primary_color=211cba&text_color=111344&embed_domain=www.admastr.com`}
                title={t('contact.calendar.title')}
                className="w-full flex-1 min-h-[640px] rounded-2xl border-0"
              />
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center rounded-2xl bg-secondary p-8 min-h-[360px]">
                <CalendarDays className="h-14 w-14 text-primary mb-4" aria-hidden="true" />
                <p className="text-foreground/80 mb-6 max-w-xs">{t('contact.calendar.note')}</p>
                <button type="button" onClick={() => setCalendarOpen(true)} className="btn-blue">
                  {t('contact.calendar.load')}
                </button>
              </div>
            )}
          </div>
        </div>

        <ul className="max-w-5xl mx-auto mt-6 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-foreground/80">
          <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" aria-hidden="true" />{t('contact.info.phone')}: <a href="tel:+33624154552" className="font-bold text-primary hover:underline">+33 6 24 15 45 52</a></li>
          <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" aria-hidden="true" /><a href={`mailto:${CONTACT_EMAIL}`} className="font-bold text-primary hover:underline">{CONTACT_EMAIL}</a></li>
          <li className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" aria-hidden="true" />{t('contact.hours.weekdays')} {t('contact.hours.weekdays.hours')} · {t('contact.hours.weekend')} {t('contact.hours.weekend.hours')}</li>
        </ul>
      </div>
    </section>
  );
};

export default ContactSection;
