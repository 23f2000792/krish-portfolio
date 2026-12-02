import React, { useState } from 'react';
import { colors, fonts } from '../theme';

const RECIPIENT_EMAIL = 'krishgupta200510@gmail.com';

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
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [focusedField, setFocusedField] = useState<FieldName | null>(null);

  const isValid = name.trim().length > 0 && /\S+@\S+\.\S+/.test(email) && message.trim().length > 0;

  const fieldStyle = (field: FieldName): React.CSSProperties => {
    const isFocused = focusedField === field;
    const accentColor = field === 'email' ? colors.accent2 : colors.accent;
    return {
      ...baseInputStyle,
      border: `1px solid ${isFocused ? accentColor : colors.border}`,
      boxShadow: isFocused ? `0 0 0 3px ${accentColor}22` : 'none',
    };
  };

  const handleSubmit = async () => {
    if (!isValid || status === 'sending') return;

    const subject = encodeURIComponent(`Portfolio contact form: message from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    const mailtoUrl = `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;

    // A mailto link delegates delivery to the visitor's configured email app.
    // It does not claim that a message has been sent by the website.
    window.location.href = mailtoUrl;
    setStatus('sent');
  };

  if (status === 'sent') {
    return (
      <div
        style={{
          padding: '2.25rem',
          background: colors.panel,
          border: `1px solid ${colors.accent2}`,
          borderRadius: '16px',
          maxWidth: '520px',
          boxShadow: `0 20px 50px -24px ${colors.accent2}44`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem' }}>
          <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: colors.accent2, display: 'inline-block' }} />
          <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: '1.15rem', color: colors.accent2 }}>
            Email draft prepared.
          </div>
        </div>
        <div style={{ fontFamily: fonts.sans, fontSize: '0.9rem', color: colors.textMuted }}>
          Your email app should open with your message prepared. Please send it there to complete delivery.
        </div>
        <button
          onClick={() => setStatus('idle')}
          data-magnetic="true"
          style={{
            marginTop: '1.25rem',
            fontFamily: fonts.mono,
            fontSize: '0.75rem',
            color: colors.textMuted,
            background: 'none',
            border: `1px solid ${colors.border}`,
            borderRadius: '20px',
            padding: '0.5rem 1rem',
            cursor: 'pointer',
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', maxWidth: '520px' }}>
      <div>
        <label style={labelStyle} htmlFor="contact-name">Name</label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onFocus={() => setFocusedField('name')}
          onBlur={() => setFocusedField(null)}
          style={fieldStyle('name')}
          placeholder="Your name"
        />
      </div>
      <div>
        <label style={labelStyle} htmlFor="contact-email">Email</label>
        <input
          id="contact-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onFocus={() => setFocusedField('email')}
          onBlur={() => setFocusedField(null)}
          style={fieldStyle('email')}
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label style={labelStyle} htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onFocus={() => setFocusedField('message')}
          onBlur={() => setFocusedField(null)}
          style={{ ...fieldStyle('message'), minHeight: '120px', resize: 'vertical', fontFamily: fonts.sans }}
          placeholder="What would you like to say?"
        />
      </div>

      {status === 'error' && (
        <div style={{ fontFamily: fonts.sans, fontSize: '0.85rem', color: '#ff8585' }}>
          {errorMessage}
        </div>
      )}

      <button
        onClick={handleSubmit}
        disabled={!isValid || status === 'sending'}
        data-magnetic="true"
        style={{
          fontFamily: fonts.mono,
          fontSize: '0.85rem',
          color: colors.bg,
          background: isValid ? `linear-gradient(135deg, ${colors.accent}, ${colors.accent2})` : colors.border,
          border: 'none',
          borderRadius: '24px',
          padding: '0.75rem 1.6rem',
          cursor: isValid && status !== 'sending' ? 'pointer' : 'not-allowed',
          alignSelf: 'flex-start',
          opacity: status === 'sending' ? 0.7 : 1,
          boxShadow: isValid ? `0 10px 30px -14px ${colors.accent}66` : 'none',
          transition: 'opacity 0.2s ease, box-shadow 0.2s ease',
        }}
      >
        {status === 'sending' ? 'Sending...' : 'Send message'}
      </button>
    </div>
  );
};

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export default ContactForm;
