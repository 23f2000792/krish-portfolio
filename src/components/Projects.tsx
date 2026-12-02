import React, { useState } from 'react';
import { colors, fonts, zones, type } from '../theme';
import { Reveal } from './Reveal';
import { TiltCard } from './TiltCard';
import { DrawLink } from './DrawLink';
import { caseFiles } from '../data';
import * as media from '../brand/media';

const imageFor = (key?: string): string | undefined => (key ? (media as Record<string, string>)[key] : undefined);

export const Projects: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="projects" style={{ padding: '10rem 4vw', borderTop: `1px solid ${colors.border}`, background: zones.warm }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1.5rem' }}>
        <div>
          <Reveal>
            <span style={{ fontFamily: fonts.mono, fontSize: '0.78rem', color: colors.accent }}>02. Featured work</span>
          </Reveal>
          <h2
            style={{
              ...type.h2,
              color: colors.text,
              margin: '1.25rem 0 0',
              maxWidth: '620px',
            }}
          >
            <Reveal>Twenty-plus projects. Ten worth a closer look.</Reveal>
          </h2>
        </div>
        <Reveal>
          <DrawLink href="https://github.com/23f2000792" target="_blank" rel="noreferrer" color={colors.textMuted} style={{ fontFamily: fonts.mono, fontSize: '0.8rem' }}>
            View all work ↗
          </DrawLink>
        </Reveal>
      </div>

      <p style={{ fontFamily: fonts.sans, fontSize: '0.9rem', color: colors.textFaint, marginBottom: '3rem', maxWidth: '640px' }}>
        <Reveal delayMs={60}>
          Ten shipped builds, from AI-driven civic and agri-tech platforms to LLM agents and a browser game.
        </Reveal>
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', maxWidth: '1200px' }}>
        {caseFiles.map((proj, i) => {
          const isOpen = openId === proj.id;
          const accentColor = i % 2 === 0 ? colors.accent : colors.accent2;
          return (
            <Reveal key={proj.id} delayMs={i * 80}>
              <TiltCard
                onClick={() => setOpenId(isOpen ? null : proj.id)}
                style={{
                  width: '100%',
                  background: colors.panel,
                  border: `1px solid ${isOpen ? accentColor : colors.border}`,
                  borderRadius: '16px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  boxShadow: isOpen ? `0 16px 40px -20px ${accentColor}55` : 'none',
                }}
              >
                {imageFor(proj.imageKey) && (
                  <div style={{ width: '100%', height: '190px', overflow: 'hidden', background: colors.bgAlt, position: 'relative' }}>
                    <img
                      src={imageFor(proj.imageKey)}
                      alt={proj.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: `linear-gradient(180deg, transparent 50%, ${colors.panel}ee 100%)`,
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        top: '0.9rem',
                        left: '0.9rem',
                        fontFamily: fonts.mono,
                        fontSize: '0.68rem',
                        color: colors.bg,
                        background: accentColor,
                        borderRadius: '20px',
                        padding: '0.25rem 0.7rem',
                      }}
                    >
                      {proj.index}
                    </span>
                  </div>
                )}
                <div style={{ padding: '1.5rem 1.75rem 1.75rem', display: 'flex', flexDirection: 'column', gap: '0.9rem' }} data-magnetic="true">
                <span style={{ fontFamily: fonts.mono, fontSize: '0.7rem', color: accentColor }}>{proj.tag}</span>
                <span style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: '1.35rem', letterSpacing: '-0.01em', color: colors.text }}>
                  {proj.title}
                </span>
                <span style={{ fontFamily: fonts.sans, fontSize: '0.88rem', color: colors.textMuted, lineHeight: 1.6 }}>
                  {proj.summary}
                </span>

                {isOpen && (
                  <div style={{ marginTop: '0.5rem', paddingTop: '1.25rem', borderTop: `1px solid ${colors.border}` }}>
                    <p style={{ fontFamily: fonts.sans, fontSize: '0.86rem', color: colors.textMuted, lineHeight: 1.7, margin: '0 0 1rem' }}>
                      {proj.detail}
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1rem', background: colors.bgAlt, borderRadius: '10px', padding: '0.75rem 0.9rem' }}>
                      {proj.metrics.map((m) => (
                        <div key={m.label} style={{ display: 'flex', justifyContent: 'space-between', fontFamily: fonts.mono, fontSize: '0.7rem' }}>
                          <span style={{ color: colors.textFaint }}>{m.label}</span>
                          <span style={{ color: colors.text }}>{m.value}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: proj.github || proj.demo ? '1rem' : 0 }}>
                      {proj.stack.map((s) => (
                        <span key={s} style={{ fontFamily: fonts.mono, fontSize: '0.65rem', color: colors.textMuted, border: `1px solid ${colors.border}`, padding: '0.2rem 0.55rem', borderRadius: '20px' }}>
                          {s}
                        </span>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: '1.1rem' }}>
                      {proj.github && (
                        <a
                          href={proj.github}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          style={{ fontFamily: fonts.mono, fontSize: '0.72rem', color: accentColor, textDecoration: 'none' }}
                        >
                          Code ↗
                        </a>
                      )}
                      {proj.demo && proj.demo !== proj.github && (
                        <a
                          href={proj.demo}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          style={{ fontFamily: fonts.mono, fontSize: '0.72rem', color: accentColor, textDecoration: 'none' }}
                        >
                          Demo ↗
                        </a>
                      )}
                    </div>
                  </div>
                )}
                </div>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
