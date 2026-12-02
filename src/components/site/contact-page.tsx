import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useServerFn } from '@tanstack/react-start';
import { Link } from '@tanstack/react-router';
import { ArrowRight, CalendarDays, Clock3, Check } from 'lucide-react';
import { useLanguage } from './language';
import { contactSchema, type ContactInput } from '@/lib/contact-schema';
import { sendContact } from '@/lib/contact.functions';
import { siteConfig } from '@/lib/site-config';
import { Button } from '@/components/ui/button';
import { track } from './analytics';
export function ContactPage() {
  const { locale, content: c } = useLanguage();
  const submitContact = useServerFn(sendContact);
  const [status, setStatus] = useState<'idle' | 'sent' | 'error' | 'unconfigured'>('idle');
  const { register, handleSubmit, reset, setValue, formState: { errors, isSubmitting } } = useForm<ContactInput>({ resolver: zodResolver(contactSchema), defaultValues: { name: '', email: '', company: '', process: '', consent: false, website: '', language: locale } });
  useEffect(() => { setValue('language', locale); }, [locale, setValue]);
  useEffect(() => {
    if (!siteConfig.scheduler) return;
    const schedulerOrigin = new URL(siteConfig.scheduler).origin;
    const receive = (event: MessageEvent) => {
      if (event.origin !== schedulerOrigin || typeof event.data !== 'object' || event.data === null) return;
      const data: Record<string, unknown> = event.data;
      if (data['event'] === 'calendly.event_scheduled' || data['type'] === 'bookingSuccessful') track('booking_completed', { source: 'scheduler' });
    };
    window.addEventListener('message', receive); return () => window.removeEventListener('message', receive);
  }, []);
  async function onSubmit(data: ContactInput) {
    setStatus('idle');
    try { const result = await submitContact({ data }); if (result.ok) { setStatus('sent'); track('form_submitted', { language: locale }); } else setStatus(result.reason === 'unconfigured' ? 'unconfigured' : 'error'); } catch { setStatus('error'); }
  }
  return <><section className="page-hero"><div className="site-width"><p className="eyebrow">{c.contact.label}</p><h1>{c.contact.title}</h1><p>{c.contact.text}</p></div></section><div className="site-width contact-layout">{status === 'sent' ? <div className="success-state" role="status"><Check size={30} className="text-primary"/><h2>{c.contact.success}</h2><p>{c.contact.successText}</p><Button variant="textual" onClick={() => { reset(); setStatus('idle'); }}>{c.contact.reset}<ArrowRight/></Button></div> : <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate><div className="form-row"><div className="form-field"><label htmlFor="contact-name">{c.contact.name}</label><input id="contact-name" autoComplete="name" maxLength={100} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} {...register('name')}/>{errors.name && <p id="name-error" className="field-error">{c.contact.required}</p>}</div><div className="form-field"><label htmlFor="contact-email">{c.contact.email}</label><input id="contact-email" type="email" autoComplete="email" maxLength={254} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} {...register('email')}/>{errors.email && <p id="email-error" className="field-error">{c.contact.required}</p>}</div></div><div className="form-field"><label htmlFor="contact-company">{c.contact.company}</label><input id="contact-company" autoComplete="organization" maxLength={150} aria-invalid={!!errors.company} aria-describedby={errors.company ? 'company-error' : undefined} {...register('company')}/>{errors.company && <p id="company-error" className="field-error">{c.contact.required}</p>}</div><div className="form-field"><label htmlFor="contact-process">{c.contact.process}</label><textarea id="contact-process" maxLength={2000} aria-invalid={!!errors.process} aria-describedby={errors.process ? 'process-error' : undefined} {...register('process')}/>{errors.process && <p id="process-error" className="field-error">{c.contact.required}</p>}</div><div className="sr-only-field" aria-hidden="true"><label htmlFor="contact-website">Website</label><input id="contact-website" tabIndex={-1} autoComplete="off" {...register('website')}/></div><div><label className="consent-field"><input type="checkbox" aria-invalid={!!errors.consent} {...register('consent')}/><span>{c.contact.consent} <Link to="/privacy" search={prev => ({ ...prev })}>{c.contact.privacy}</Link>.</span></label>{errors.consent && <p className="field-error mt-2">{c.contact.consentError}</p>}</div>{(status === 'error' || status === 'unconfigured') && <p className="form-message" role="alert">{status === 'unconfigured' ? c.contact.unconfigured : c.contact.error}</p>}<div><Button type="submit" variant="quiet" size="conversation" disabled={isSubmitting}>{isSubmitting ? c.contact.submitting : c.contact.submit}<ArrowRight aria-hidden="true"/></Button></div></form>}<aside className="scheduler"><h2>{c.contact.agenda}</h2><p>{c.contact.agendaText}</p>{siteConfig.scheduler ? <iframe title={c.contact.agenda} src={siteConfig.scheduler} loading="lazy"/> : <div className="scheduler-empty"><CalendarDays size={25} strokeWidth={1}/><p>{c.contact.agendaEmpty}</p></div>}<p className="timezone"><Clock3 size={13}/>{c.contact.timezone}</p>{siteConfig.whatsapp && <Button asChild variant="textual" className="mt-8 text-xs"><a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer">{c.contact.whatsapp}<ArrowRight/></a></Button>}</aside></div></>;
}
