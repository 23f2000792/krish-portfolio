import React, { useState } from 'react';
import { colors, fonts, zones, type } from '../theme';
import { Reveal } from './Reveal';
import { experiences, stats } from '../data';

export const Leadership: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="leadership" className="portfolio-aligned-section leadership-section" style={{ padding: '10rem 4vw', borderTop: `1px solid ${colors.border}`, background: zones.cool }}>
      <Reveal>
        <span style={{ fontFamily: fonts.mono, fontSize: '0.78rem', color: colors.accent }}>07. Leadership &amp; community</span>
      </Reveal>

      <h2
        style={{
          ...type.h2,
          color: colors.text,
          margin: '2rem 0 2rem',
          maxWidth: '820px',
        }}
      >
        <Reveal>Building the technology is half the job. Getting people to use it is the other half.</Reveal>
      </h2>

      <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', marginBottom: '3.5rem' }}>
        {[stats[1], stats[2]].map((s, i) => {
          const accentColor = i % 2 === 0 ? colors.accent : colors.accent2;
          return (
            <Reveal key={s.label} delayMs={i * 80}>
              <div
                style={{
                  background: colors.panel,
                  border: `1px solid ${colors.border}`,
                  borderRadius: '14px',
                  padding: '1.25rem 1.75rem',
                  minWidth: '180px',
                }}
              >
                <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', color: accentColor, letterSpacing: '-0.02em' }}>
                  {s.value}
                </div>
                <div style={{ fontFamily: fonts.mono, fontSize: '0.72rem', color: colors.textFaint, marginTop: '0.3rem' }}>
                  {s.label}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '920px' }}>
        {experiences.map((exp, i) => {
          const isOpen = openIdx === i;
          const accentColor = i % 2 === 0 ? colors.accent : colors.accent2;
          return (
            <Reveal key={exp.organization + exp.role} delayMs={i * 60}>
              <div
                style={{
                  display: 'flex',
                  background: colors.panel,
                  border: `1px solid ${isOpen ? accentColor : colors.border}`,
                  borderRadius: '14px',
                  overflow: 'hidden',
                  transition: 'border-color 0.3s ease',
                }}
              >
                <div style={{ width: '6px', background: accentColor, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <button
                    onClick={() => setOpenIdx(isOpen ? null : i)}
                    data-magnetic="true"
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: '1.4rem 1.5rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      gap: '1.5rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span>
                      <span style={{ display: 'block', fontFamily: fonts.display, fontWeight: 700, fontSize: '1.15rem', color: colors.text }}>
                        {exp.role}
                      </span>
                      <span style={{ display: 'block', fontFamily: fonts.sans, fontSize: '0.88rem', color: colors.textMuted, marginTop: '0.3rem' }}>
                        {exp.organization}
                      </span>
                    </span>
                    <span style={{ fontFamily: fonts.mono, fontSize: '0.72rem', color: colors.textFaint, whiteSpace: 'nowrap' }}>
                      {exp.duration}
                    </span>
                  </button>

                  {isOpen && (
                    <div style={{ padding: '0 1.5rem 1.5rem' }}>
                      <p style={{ fontFamily: fonts.sans, fontSize: '0.92rem', color: colors.textMuted, lineHeight: 1.7, margin: '0 0 1rem', maxWidth: '740px' }}>
                        {exp.description}
                      </p>
                      <ul style={{ margin: 0, paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {exp.achievements.map((a) => (
                          <li key={a} style={{ fontFamily: fonts.sans, fontSize: '0.85rem', color: colors.textFaint, lineHeight: 1.6 }}>
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

export default Leadership;
