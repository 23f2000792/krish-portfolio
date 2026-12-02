import React from 'react';
import { colors, fonts, zones, type } from '../theme';
import { Reveal } from './Reveal';
import { thoughts } from '../data';

export const Thoughts: React.FC = () => {
  return (
    <section id="thoughts" style={{ padding: '10rem 4vw', borderTop: `1px solid ${colors.border}`, background: zones.cool }}>
      <Reveal>
        <span style={{ fontFamily: fonts.mono, fontSize: '0.78rem', color: colors.accent }}>04. Thoughts</span>
      </Reveal>

      <h2
        style={{
          ...type.h2,
          color: colors.text,
          margin: '2rem 0 4rem',
          maxWidth: '680px',
        }}
      >
        <Reveal>Notes from building and leading, written down.</Reveal>
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '900px' }}>
        {thoughts.map((t, i) => {
          const accentColor = i % 2 === 0 ? colors.accent : colors.accent2;
          return (
            <Reveal key={t.id} delayMs={i * 80}>
              <a
                href="#thoughts"
                onClick={(e) => e.preventDefault()}
                data-magnetic="true"
                style={{
                  display: 'flex',
                  background: colors.panel,
                  border: `1px solid ${colors.border}`,
                  borderRadius: '14px',
                  overflow: 'hidden',
                  textDecoration: 'none',
                  color: colors.text,
                }}
              >
                <div style={{ width: '6px', background: accentColor, flexShrink: 0 }} />
                <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '2rem', padding: '1.75rem', flex: 1 }}>
                  <span style={{ fontFamily: fonts.mono, fontSize: '0.78rem', color: accentColor }}>{t.date}</span>
                  <div>
                    <div style={{ fontFamily: fonts.serif, fontStyle: 'italic', fontWeight: 400, fontSize: '1.4rem', letterSpacing: '-0.01em', marginBottom: '0.6rem' }}>
                      {t.title}
                    </div>
                    <div style={{ fontFamily: fonts.sans, fontSize: '0.92rem', color: colors.textMuted, lineHeight: 1.7, marginBottom: '0.9rem' }}>
                      {t.excerpt}
                    </div>
                    <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
                      {t.tags.map((tag) => (
                        <span key={tag} style={{ fontFamily: fonts.mono, fontSize: '0.65rem', color: colors.textMuted, border: `1px solid ${colors.border}`, padding: '0.2rem 0.55rem', borderRadius: '20px' }}>
                          {tag}
                        </span>
                      ))}
                      <span style={{ fontFamily: fonts.mono, fontSize: '0.68rem', color: colors.textFaint }}>{t.readTime}</span>
                    </div>
                  </div>
                </div>
              </a>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

export default Thoughts;
