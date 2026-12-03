import React, { useState } from 'react';
import { colors } from '../theme';
import { Reveal } from './Reveal';
import { TiltCard } from './TiltCard';
import { caseFiles } from '../data';
import * as media from '../brand/media';

const imageFor = (key?: string): string | undefined =>
  key ? (media as Record<string, string>)[key] : undefined;

export const Projects: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="projects" className="showcase-section projects-section">
      <div className="showcase-heading projects-heading">
        <div>
          <Reveal>
            <span className="showcase-kicker"><span>02</span> / SELECTED WORK</span>
          </Reveal>
          <Reveal delayMs={70}>
            <h2 className="showcase-title">Ideas into <em>impact.</em></h2>
          </Reveal>
          <Reveal delayMs={120}>
            <p className="showcase-intro">
              A collection of products, experiments and systems built to solve problems that matter.
            </p>
          </Reveal>
        </div>
        <Reveal delayMs={150}>
          <div className="showcase-side-note">
            <span className="showcase-side-number">{String(caseFiles.length).padStart(2, '0')}</span>
            <span>PROJECTS<br />& EXPERIMENTS</span>
          </div>
        </Reveal>
      </div>

      <div className="project-showcase-grid">
        {caseFiles.map((proj, i) => {
          const isFeatured = proj.id === 'proj-07';
          const isOpen = openId === proj.id;
          const image = imageFor(proj.imageKey);
          const accentColor = i % 2 === 0 ? colors.accent : colors.accent2;
          return (
            <Reveal key={proj.id} delayMs={Math.min(i, 5) * 65} className={`project-reveal ${isFeatured ? 'project-featured-reveal' : ''}`}>
              <TiltCard
                maxTilt={i === 0 ? 2.5 : 3.5}
                onClick={() => setOpenId(isOpen ? null : proj.id)}
                style={{ height: '100%' }}
              >
                <article className={`project-card ${isFeatured ? 'project-card-featured' : ''} ${isOpen ? 'project-card-open' : ''}`}>
                  <button
                    type="button"
                    className="project-card-main"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : proj.id)}
                  >
                    <div className="project-visual">
                      {image ? (
                        <img src={image} alt={`${proj.title} project preview`} loading={i < 2 ? 'eager' : 'lazy'} />
                      ) : (
                        <div className="project-visual-placeholder"><span>{proj.index}</span></div>
                      )}
                      <div className="project-visual-shade" />
                      <span className="project-index">{proj.index} <i>—</i> CASE STUDY</span>
                      <span className="project-open-mark">{isOpen ? '−' : '+'}</span>
                      {isFeatured && <span className="project-feature-label">FEATURED PROJECT</span>}
                    </div>
                    <div className="project-copy">
                      <div className="project-meta-line">
                        <span className="project-tag">{proj.tag}</span>
                        <span className="project-card-count">{String(i + 1).padStart(2, '0')} / {String(caseFiles.length).padStart(2, '0')}</span>
                      </div>
                      <h3>{proj.title}</h3>
                      <p>{proj.summary}</p>
                      <span className="project-explore">{isOpen ? 'CLOSE CASE STUDY' : 'EXPLORE PROJECT'} <b>↗</b></span>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="project-expanded">
                      <p className="project-detail">{proj.detail}</p>
                      <div className="project-metrics">
                        {proj.metrics.map((m) => (
                          <div key={m.label}>
                            <span>{m.label}</span>
                            <strong>{m.value}</strong>
                          </div>
                        ))}
                      </div>
                      <div className="project-expanded-bottom">
                        <div className="project-stack">
                          {proj.stack.map((s) => <span key={s}>{s}</span>)}
                        </div>
                        <div className="project-links">
                          {proj.github && <a href={proj.github} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>SOURCE CODE ↗</a>}
                          {proj.demo && proj.demo !== proj.github && <a href={proj.demo} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>LIVE EXPERIENCE ↗</a>}
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
      <div className="showcase-footer-line">
        <span>BUILT WITH CURIOSITY. REFINED THROUGH EXECUTION.</span>
        <a href="https://github.com/23f2000792" target="_blank" rel="noreferrer">MORE ON GITHUB ↗</a>
      </div>
    </section>
  );
};

export default Projects;
