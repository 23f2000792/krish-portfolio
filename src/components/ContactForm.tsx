import React, { useState } from 'react';
import type { FormEvent } from 'react';
import { colors, fonts } from '../theme';

type Status = 'idle' | 'sending' | 'sent' | 'error';
type FieldName = 'name' | 'email' | 'message';

const baseInputStyle: React.CSSProperties = {
  width: '100%',
  background: colors.bgAlt,
  borderRadius: '10px',
  padding: '0.8rem 1rem',
  color: colors.text,
  fontFamily: fonts.sans,
  fontSize: '0.92rem',
  outline: 'none',
  boxSizing: 'border-box',
  transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontFamily: fonts.mono,
  fontSize: '0.7rem',
  color: colors.textFaint,
  marginBottom: '0.5rem',
};

export const ContactForm: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [focusedField, setFocusedField] = useState<FieldName | null>(null);

  const isValid = name.trim().length > 0 && /\S+@\S+\.\S+/.test(email) &&
    message.trim().length > 0 && name.length <= 120 && email.length <= 254 && message.length <= 5000;

  const fieldStyle = (field: FieldName): React.CSSProperties => {
    const isFocused = focusedField === field;
    const accentColor = field === 'email' ? colors.accent2 : colors.accent;
    return {
      ...baseInputStyle,
      border: `1px solid ${isFocused ? accentColor : colors.border}`,
      boxShadow: isFocused ? `0 0 0 3px ${accentColor}22` : 'none',
    };
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValid || status === 'sending') return;
    setStatus('sending');
    setErrorMessage('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim(), website }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result?.error || 'Your message could not be sent right now.');
      setStatus('sent');
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Something went wrong. Please email me directly.');
    }
  };

  if (status === 'sent') {
    return (
      <div style={{ padding: '2.25rem', background: colors.panel, border: `1px solid ${colors.accent2}`,
        borderRadius: '16px', maxWidth: '520px', boxShadow: `0 20px 50px -24px ${colors.accent2}44` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem' }}>
          <span aria-hidden="true" style={{ width: '9px', height: '9px', borderRadius: '50%', background: colors.accent2, display: 'inline-block' }} />
          <div role="status" style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: '1.15rem', color: colors.accent2 }}>
            Message received.
          </div>
        </div>
        <div style={{ fontFamily: fonts.sans, fontSize: '0.9rem', color: colors.textMuted, lineHeight: 1.7 }}>
          Thanks for reaching out. Your message has been delivered, and an acknowledgement email is on its way.
          I’ll get back to you as soon as I can.
        </div>
        <button onClick={() => { setName(''); setEmail(''); setMessage(''); setStatus('idle'); }}
          style={{ marginTop: '1.25rem', fontFamily: fonts.mono, fontSize: '0.75rem', color: colors.textMuted,
            background: 'none', border: `1px solid ${colors.border}`, borderRadius: '20px',
            padding: '0.5rem 1rem', cursor: 'pointer' }}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', maxWidth: '520px' }}>
      <div>
        <label style={labelStyle} htmlFor="contact-name">Name</label>
        <input id="contact-name" name="name" type="text" autoComplete="name" required maxLength={120}
          value={name} onChange={(e) => setName(e.target.value)} onFocus={() => setFocusedField('name')}
          onBlur={() => setFocusedField(null)} style={fieldStyle('name')} placeholder="Your name" />
      </div>
      <div>
        <label style={labelStyle} htmlFor="contact-email">Email</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254}
          value={email} onChange={(e) => setEmail(e.target.value)} onFocus={() => setFocusedField('email')}
          onBlur={() => setFocusedField(null)} style={fieldStyle('email')} placeholder="you@example.com" />
      </div>
      <div>
        <label style={labelStyle} htmlFor="contact-message">Message</label>
        <textarea id="contact-message" name="message" required maxLength={5000} value={message}
          onChange={(e) => setMessage(e.target.value)} onFocus={() => setFocusedField('message')}
          onBlur={() => setFocusedField(null)}
          style={{ ...fieldStyle('message'), minHeight: '140px', resize: 'vertical', fontFamily: fonts.sans }}
          placeholder="What would you like to say?" />
        <div style={{ marginTop: '.35rem', textAlign: 'right', color: colors.textFaint, font: `0.65rem ${fonts.mono}` }}>
          {message.length}/5000
        </div>
      </div>
      {/* Honeypot: hidden from real visitors; simple bot submissions are silently discarded server-side. */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: '1px', height: '1px', overflow: 'hidden' }}>
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>
      {status === 'error' && <div role="alert" style={{ fontFamily: fonts.sans, fontSize: '0.85rem', color: '#ff8585' }}>{errorMessage}</div>}
      <button type="submit" disabled={!isValid || status === 'sending'} data-magnetic="true"
        style={{ fontFamily: fonts.mono, fontSize: '0.85rem', color: colors.bg,
          background: isValid ? `linear-gradient(135deg, ${colors.accent}, ${colors.accent2})` : colors.border,
          border: 'none', borderRadius: '24px', padding: '0.85rem 1.6rem',
          cursor: isValid && status !== 'sending' ? 'pointer' : 'not-allowed', alignSelf: 'flex-start',
          opacity: status === 'sending' ? 0.7 : 1, boxShadow: isValid ? `0 10px 30px -14px ${colors.accent}66` : 'none' }}>
        {status === 'sending' ? 'Sending securely…' : 'Send message ↗'}
      </button>
      <p style={{ margin: 0, color: colors.textFaint, fontSize: '.75rem', lineHeight: 1.6 }}>
        Your details are used only to respond to this enquiry. Please don’t include sensitive personal information.
      </p>
    </form>
  );
};

export default ContactForm;
