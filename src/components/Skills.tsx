import React from 'react';
import { colors, fonts, zones, type } from '../theme';
import { Reveal } from './Reveal';
import { skills } from '../data';

const groups: { label: string; items: string[] }[] = [
  { label: 'Languages', items: skills.languages },
  { label: 'ML & Data', items: skills.ml },
  { label: 'Tools', items: skills.tools },
  { label: 'Focus areas', items: skills.focus },
];

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="portfolio-aligned-section skills-section" style={{ padding: '10rem 4vw', borderTop: `1px solid ${colors.border}`, background: zones.neutral }}>
      <Reveal>
        <span style={{ fontFamily: fonts.mono, fontSize: '0.78rem', color: colors.accent }}>03. Skills &amp; stack</span>
      </Reveal>

      <h2
        style={{
          ...type.h2,
          color: colors.text,
          margin: '2rem 0 1rem',
          maxWidth: '760px',
        }}
      >
        <Reveal>What I actually reach for.</Reveal>
      </h2>

      <p style={{ fontFamily: fonts.sans, fontSize: '0.92rem', color: colors.textFaint, marginBottom: '3.5rem', maxWidth: '600px' }}>
        <Reveal delayMs={60}>Grouped by where they show up, not by how comfortable I am with them.</Reveal>
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', maxWidth: '1200px' }}>
        {groups.map((group, gi) => {
          const accentColor = gi % 2 === 0 ? colors.accent : colors.accent2;
          return (
            <Reveal key={group.label} delayMs={gi * 90}>
              <div
                style={{
                  background: colors.panel,
                  border: `1px solid ${colors.border}`,
                  borderRadius: '16px',
                  padding: '1.75rem',
                  height: '100%',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    marginBottom: '1.5rem',
                  }}
                >
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: accentColor, display: 'inline-block' }} />
                  <span style={{ fontFamily: fonts.mono, fontSize: '0.72rem', color: colors.textMuted, letterSpacing: '0.02em' }}>
                    {group.label}
                  </span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                  {group.items.map((item) => (
                    <span
                      key={item}
                      style={{
                        fontFamily: fonts.display,
                        fontWeight: 600,
                        fontSize: '0.88rem',
                        color: colors.text,
                        background: colors.bgAlt,
                        border: `1px solid ${colors.border}`,
                        borderRadius: '20px',
                        padding: '0.45rem 0.9rem',
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
