'use client';
import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, LoaderCircle, AlertCircle } from 'lucide-react';
import { content, type Language } from '@/lib/content';

type Status = 'idle' | 'sending' | 'success' | 'error' | 'config' | 'invalid';
export default function LeadForm({ language }: {language: Language}) {
  const t = content[language].form;
  const [status, setStatus] = useState<Status>('idle');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    const digits = phone.replace(/\D/g, '').length;
    if (name.length < 2 || digits < 7 || digits > 15 || !/^[+\d\s().-]+$/.test(phone) || !message || !data.get('consent')) {setStatus('invalid'); return;}
    const key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
    if (!key) {setStatus('config'); return;}
    setStatus('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: {'Content-Type':'application/json','Accept':'application/json'},
        body: JSON.stringify({access_key:key, subject:'Nuevo lead / New lead · Alfredo Hand', from_name:'Alfredo Hand Website', name, phone, message, language, consent:'yes', botcheck: Boolean(data.get('botcheck'))}),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error('Submission failed');
      form.reset(); setStatus('success');
    } catch {setStatus('error');}
  }
  return <form className="lead-form" onSubmit={submit} aria-busy={status === 'sending'}>
    <h3 className="form-heading">{t.heading}</h3><p className="form-hint">{t.required}</p>
    <div className="grid gap-5 sm:grid-cols-2">
      <label className="field" htmlFor="full-name">{t.name}<input id="full-name" name="name" autoComplete="name" placeholder={t.namePh} required minLength={2} maxLength={120} /></label>
      <label className="field" htmlFor="phone">{t.phone}<input id="phone" name="phone" type="tel" autoComplete="tel" placeholder={t.phonePh} required maxLength={35} /></label>
    </div>
    <label className="field" htmlFor="message">{t.message}<textarea id="message" name="message" rows={4} required maxLength={2000} placeholder={t.messagePh}/></label>
    <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" hidden aria-hidden="true" />
    <label className="consent"><input name="consent" type="checkbox" required/><span>{t.consent} <a href="https://web3forms.com/privacy" target="_blank" rel="noopener noreferrer">{t.privacy}</a>.</span></label>
    <button type="submit" className="button button-gold w-full justify-between" disabled={status === 'sending'}>{status === 'sending' ? t.sending : t.submit}{status === 'sending' ? <LoaderCircle className="animate-spin" size={19}/> : <ArrowUpRight size={20}/>}</button>
    <div aria-live="polite" role="status">{status !== 'idle' && status !== 'sending' && <p className={`form-status ${status === 'success' ? 'success' : 'failure'}`}>{status === 'success' ? <CheckCircle2 size={18}/> : <AlertCircle size={18}/>}<span>{t[status]}</span></p>}</div>
  </form>;
}
