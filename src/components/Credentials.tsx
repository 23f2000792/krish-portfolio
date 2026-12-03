import React, { useMemo, useState } from 'react';
import { colors } from '../theme';
import { Reveal } from './Reveal';
import { credentials, type Credential } from '../credentials';
import * as certMedia from '../brand/cert_media';
import * as uploadedCertMedia from '../brand/certificates';

const certImageFor = (key?: string): string | undefined =>
  key ? ((uploadedCertMedia as Record<string, string>)[key] ?? (certMedia as Record<string, string>)[key]) : undefined;

const categories: { id: Credential['category'] | 'all'; label: string }[] = [
  { id: 'all', label: 'All credentials' },
  { id: 'hackathon', label: 'Hackathons' },
  { id: 'tech', label: 'Technical' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'competition', label: 'Competitions' },
];

export const Credentials: React.FC = () => {
  const [filter, setFilter] = useState<Credential['category'] | 'all'>('all');
  const visible = useMemo(
    () => filter === 'all' ? credentials : credentials.filter((c) => c.category === filter),
    [filter]
  );

  const verifiedCount = credentials.filter((c) => Boolean(c.verificationUrl)).length;
  const withVisuals = credentials.filter((c) => Boolean(c.imageKey)).length;

  return (
    <section id="credentials" className="showcase-section credentials-section">
      <div className="showcase-heading credentials-heading">
        <div>
          <Reveal>
            <span className="showcase-kicker"><span>06</span> / RECOGNITION & CREDENTIALS</span>
          </Reveal>
          <Reveal delayMs={70}>
            <h2 className="showcase-title">Proof, not <em>promises.</em></h2>
          </Reveal>
          <Reveal delayMs={120}>
            <p className="showcase-intro">
              Milestones, certifications and moments of learning collected along the way.
            </p>
          </Reveal>
        </div>
        <Reveal delayMs={150}>
          <div className="credential-summary">
            <div><strong>{String(credentials.length).padStart(2, '0')}</strong><span>CREDENTIALS</span></div>
            <i />
            <div><strong>{String(verifiedCount).padStart(2, '0')}</strong><span>VERIFIABLE</span></div>
          </div>
        </Reveal>
      </div>

      <div className="credential-filter-bar" role="group" aria-label="Filter credentials">
        <div className="credential-filter-label">FILTER BY</div>
        <div className="credential-filters">
          {categories.map((cat) => {
            const count = cat.id === 'all' ? credentials.length : credentials.filter((c) => c.category === cat.id).length;
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                className={`credential-filter ${active ? 'is-active' : ''}`}
                onClick={() => setFilter(cat.id)}
              >
                {cat.label}<span>{String(count).padStart(2, '0')}</span>
              </button>
            );
          })}
        </div>
        <div className="credential-visible-count">{String(visible.length).padStart(2, '0')} SHOWN</div>
      </div>

      <div className="credential-gallery">
        {visible.map((cred, i) => {
          const image = certImageFor(cred.imageKey);
          const accentColor = i % 2 === 0 ? colors.accent : colors.accent2;
          return (
            <Reveal key={cred.id} delayMs={Math.min(i, 7) * 45} className="credential-reveal">
              <article className="credential-card">
                <div className="credential-art">
                  {image ? (
                    <img src={image} alt={`${cred.title} certificate`} loading="lazy" />
                  ) : (
                    <div className="credential-art-placeholder">
                      <span>KG</span><small>{cred.organization}</small>
                    </div>
                  )}
                  <div className="credential-art-overlay" />
                  <span className="credential-serial">CREDENTIAL / {String(cred.id).padStart(3, '0')}</span>
                  <span className="credential-category">{cred.category}</span>
                  {cred.verificationUrl && <span className="credential-verified">VERIFIABLE ✓</span>}
                </div>
                <div className="credential-copy">
                  <div className="credential-date">{cred.date} <span>-</span> {cred.organization}</div>
                  <h3>{cred.title}</h3>
                  <p>{cred.description}</p>
                  <div className="credential-skills">
                    {cred.skills.slice(0, 3).map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                  <div className="credential-card-bottom">
                    <span>ISSUED BY <b>{cred.issuedBy}</b></span>
                    {cred.verificationUrl ? (
                      <a href={cred.verificationUrl} target="_blank" rel="noreferrer">VERIFY <b>↗</b></a>
                    ) : (
                      <span className="credential-no-link">PORTFOLIO RECORD</span>
                    )}
                  </div>
                  {image && (
                    <a
                      className="credential-download"
                      href={image}
                      download={`${cred.title.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase()}.webp`}
                      aria-label={`Download ${cred.title} certificate`}
                    >
                      DOWNLOAD CERTIFICATE <b>↓</b>
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
      <div className="showcase-footer-line">
        <span>LEARNING IS A CONTINUOUS BODY OF WORK.</span>
        <span>{String(withVisuals).padStart(2, '0')} VISUAL RECORDS</span>
      </div>
    </section>
  );
};

export default Credentials;
