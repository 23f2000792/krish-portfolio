import { useEffect, useMemo, useState } from 'react';
import type { FormEvent, MouseEvent } from 'react';
import { caseFiles, education, experiences, stats, thoughts } from './data';
import type { CaseFile } from './data';
import { credentials } from './credentials';
import type { Credential } from './credentials';
import { books } from './books';
import { credentialImages, projectImages } from './media';

type WorkStream = {
  id: string;
  number: string;
  title: string;
  short: string;
  intro: string;
  note: string;
  projectIds: string[];
  tone: 'blue' | 'orange' | 'green' | 'violet' | 'ink';
};

const streams: WorkStream[] = [
  {
    id: 'products', number: '01', title: 'Digital products', short: 'Interfaces that do real work',
    intro: 'Web applications, platforms and product experiences built around real people and practical workflows.',
    note: 'PRODUCT ENGINEERING / WEB SYSTEMS', projectIds: ['proj-sportify', 'proj-sports-oms', 'proj-05', 'proj-finwise', 'proj-quiz-master', 'proj-deckify'], tone: 'blue',
  },
  {
    id: 'intelligence', number: '02', title: 'Applied intelligence', short: 'Models with a job to do',
    intro: 'Applied AI, retrieval systems, agents and machine-learning experiments that make information more useful.',
    note: 'MACHINE LEARNING / GENERATIVE AI', projectIds: ['proj-documind', 'proj-06', 'proj-08', 'proj-01', 'proj-02', 'proj-deckify', 'proj-09'], tone: 'orange',
  },
  {
    id: 'data', number: '03', title: 'Data & research', short: 'Evidence before assumption',
    intro: 'Analytical projects that move from raw information to tested models, explanations and decisions.',
    note: 'DATA SCIENCE / QUANTITATIVE RESEARCH', projectIds: ['proj-nifty-trend-analyzer', 'proj-07', 'proj-08', 'proj-finwise', 'proj-09'], tone: 'green',
  },
  {
    id: 'operations', number: '04', title: 'Sports & operations', short: 'Systems for people in motion',
    intro: 'Operational platforms and community systems shaped by hands-on experience organizing large student programmes.',
    note: 'STUDENT OPERATIONS / COMMUNITY SYSTEMS', projectIds: ['proj-sportify', 'proj-sports-oms', 'proj-05'], tone: 'violet',
  },
  {
    id: 'experiments', number: '05', title: 'Experiments & prototypes', short: 'Ideas tested in the open',
    intro: 'Hackathon builds, civic and sustainability concepts, games and smaller experiments that explore a useful idea.',
    note: 'PROTOTYPING / EXPLORATION', projectIds: ['proj-01', 'proj-02', 'proj-03', 'proj-04', 'proj-10'], tone: 'ink',
  },
];

