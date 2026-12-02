import React, { useMemo, useState } from 'react';
import { colors, fonts, zones, type } from '../theme';
import { Reveal } from './Reveal';
import { TiltCard } from './TiltCard';
import { credentials, type Credential } from '../credentials';
import * as certMedia from '../brand/cert_media';

const certImageFor = (key?: string): string | undefined => (key ? (certMedia as Record<string, string>)[key] : undefined);

const categories: { id: Credential['category'] | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'hackathon', label: 'Hackathons' },
  { id: 'tech', label: 'Technical' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'competition', label: 'Competitions' },
];

export const Credentials: React.FC = () => {
  const [filter, setFilter] = useState<Credential['category'] | 'all'>('all');

  const visible = useMemo(
    () => (filter === 'all' ? credentials : credentials.filter((c) => c.category === filter)),
    [filter]
  );

  return (
    <section id="credentials" style={{ padding: '10rem 4vw', borderTop: `1px solid ${colors.border}`, background: zones.warm }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1.5rem' }}>
        <div>
          <Reveal>
            <span style={{ fontFamily: fonts.mono, fontSize: '0.78rem', color: colors.accent }}>06. Credentials</span>
          </Reveal>
          <h2
            style={{
              ...type.h2,
              color: colors.text,
              margin: '1.25rem 0 0',
              maxWidth: '680px',
            }}
          >
            <Reveal>Seventeen certificates and a couple of wins worth showing.</Reveal>
          </h2>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
        {categories.map((cat, ci) => {
          const pillColor = ci % 2 === 0 ? colors.accent : colors.accent2;
          const isActive = filter === cat.id;
          return (
            <button
              key={cat.id}
              data-magnetic="true"
              onClick={() => setFilter(cat.id)}
              style={{
                fontFamily: fonts.mono,
                fontSize: '0.75rem',
                color: isActive ? colors.bg : colors.textMuted,
                background: isActive ? pillColor : colors.panel,
                border: `1px solid ${isActive ? pillColor : colors.border}`,
                borderRadius: '20px',
                padding: '0.4rem 1rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', maxWidth: '1200px' }}>
        {visible.map((cred, i) => {
          const accentColor = i % 2 === 0 ? colors.accent : colors.accent2;
          return (
            <Reveal key={cred.id} delayMs={Math.min(i, 8) * 50}>
              <TiltCard maxTilt={4} style={{ height: '100%' }}>
                <a
                  href={cred.verificationUrl || '#credentials'}
                  onClick={(e) => {
                    if (!cred.verificationUrl) e.preventDefault();
                  }}
                  target={cred.verificationUrl ? '_blank' : undefined}
                  rel={cred.verificationUrl ? 'noreferrer' : undefined}
                  data-magnetic="true"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    background: colors.panel,
                    border: `1px solid ${colors.border}`,
                    borderRadius: '14px',
                    padding: 0,
                    overflow: 'hidden',
                    textDecoration: 'none',
                    color: colors.text,
                    height: '100%',
                  }}
                >
                  {certImageFor(cred.imageKey) && (
                    <div style={{ width: '100%', height: '130px', overflow: 'hidden', background: colors.bgAlt, position: 'relative' }}>
                      <img
                        src={certImageFor(cred.imageKey)}
                        alt={cred.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                      <div style={{ position: 'absolute', top: '0.7rem', right: '0.7rem', width: '8px', height: '8px', borderRadius: '50%', background: accentColor }} />
                    </div>
                  )}
                  <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <div style={{ fontFamily: fonts.mono, fontSize: '0.68rem', color: accentColor, marginBottom: '0.75rem' }}>
                      {cred.date} · {cred.organization}
                    </div>
                    <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: '1.05rem', letterSpacing: '-0.01em', marginBottom: '0.6rem', lineHeight: 1.3 }}>
                      {cred.title}
                    </div>
                    <div style={{ fontFamily: fonts.sans, fontSize: '0.84rem', color: colors.textMuted, lineHeight: 1.6, marginBottom: '1rem' }}>
                      {cred.description}
                    </div>
                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                      {cred.skills.slice(0, 3).map((s) => (
                        <span key={s} style={{ fontFamily: fonts.mono, fontSize: '0.63rem', color: colors.textFaint, border: `1px solid ${colors.border}`, padding: '0.18rem 0.5rem', borderRadius: '20px' }}>
                          {s}
                        </span>
                      ))}
                    </div>
                    {cred.verificationUrl && (
                      <div style={{ fontFamily: fonts.mono, fontSize: '0.68rem', color: accentColor, marginTop: '1rem' }}>
                        Verify ↗
                      </div>
                    )}
                  </div>
                </a>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

export default Credentials;
