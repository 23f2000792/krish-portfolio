import React, { useMemo, useState } from 'react';
import { colors } from '../theme';
import { Reveal } from './Reveal';
import { TiltCard } from './TiltCard';
import { caseFiles } from '../data';
import * as media from '../brand/media';

const imageFor = (key?: string): string | undefined =>
  key ? (media as Record<string, string>)[key] : undefined;

export const Projects: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(null);
  const [filter, setFilter] = useState('All work');
  const filters = ['All work', 'AI & ML', 'Web & product', 'Agents', 'NLP', 'Games'];
  const matchesFilter = (proj: typeof caseFiles[number], selected: string) => {
    if (selected === 'All work') return true;
    const tag = proj.tag.toLowerCase();
    if (selected === 'AI & ML') return /machine learning|generative ai|agritech/.test(tag) || /stock market|krishisetu/.test(proj.title.toLowerCase());
    if (selected === 'Web & product') return /web|full-stack/.test(tag);
    if (selected === 'Agents') return /agents/.test(tag) || /agent/i.test(proj.title);
    if (selected === 'NLP') return /nlp/.test(tag) || /headline/i.test(proj.title);
    if (selected === 'Games') return /game dev/.test(tag) || /blastgrid/i.test(proj.title);
    return false;
  };
  const visibleProjects = useMemo(() => caseFiles.filter((proj) => matchesFilter(proj, filter)), [filter]);
  const visibleCountFor = (selected: string) => caseFiles.filter((proj) => matchesFilter(proj, selected)).length;

  return (
    <section id="projects" className="showcase-section projects-section">
      <div className="showcase-heading projects-heading">
        <div>
          <Reveal>
            <span className="showcase-kicker"><span>02</span> / SELECTED WORK</span>
          </Reveal>
          <Reveal delayMs={70}>
            <h2 className="showcase-title">Selected <em>projects.</em></h2>
          </Reveal>
          <Reveal delayMs={120}>
            <p className="showcase-intro">
              A mix of deployed products, hackathon builds and experiments. Open a card to see what went into it and try the live version.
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

      <div className="project-filter-bar" role="group" aria-label="Filter projects">
        <span className="project-filter-label">EXPLORE BY</span>
        <div className="project-filters">
          {filters.map((item) => (
            <button key={item} type="button" aria-pressed={filter === item}
              className={`project-filter ${filter === item ? 'is-active' : ''}`}
              onClick={() => { setFilter(item); setOpenId(null); }}>
              {item}<span>{visibleCountFor(item)}</span>
            </button>
          ))}
        </div>
        <span className="project-visible-count">{String(visibleProjects.length).padStart(2, '0')} SHOWN</span>
      </div>

      <div className="project-showcase-grid">
        {visibleProjects.map((proj, i) => {
          const isFeatured = filter === 'All work' && proj.id === 'proj-sportify';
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
                      <span className="project-index">{proj.index} <i>-</i> CASE STUDY</span>
                      <span className="project-open-mark">{isOpen ? '−' : '+'}</span>
                      {isFeatured && <span className="project-feature-label">FEATURED PROJECT</span>}
                    </div>
                    <div className="project-copy">
                      <div className="project-meta-line">
                        <span className="project-tag">{proj.tag}</span>
                        <span className="project-card-count">{String(i + 1).padStart(2, '0')} / {String(visibleProjects.length).padStart(2, '0')}</span>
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
                          {proj.adminPortal && <a href={proj.adminPortal} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>ADMIN PORTAL ↗</a>}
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
        <span>PROJECTS, EXPERIMENTS AND BUILDS.</span>
        <a href="https://github.com/23f2000792" target="_blank" rel="noreferrer">MORE ON GITHUB ↗</a>
      </div>
    </section>
  );
};

export default Projects;
