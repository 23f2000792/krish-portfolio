import React from 'react';
import { colors, fonts, glow } from '../theme';
import { Reveal } from './Reveal';
import { DrawLink } from './DrawLink';
import { ContactForm } from './ContactForm';

export const Contact: React.FC = () => {
  return (
    <section id="contact" style={{ padding: '10rem 4vw 6rem', borderTop: `1px solid ${colors.border}`, position: 'relative', backgroundImage: glow(colors.accent2) }}>
      <Reveal>
        <span style={{ fontFamily: fonts.mono, fontSize: '0.78rem', color: colors.accent }}>08. Contact</span>
      </Reveal>

      <h2
        style={{
          fontFamily: fonts.serif,
          fontStyle: 'italic',
          fontWeight: 400,
          fontSize: 'clamp(2.6rem, 9vw, 6.5rem)',
          letterSpacing: '-0.01em',
          lineHeight: 1,
          color: colors.text,
          margin: '2rem 0 3rem',
        }}
      >
        <Reveal>Let's build something.</Reveal>
      </h2>

      <Reveal delayMs={100}>
        <DrawLink
          href="mailto:krishgupta200510@gmail.com"
          color={colors.text}
          style={{
            fontFamily: fonts.display,
            fontWeight: 700,
            fontSize: 'clamp(1.3rem, 3vw, 2rem)',
          }}
        >
          krishgupta200510@gmail.com
        </DrawLink>
      </Reveal>

      <div style={{ display: 'flex', gap: '2rem', marginTop: '3rem', flexWrap: 'wrap', marginBottom: '4rem' }}>
        <Reveal delayMs={160}>
          <DrawLink href="https://github.com/23f2000792" target="_blank" rel="noreferrer" color={colors.accent2} style={{ fontFamily: fonts.mono, fontSize: '0.85rem' }}>
            GitHub ↗
          </DrawLink>
        </Reveal>
        <Reveal delayMs={190}>
          <DrawLink href="https://www.linkedin.com/in/krish-gupta-11612327a/" target="_blank" rel="noreferrer" color={colors.textMuted} style={{ fontFamily: fonts.mono, fontSize: '0.85rem' }}>
            LinkedIn ↗
          </DrawLink>
        </Reveal>
        <Reveal delayMs={220}>
          <span style={{ fontFamily: fonts.mono, fontSize: '0.85rem', color: colors.textFaint }}>Punjab, India</span>
        </Reveal>
      </div>

      <Reveal delayMs={240}>
        <div style={{ marginBottom: '2rem', fontFamily: fonts.mono, fontSize: '0.72rem', color: colors.textFaint }}>
          Or send a message directly
        </div>
      </Reveal>
      <Reveal delayMs={260}>
        <ContactForm />
      </Reveal>

      <div style={{ marginTop: '6rem', paddingTop: '2rem', borderTop: `1px solid ${colors.border}`, fontFamily: fonts.mono, fontSize: '0.7rem', color: colors.textFaint }}>
        Krish Gupta, {new Date().getFullYear()}
      </div>
    </section>
  );
};

export default Contact;
