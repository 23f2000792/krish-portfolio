import React from 'react';
import { colors, fonts, zones, type } from '../theme';
import { Reveal } from './Reveal';
import { education } from '../data';

export const About: React.FC = () => {
  return (
    <section id="about" style={{ padding: '10rem 4vw', borderTop: `1px solid ${colors.border}`, background: zones.neutral }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '3rem', maxWidth: '1200px' }}>
        <div>
          <Reveal>
            <span style={{ fontFamily: fonts.mono, fontSize: '0.78rem', color: colors.accent }}>01. About</span>
          </Reveal>
        </div>
        <div>
          <h2
            style={{
              ...type.h2,
              fontSize: '1.7rem',
              color: colors.text,
              margin: '0 0 2.5rem',
              maxWidth: '820px',
            }}
          >
            <Reveal>
              I work across machine learning, computer vision and NLP, with a practical bias: learn the method, build something useful, and see how it behaves outside a notebook.       </Reveal>
          </h2>

          <Reveal delayMs={100}>
            <p style={{ fontFamily: fonts.sans, fontSize: '1.05rem', color: colors.textMuted, lineHeight: 1.8, maxWidth: '640px', marginBottom: '3rem' }}>
              Outside coursework, I have spent a lot of time organizing student initiatives and bringing people together around shared work. I enjoy the messy middle of a project as much as the technical part: coordinating people, making decisions with limited time, and getting a plan over the finish line.            </p>
          </Reveal>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {education.map((ed, i) => {
              const accentColor = i % 2 === 0 ? colors.accent : colors.accent2;
              return (
                <Reveal key={ed.institution} delayMs={160 + i * 80}>
                  <div
                    style={{
                      display: 'flex',
                      background: colors.panel,
                      border: `1px solid ${colors.border}`,
                      borderRadius: '14px',
                      overflow: 'hidden',
                    }}
                  >
                    <div style={{ width: '6px', background: accentColor, flexShrink: 0 }} />
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        padding: '1.3rem 1.5rem',
                        gap: '1.5rem',
                        flex: 1,
                        flexWrap: 'wrap',
                      }}
                    >
                      <div>
                        <div style={{ fontFamily: fonts.sans, fontSize: '1.05rem', color: colors.text, fontWeight: 600 }}>
                          {ed.institution}
                        </div>
                        <div style={{ fontFamily: fonts.sans, fontSize: '0.9rem', color: colors.textMuted, marginTop: '0.3rem' }}>
                          {ed.degree}
                        </div>
                      </div>
                      <div style={{ fontFamily: fonts.mono, fontSize: '0.75rem', color: accentColor, whiteSpace: 'nowrap' }}>
                        {ed.period}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
