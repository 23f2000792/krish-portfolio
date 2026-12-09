import React, { useState } from 'react';
import type { FormEvent } from 'react';

type FormState = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactForm() {
  const [state, setState] = useState<FormState>('idle');
  const [error, setError] = useState('');
  const [values, setValues] = useState({ name: '', email: '', message: '', website: '' });
  const update = (field: keyof typeof values, value: string) => setValues(v => ({ ...v, [field]: value }));
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === 'sending') return;
    setState('sending'); setError('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.error || 'Could not send your message. Please try again.');
      setState('sent');
      setValues({ name: '', email: '', message: '', website: '' });
    } catch (err) {
      setState('error');
      setError(err instanceof Error ? err.message : 'Something went wrong. Please email me directly.');
    }
  }
  if (state === 'sent') return <div className="portfolio-contact-form contact-form-success" role="status"><span className="form-status-mark">✓</span><div><strong>Message received.</strong><p>Thanks for reaching out. I’ll get back to you as soon as I can.</p></div><button type="button" onClick={() => setState('idle')}>Send another message ↗</button></div>;
  return <form className="portfolio-contact-form" onSubmit={submit}>
    <div className="contact-field"><label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" autoComplete="name" required maxLength={120} value={values.name} onChange={e=>update('name',e.target.value)} placeholder="How should I address you?"/></div>
    <div className="contact-field"><label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} value={values.email} onChange={e=>update('email',e.target.value)} placeholder="you@example.com"/></div>
    <div className="contact-field contact-field-message"><label htmlFor="contact-message">What’s on your mind?</label><textarea id="contact-message" name="message" required maxLength={5000} rows={5} value={values.message} onChange={e=>update('message',e.target.value)} placeholder="A little context helps me get back to you thoughtfully."/></div>
    <div className="contact-honeypot" aria-hidden="true"><label htmlFor="contact-website">Website</label><input id="contact-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={e=>update('website',e.target.value)}/></div>
    {error&&<p className="contact-form-error" role="alert">{error}</p>}
    <div className="contact-form-submit-row"><span>Your details are only used to respond to this enquiry.</span><button type="submit" disabled={state==='sending'}>{state==='sending'?'Sending…':'Send message'} <b>↗</b></button></div>
  </form>;
}