const featuredIds = ['proj-sports-oms', 'proj-documind', 'proj-nifty-trend-analyzer', 'proj-sportify'];
const skillColumns = [
  { label: 'ENGINEERING', items: ['Python', 'TypeScript', 'React', 'FastAPI', 'PostgreSQL'] },
  { label: 'DATA & ML', items: ['Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'PyTorch'] },
  { label: 'AREAS OF WORK', items: ['Applied machine learning', 'RAG systems', 'NLP', 'Product engineering', 'Operations design'] },
];
const filterOptions = [
  { label: 'All credentials', value: 'all' },
  { label: 'Technical', value: 'tech' },
  { label: 'Leadership', value: 'leadership' },
  { label: 'Competitions', value: 'competition' },
  { label: 'Hackathons', value: 'hackathon' },
];

function streamFromPath(path: string): string | null {
  const match = path.match(/^\/work\/([^/]+)\/?$/);
  const id = match?.[1];
  return id && streams.some(stream => stream.id === id) ? id : null;
}

function Arrow({ diagonal = true }: { diagonal?: boolean }) {
  return <span className="arrow" aria-hidden="true">{diagonal ? '↗' : '→'}</span>;
}

function SectionLabel({ number, children }: { number: string; children: string }) {
  return <div className="section-label"><span>{number}</span><i />{children}</div>;
}

export default function App() {
  const [activeStream, setActiveStream] = useState<string | null>(() => streamFromPath(window.location.pathname));
  const [transitioning, setTransitioning] = useState(false);
  const [projectOpen, setProjectOpen] = useState<CaseFile | null>(null);
  const [credentialOpen, setCredentialOpen] = useState<Credential | null>(null);
  const [credentialFilter, setCredentialFilter] = useState('all');
  const [contactStatus, setContactStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [contactError, setContactError] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('home');
  const selectedStream = streams.find(stream => stream.id === activeStream) ?? null;
  const selectedProjects = useMemo(() => selectedStream ? caseFiles.filter(project => selectedStream.projectIds.includes(project.id)) : [], [selectedStream]);
  const filteredCredentials = useMemo(() => credentials.filter(item => credentialFilter === 'all' || item.category === credentialFilter), [credentialFilter]);
  const featuredProjects = useMemo(() => featuredIds.map(id => caseFiles.find(project => project.id === id)).filter((project): project is CaseFile => Boolean(project)), []);

  useEffect(() => {
    const handlePop = () => {
      setActiveStream(streamFromPath(window.location.pathname));
      setProjectOpen(null);
      setCredentialOpen(null);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  useEffect(() => {
    const nodes = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(node => node.classList.add('in-view'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [activeStream]);

  useEffect(() => {
    const modalOpen = Boolean(projectOpen || credentialOpen);
    if (!modalOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setProjectOpen(null);
        setCredentialOpen(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [projectOpen, credentialOpen]);

  useEffect(() => {
    document.title = selectedStream ? `${selectedStream.title} — Krish Gupta` : 'Krish Gupta — Systems, Intelligence & Execution';
  }, [selectedStream]);

  function navigateToStream(id: string) {
    if (transitioning) return;
    setMenuOpen(false);
    setTransitioning(true);
    window.setTimeout(() => {
      window.history.pushState({}, '', `/work/${id}/`);
      setActiveStream(id);
      setProjectOpen(null);
      window.scrollTo({ top: 0, behavior: 'auto' });
      setTransitioning(false);
    }, 260);
  }

  function navigateHome(anchor?: string) {
    if (selectedStream) {
      setTransitioning(true);
      window.setTimeout(() => {
        window.history.pushState({}, '', anchor ? `/#${anchor}` : '/');
        setActiveStream(null);
        setMenuOpen(false);
        setTransitioning(false);
        window.setTimeout(() => {
          if (anchor) document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' });
          else window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 50);
      }, 220);
    } else {
      setMenuOpen(false);
      if (anchor) document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  async function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (contactStatus === 'sending') return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    setContactStatus('sending');
    setContactError('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: String(formData.get('name') || '').trim(),
          email: String(formData.get('email') || '').trim(),
          message: String(formData.get('message') || '').trim(),
          website: String(formData.get('website') || ''),
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.error || 'The message could not be sent. Please try again.');
      setContactStatus('sent');
      form.reset();
    } catch (error) {
      setContactStatus('error');
      setContactError(error instanceof Error ? error.message : 'Something went wrong. Please email me directly.');
    }
  }

  function handleCardTilt(event: MouseEvent<HTMLElement>) {
    if (window.matchMedia('(hover: none)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    event.currentTarget.style.setProperty('--rx', `${(0.5 - y) * 3.2}deg`);
    event.currentTarget.style.setProperty('--ry', `${(x - 0.5) * 4.2}deg`);
  }

  function resetCardTilt(event: MouseEvent<HTMLElement>) {
    event.currentTarget.style.setProperty('--rx', '0deg');
    event.currentTarget.style.setProperty('--ry', '0deg');
  }

  return (
    <div className={`studio ${transitioning ? 'is-transitioning' : ''}`}>
      <header className="site-header">
        <a className="brand" href="/" onClick={event => { event.preventDefault(); navigateHome(); }} aria-label="Krish Gupta home">
          <span className="brand-mark">KG</span><span className="brand-name">KRISH GUPTA<span> / PERSONAL STUDIO</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {selectedStream ? <button onClick={() => navigateHome()}>Overview</button> : <>
            <button className={activeNav === 'work' ? 'active' : ''} onClick={() => { setActiveNav('work'); navigateHome('work'); }}>Work</button>
            <button onClick={() => navigateHome('about')}>About</button>
            <button onClick={() => navigateHome('capabilities')}>Capabilities</button>
            <button onClick={() => navigateHome('method')}>Approach</button>
            <button onClick={() => navigateHome('trajectory')}>Trajectory</button>
            <button onClick={() => navigateHome('contact')}>Contact</button>
          </>}
        </nav>
        <div className="header-right"><span className="availability"><i /> OPEN TO SELECT COLLABORATIONS</span><button className={`menu-button ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(value => !value)} aria-label="Toggle navigation" aria-expanded={menuOpen}><span /><span /></button></div>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'visible' : ''}`} aria-hidden={!menuOpen}>
        <button onClick={() => navigateHome('work')}>Work <Arrow /></button>
        <button onClick={() => navigateHome('about')}>About <Arrow /></button>
        <button onClick={() => navigateHome('capabilities')}>Capabilities <Arrow /></button>
        <button onClick={() => navigateHome('method')}>Approach <Arrow /></button>
        <button onClick={() => navigateHome('trajectory')}>Trajectory <Arrow /></button>
        <button onClick={() => navigateHome('contact')}>Contact <Arrow /></button>
      </div>

      <main key={selectedStream?.id ?? 'home'} className="page-content">
        {selectedStream ? (
          <section className={`stream-page tone-${selectedStream.tone}`}>
            <div className="stream-topline"><button className="back-link" onClick={() => navigateHome('work')}>← ALL WORK</button><span>{selectedStream.number} / FIVE PRACTICE AREAS</span></div>
            <div className="stream-hero" data-reveal>
              <div className="stream-kicker">{selectedStream.note}</div>
              <h1>{selectedStream.title}<span>.</span></h1>
              <p>{selectedStream.intro}</p>
              <div className="stream-count"><strong>{String(selectedProjects.length).padStart(2, '0')}</strong><span>PROJECTS IN THIS COLLECTION</span></div>
            </div>
            <div className="stream-grid">
              {selectedProjects.map((project, index) => <ProjectCard project={project} index={index} key={project.id} onOpen={() => setProjectOpen(project)} />)}
            </div>
            <div className="stream-footer"><span>THE WORK IS ALWAYS IN PROGRESS.</span><button onClick={() => navigateHome('contact')}>HAVE SOMETHING IN MIND? <Arrow /></button></div>
          </section>
        ) : (
          <>
            <section className="hero" id="home">
              <div className="hero-gridline" aria-hidden="true" />
              <div className="hero-copy">
                <div className="hero-eyebrow"><span className="eyebrow-line" /> DATA SCIENCE / APPLIED AI / SYSTEMS</div>
                <p className="hero-pretitle">Hello, I’m</p>
                <h1>Krish<br /><em>Gupta.</em></h1>
                <p className="hero-description">I work at the intersection of <strong>technical problem-solving</strong>, thoughtful product building and the human systems that make ambitious work happen.</p>
                <p className="hero-education">B.S. Data Science, IIT Madras <span>·</span> Major in Artificial Intelligence, IIT Ropar</p>
                <div className="hero-actions"><button className="button-primary" onClick={() => navigateHome('work')}>Explore the work <Arrow /></button><a className="button-text" href="/Krish-Gupta-Resume.pdf" download>Download résumé <span>↓</span></a></div>
              </div>
              <div className="hero-visual">
                <div className="portrait-index">01 <span>/</span> THE PERSON</div>
                <div className="portrait-wrap"><img className="portrait" src="/krish-portrait.jpg" alt="Portrait of Krish Gupta" fetchPriority="high" /></div>
                <div className="portrait-caption"><span>KRISH GUPTA</span><span>PUNJAB, INDIA</span></div>
                <div className="portrait-side-note">BUILDING WITH INTENT — 2026</div>
              </div>
              <div className="hero-footer"><span>INDEPENDENT THINKER. CONSIDERED BUILDER.</span><span>SCROLL TO EXPLORE ↓</span></div>
            </section>

            <section className="signal-strip" aria-label="Selected impact">
              {stats.map((item, index) => <div className="signal-stat" key={item.label}><strong>{item.value}</strong><span>{item.label}</span><small>0{index + 1}</small></div>)}
            </section>

            <section className="section featured-section" id="selected-work">
              <SectionLabel number="01">A FEW THINGS I’VE PUT INTO THE WORLD</SectionLabel>
              <div className="section-heading" data-reveal><div><p className="eyebrow">SELECTED WORK</p><h2>Ideas are easy.<br /><em>Making them useful is the work.</em></h2></div><p className="heading-aside">From AI experiments to products and operational systems, each project starts with a problem worth understanding.</p></div>
              <div className="featured-grid">
                {featuredProjects.map((project, index) => <ProjectCard project={project} index={index} key={project.id} onOpen={() => setProjectOpen(project)} featured />)}
              </div>
            </section>

            <section className="work-index-section" id="work">
              <div className="section-label section-label-light"><span>02</span><i />HOW THE WORK IS ORGANISED</div>
              <div className="work-index-heading" data-reveal><div><p className="eyebrow">FIVE DIRECTIONS</p><h2>Different problems.<br /><em>One way of thinking.</em></h2></div><p>Explore by discipline. Each collection opens as its own page, with the projects, decisions and technical details behind it.</p></div>
              <div className="stream-list">
                {streams.map(stream => <button className={`stream-row tone-${stream.tone}`} key={stream.id} onClick={() => navigateToStream(stream.id)}>
                  <span className="stream-row-number">{stream.number}</span><span className="stream-row-title">{stream.title}</span><span className="stream-row-short">{stream.short}</span><span className="stream-row-arrow"><Arrow /></span><span className="stream-row-line" />
                </button>)}
              </div>
              <div className="work-index-foot"><span>17 PROJECTS / FIVE COLLECTIONS</span><span>SELECT A DIRECTION TO EXPLORE</span></div>
            </section>

            <section className="method-section" id="method">
              <div className="section-label section-label-light"><span>03</span><i />A PRACTICAL WAY TO MOVE FROM IDEA TO OUTCOME</div>
              <div className="method-heading" data-reveal><h2>Think clearly.<br /><em>Build deliberately.</em></h2><p>Good work is rarely one dramatic leap. It is a sequence of better questions, useful decisions and thoughtful iterations.</p></div>
              <div className="method-steps">
                {[
                  ['01', 'Understand', 'Find the real problem, its constraints and the people affected by it.'],
                  ['02', 'Structure', 'Turn ambiguity into a clear model, plan or system that can be tested.'],
                  ['03', 'Build', 'Make the smallest useful version, then strengthen it with feedback.'],
                  ['04', 'Make it hold', 'Measure what matters, document the details and prepare it for real use.'],
                ].map(([number, title, description], index) => <article className="method-step" key={number} data-reveal><span className="method-step-number">{number}</span><span className="method-step-connector" /><h3>{title}</h3><p>{description}</p><span className="method-step-end">{index === 3 ? 'OUTCOME' : 'NEXT'}</span></article>)}
              </div>
            </section>

            <section className="section about-section" id="about">
              <SectionLabel number="04">A LITTLE CONTEXT</SectionLabel>
              <div className="about-grid">
                <div className="about-title" data-reveal><p className="eyebrow">THE THROUGH-LINE</p><h2>Not just code.<br />Not just people.<br /><em>The space between.</em></h2></div>
                <div className="about-copy" data-reveal><p className="about-lead">I’m pursuing Data Science at IIT Madras and have completed a Major in Artificial Intelligence at IIT Ropar.</p><p>My interests move between machine learning, product engineering, research and the messy, rewarding work of leading communities. I enjoy taking an unclear problem, finding its structure, and building something people can actually use.</p><p>Outside the technical work, I’ve helped run student societies, build event systems and coordinate teams across large programmes. That experience shapes how I approach products: systems should work for the people inside them, not the other way around.</p><a className="inline-link" href="https://www.linkedin.com/in/krish-gupta-11612327a/" target="_blank" rel="noreferrer">More about my work <Arrow /></a></div>
              </div>
            </section>

            <section className="capabilities-section" id="capabilities">
              <div className="section-label section-label-light"><span>05</span><i />TOOLS ARE THE MATERIAL, NOT THE IDENTITY</div>
              <div className="capabilities-top" data-reveal><h2>A focused<br /><em>technical toolkit.</em></h2><p>I keep the stack practical: tools I can use to investigate a problem, build a working system and evaluate whether it actually helped.</p></div>
              <div className="capability-columns">
                {skillColumns.map((column, index) => <div className="capability-column" key={column.label} data-reveal><div className="capability-number">0{index + 1}</div><h3>{column.label}</h3><ul>{column.items.map(item => <li key={item}>{item}</li>)}</ul></div>)}
              </div>
            </section>

            <section className="section trajectory-section" id="trajectory">
              <SectionLabel number="06">THE PEOPLE, PLACES AND RESPONSIBILITIES</SectionLabel>
              <div className="section-heading" data-reveal><div><p className="eyebrow">THE TIMELINE</p><h2>Built through<br /><em>doing the work.</em></h2></div><p className="heading-aside">A few chapters that have shaped the way I lead, collaborate and deliver.</p></div>
              <div className="timeline-list">
                {experiences.map((item, index) => <article className="timeline-item" key={`${item.organization}-${item.role}`} data-reveal><div className="timeline-meta"><span>{String(index + 1).padStart(2, '0')}</span><small>{item.duration}</small></div><div className="timeline-body"><h3>{item.role}</h3><p className="timeline-org">{item.organization}</p><p>{item.description}</p><ul>{item.achievements.slice(0, 3).map(achievement => <li key={achievement}>{achievement}</li>)}</ul></div><span className="timeline-dot" /></article>)}
              </div>
              <div className="education-block" data-reveal><div className="education-heading"><span>EDUCATION</span><span>THE FORMAL FOUNDATION</span></div><div className="education-list">{education.slice(0, 2).map((item, index) => <div className="education-row" key={item.institution}><span>0{index + 1}</span><div><h3>{item.institution}</h3><p>{item.degree}</p></div><small>{item.period}</small></div>)}</div></div>
            </section>

            <section className="credentials-section" id="credentials">
              <div className="section-label section-label-light"><span>07</span><i />THE RECORD, NOT THE CLAIM</div>
              <div className="credentials-heading" data-reveal><div><p className="eyebrow">CREDENTIALS & RECOGNITION</p><h2>Proof of practice.</h2></div><p>Selected certifications, competition results and leadership recognitions. Browse the full archive by category.</p></div>
              <div className="credential-toolbar"><div className="credential-filters">{filterOptions.map(option => <button key={option.value} className={credentialFilter === option.value ? 'selected' : ''} onClick={() => setCredentialFilter(option.value)}>{option.label}</button>)}</div><span>{filteredCredentials.length} RECORDS</span></div>
              <div className="credential-grid">{filteredCredentials.map((credential, index) => <button className="credential-card" key={credential.id} onClick={() => setCredentialOpen(credential)} data-reveal><span className="credential-card-top"><span>{credential.category.toUpperCase()}</span><span>{credential.date}</span></span><span className="credential-card-title">{credential.title}</span><span className="credential-card-org">{credential.organization}</span><span className="credential-card-bottom"><span>VIEW RECORD</span><Arrow /></span></button>)}</div>
            </section>

            <section className="section writing-section" id="writing">
              <SectionLabel number="08">RESEARCH, NOTES AND LONG-FORM WORK</SectionLabel>
              <div className="section-heading" data-reveal><div><p className="eyebrow">WRITING & IDEAS</p><h2>Some thinking<br /><em>belongs on paper.</em></h2></div><p className="heading-aside">A technical write-up and a couple of longer projects about learning, leadership and the people behind the work.</p></div>
              <div className="writing-entries">
                {thoughts.filter(item => !/when we were twenty/i.test(item.title)).map((item, index) => <a className="writing-entry" href="/articles/from-concept-to-accuracy.pdf" target="_blank" rel="noreferrer" key={item.id}><span>ARTICLE / 0{index + 1}</span><div><h3>{item.title}</h3><p>{item.excerpt}</p><small>{item.date} · {item.readTime}</small></div><Arrow /></a>)}
                {books.map((book, index) => <a className="writing-entry book-entry" href={book.buyUrl} target="_blank" rel="noreferrer" key={book.id}><span>BOOK / 0{index + 1}</span><div><h3>{book.title}</h3><strong>{book.subtitle}</strong><p>{book.description}</p><small>{book.published} · {book.pages} pages</small></div><Arrow /></a>)}
              </div>
            </section>

            <section className="contact-section" id="contact">
              <div className="contact-topline"><SectionLabel number="09">A GOOD CONVERSATION STARTS HERE</SectionLabel><span>KRISH GUPTA / PUNJAB, INDIA</span></div>
              <div className="contact-grid"><div className="contact-copy" data-reveal><p className="eyebrow">HAVE A PROJECT, QUESTION OR OPPORTUNITY?</p><h2>Let’s make<br /><em>something useful.</em></h2><p>Tell me what you’re thinking. No elaborate brief required — just a note to get the conversation started.</p><a href="mailto:krishgupta200510@gmail.com">krishgupta200510@gmail.com <Arrow /></a><div className="contact-links"><a href="https://www.linkedin.com/in/krish-gupta-11612327a/" target="_blank" rel="noreferrer">LINKEDIN <Arrow /></a><a href="https://github.com/23f2000792" target="_blank" rel="noreferrer">GITHUB <Arrow /></a></div></div>
                <div className="contact-form-wrap" data-reveal>
                  {contactStatus === 'sent' ? <div className="form-success"><span>MESSAGE SENT</span><h3>Thanks for reaching out.</h3><p>Your note is in my inbox. I’ll get back to you as soon as I can.</p><button onClick={() => setContactStatus('idle')}>SEND ANOTHER NOTE <Arrow /></button></div> : <form className="simple-contact-form" onSubmit={submitContact}>
                    <div className="form-heading"><span>01 / YOUR MESSAGE</span><span>ALL FIELDS REQUIRED</span></div>
                    <label>Your name<input type="text" name="name" autoComplete="name" placeholder="Name" required maxLength={120} /></label>
                    <label>Email address<input type="email" name="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} /></label>
                    <label>What would you like to discuss?<textarea name="message" placeholder="A little context is enough to begin..." rows={5} minLength={8} maxLength={5000} required /></label>
                    <label className="honeypot">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
                    {contactError && <p className="form-error" role="alert">{contactError}</p>}
                    <div className="form-footer"><span>YOUR DETAILS ARE ONLY USED TO REPLY.</span><button type="submit" disabled={contactStatus === 'sending'}>{contactStatus === 'sending' ? 'SENDING…' : 'SEND MESSAGE'} <Arrow /></button></div>
                  </form>}
                </div>
              </div>
              <footer className="site-footer"><span>© {new Date().getFullYear()} KRISH GUPTA</span><span>DESIGNED WITH INTENT. BUILT TO KEEP EVOLVING.</span><a href="#home">BACK TO TOP ↑</a></footer>
            </section>
          </>
        )}
      </main>

      {(projectOpen || credentialOpen) && <div className="modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) { setProjectOpen(null); setCredentialOpen(null); } }}>
        <div className="detail-modal" role="dialog" aria-modal="true" aria-label={projectOpen?.title ?? credentialOpen?.title}>
          <button className="modal-close" onClick={() => { setProjectOpen(null); setCredentialOpen(null); }} aria-label="Close dialog">×</button>
          {projectOpen && <>
            <div className="modal-index">PROJECT / {projectOpen.index}</div>
            <div className="modal-media">{projectOpen.imageKey && projectImages[projectOpen.imageKey] && <img src={projectImages[projectOpen.imageKey]} alt={`${projectOpen.title} project preview`} />}</div>
            <p className="eyebrow">{projectOpen.tag}</p><h2>{projectOpen.title}</h2><p className="modal-summary">{projectOpen.summary}</p><p className="modal-detail">{projectOpen.detail}</p>
            <div className="modal-metrics">{projectOpen.metrics.map(metric => <div key={metric.label}><small>{metric.label}</small><strong>{metric.value}</strong></div>)}</div>
            <div className="modal-stack">{projectOpen.stack.map(item => <span key={item}>{item}</span>)}</div>
            <div className="modal-links">{projectOpen.demo && <a href={projectOpen.demo} target="_blank" rel="noreferrer">LIVE PROJECT <Arrow /></a>}{projectOpen.github && <a href={projectOpen.github} target="_blank" rel="noreferrer">SOURCE CODE <Arrow /></a>}</div>
          </>}
          {credentialOpen && <>
            <div className="modal-index">CREDENTIAL / {String(credentialOpen.id).padStart(3, '0')}</div>
            <div className="credential-modal-image">{credentialOpen.imageKey && credentialImages[credentialOpen.imageKey] ? <img src={credentialImages[credentialOpen.imageKey]} alt={`${credentialOpen.title} certificate`} /> : <span>KRISH GUPTA / CREDENTIAL</span>}</div>
            <p className="eyebrow">{credentialOpen.category.toUpperCase()} · {credentialOpen.date}</p><h2>{credentialOpen.title}</h2><p className="credential-modal-org">{credentialOpen.organization}</p><p className="modal-detail">{credentialOpen.description}</p>
            {credentialOpen.verificationUrl && <a className="verify-link" href={credentialOpen.verificationUrl} target="_blank" rel="noreferrer">VERIFY CREDENTIAL <Arrow /></a>}
          </>}
        </div>
      </div>}
    </div>
  );
}

function ProjectCard({ project, index, onOpen, featured = false }: { project: CaseFile; index: number; onOpen: () => void; featured?: boolean }) {
  const image = project.imageKey ? projectImages[project.imageKey] : undefined;
  return <button className={`project-card ${featured ? 'is-featured' : ''}`} onClick={onOpen} data-reveal>
    <div className="project-card-image">{image ? <img src={image} alt={`${project.title} preview`} loading="lazy" /> : <div className="project-image-fallback">KG<span>/{project.index}</span></div>}<span className="project-card-index">{project.index} / SELECTED WORK</span><span className="project-card-open"><Arrow /></span></div>
    <div className="project-card-content"><div className="project-card-tag">{project.tag}</div><h3>{project.title}</h3><p>{project.summary}</p><div className="project-card-bottom"><span>{project.stack.slice(0, 3).join(' · ')}</span><span>VIEW PROJECT <Arrow /></span></div></div>
  </button>;
}
