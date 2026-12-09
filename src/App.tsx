import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { caseFiles, education, experiences, stats, thoughts } from './data';
import type { CaseFile } from './data';
import { streams } from './workStreams';
import { credentials } from './credentials';
import type { Credential } from './credentials';
import { books } from './books';
import { credentialImages, projectImages } from './media';


const navigationItems = [
  { label: 'Home', id: 'home', active: 'home' },
  { label: 'About', id: 'about', active: 'about' },
  { label: 'Skills', id: 'capabilities', active: 'skills' },
  { label: 'Projects', id: 'projects', active: 'projects' },
  { label: 'Experience', id: 'experience', active: 'experience' },
  { label: 'Certificates', id: 'credentials', active: 'credentials' },
  { label: 'Writing', id: 'writing', active: 'writing' },
  { label: 'Contact', id: 'contact', active: 'contact' },
];

const featuredIds = ['proj-sports-oms', 'proj-documind', 'proj-nifty-trend-analyzer', 'proj-sportify'];
const skillColumns = [
  { label: 'ENGINEERING', items: ['Python', 'TypeScript', 'React', 'FastAPI', 'PostgreSQL'] },
  { label: 'DATA & MODELLING', items: ['Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'PyTorch'] },
  { label: 'WHAT I WORK ON', items: ['Data analysis', 'Predictive modelling', 'Document search', 'Product development', 'Event operations'] },
];
const filterOptions = [
  { label: 'All records', value: 'all' },
  { label: 'Technical', value: 'tech' },
  { label: 'Leadership', value: 'leadership' },
  { label: 'Competitions', value: 'competition' },
  { label: 'Hackathons', value: 'hackathon' },
] as const;

const featuredCredentialId = 38;
const credentialCategoryNames: Record<Credential['category'], string> = {
  tech: 'Technical',
  leadership: 'Leadership',
  competition: 'Competition',
  hackathon: 'Hackathon',
};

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


const SITE_ORIGIN = 'https://www.krishgupta.in';
const HOME_TITLE = 'Krish Gupta | Data Science, Software & Student Leadership';
const HOME_DESCRIPTION = 'Krish Gupta studies Data Science at IIT Madras and builds practical software, data projects and student-led initiatives. Explore his work and experience.';

function setMetaContent(selector: string, attribute: string, key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

function setCanonicalUrl(path: string) {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.rel = 'canonical';
    document.head.appendChild(element);
  }
  element.href = new URL(path, SITE_ORIGIN).toString();
}

export default function App() {
  const [activeStream, setActiveStream] = useState<string | null>(() => streamFromPath(window.location.pathname));
  const [transitioning, setTransitioning] = useState(false);
  const [projectOpen, setProjectOpen] = useState<CaseFile | null>(null);
  const [credentialOpen, setCredentialOpen] = useState<Credential | null>(null);
  const [credentialFilter, setCredentialFilter] = useState('all');
  const [credentialQuery, setCredentialQuery] = useState('');
  const [contactStatus, setContactStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [contactError, setContactError] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState(() => streamFromPath(window.location.pathname) ? 'projects' : 'home');
  const selectedStream = streams.find(stream => stream.id === activeStream) ?? null;
  const selectedProjects = useMemo(() => selectedStream ? caseFiles.filter(project => selectedStream.projectIds.includes(project.id)) : [], [selectedStream]);
  const filteredCredentials = useMemo(() => {
    const query = credentialQuery.trim().toLowerCase();
    return credentials.filter(item => {
      const matchesCategory = credentialFilter === 'all' || item.category === credentialFilter;
      const searchable = [item.title, item.organization, item.description, item.issuedBy, ...item.skills].join(' ').toLowerCase();
      return matchesCategory && (!query || searchable.includes(query));
    });
  }, [credentialFilter, credentialQuery]);
  const featuredCredential = credentials.find(item => item.id === featuredCredentialId);
  const showCredentialFeature = credentialFilter === 'all' && credentialQuery.trim().length === 0 && Boolean(featuredCredential);
  const archiveCredentials = showCredentialFeature ? filteredCredentials.filter(item => item.id !== featuredCredentialId) : filteredCredentials;
  const featuredProjects = useMemo(() => featuredIds.map(id => caseFiles.find(project => project.id === id)).filter((project): project is CaseFile => Boolean(project)), []);

  useEffect(() => {
    const handlePop = () => {
      setActiveStream(streamFromPath(window.location.pathname));
      setProjectOpen(null);
      setCredentialOpen(null);
      const hash = window.location.hash.slice(1);
      window.requestAnimationFrame(() => {
        if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: 'auto' });
        else window.scrollTo({ top: 0, behavior: 'auto' });
      });
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);


  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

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
  }, [activeStream, credentialFilter, credentialQuery]);

  useEffect(() => {
    if (activeStream) return;
    const sectionToNav: Record<string, string> = {
      home: 'home',
      about: 'about',
      capabilities: 'skills',
      projects: 'projects',
      'project-collections': 'projects',
      experience: 'experience',
      credentials: 'credentials',
      writing: 'writing',
      contact: 'contact',
    };
    const sections = Object.keys(sectionToNav)
      .map(id => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      const current = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (current) setActiveNav(sectionToNav[current.target.id] ?? 'home');
    }, { rootMargin: '-22% 0px -62% 0px', threshold: [0, 0.15, 0.3, 0.5] });
    sections.forEach(section => observer.observe(section));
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
    const path = selectedStream ? `/work/${selectedStream.id}/` : '/';
    const title = selectedStream ? selectedStream.seoTitle : HOME_TITLE;
    const description = selectedStream ? selectedStream.seoDescription : HOME_DESCRIPTION;
    const canonical = new URL(path, SITE_ORIGIN).toString();

    document.title = title;
    setMetaContent('meta[name="description"]', 'name', 'description', description);
    setMetaContent('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaContent('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaContent('meta[property="og:url"]', 'property', 'og:url', canonical);
    setMetaContent('meta[property="og:type"]', 'property', 'og:type', 'website');
    setMetaContent('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaContent('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setCanonicalUrl(path);

    const schema = selectedStream ? {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: title,
      description,
      url: canonical,
      isPartOf: { '@type': 'WebSite', name: 'Krish Gupta', url: `${SITE_ORIGIN}/` },
      about: { '@type': 'Person', name: 'Krish Gupta', url: `${SITE_ORIGIN}/` },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_ORIGIN}/#projects` },
          { '@type': 'ListItem', position: 3, name: selectedStream.title, item: canonical },
        ],
      },
    } : {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      name: HOME_TITLE,
      description: HOME_DESCRIPTION,
      url: canonical,
      mainEntity: { '@type': 'Person', name: 'Krish Gupta', url: `${SITE_ORIGIN}/` },
    };
    let schemaScript = document.head.querySelector<HTMLScriptElement>('#page-structured-data');
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.id = 'page-structured-data';
      schemaScript.type = 'application/ld+json';
      document.head.appendChild(schemaScript);
    }
    schemaScript.textContent = JSON.stringify(schema);
  }, [selectedStream]);

  function navigateToStream(id: string) {
    if (transitioning) return;
    setMenuOpen(false);
    setActiveNav('projects');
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
    const navKey: Record<string, string> = { capabilities: 'skills' };
    setActiveNav(anchor ? (navKey[anchor] ?? anchor) : 'home');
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
      window.history.pushState({}, '', anchor ? `#${anchor}` : '/');
      if (anchor) document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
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


  return (
    <div className={`studio ${transitioning ? 'is-transitioning' : ''}`}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="/" onClick={event => { event.preventDefault(); navigateHome(); }} aria-label="Krish Gupta home">
          <span className="brand-mark">KG</span><span className="brand-name">Krish Gupta</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigationItems.map(item => <a
            key={item.id}
            href={`#${item.id}`}
            className={activeNav === item.active ? 'active' : ''}
            aria-current={activeNav === item.active ? 'location' : undefined}
            onClick={event => { event.preventDefault(); navigateHome(item.id); }}
          >{item.label}</a>)}
        </nav>
        <div className="header-right"><span className="availability"><i /> OPEN TO INTERESTING PROJECTS</span><a className="header-resume" href="/Krish-Gupta-Resume.pdf" download="Krish-Gupta-Resume.pdf">Resume <Arrow /></a><button className={`menu-button ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(value => !value)} aria-label="Toggle navigation" aria-expanded={menuOpen}><span /><span /></button></div>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'visible' : ''}`} aria-hidden={!menuOpen}>
        {navigationItems.map(item => <a key={item.id} href={`#${item.id}`} tabIndex={menuOpen ? 0 : -1} onClick={event => { event.preventDefault(); navigateHome(item.id); }}>
          {item.label} <Arrow />
        </a>)}
        <a className="mobile-resume-link" tabIndex={menuOpen ? 0 : -1} href="/Krish-Gupta-Resume.pdf" download="Krish-Gupta-Resume.pdf">Download resume <Arrow /></a>
      </div>

      <main id="main-content" key={selectedStream?.id ?? 'home'} className="page-content">
        {selectedStream ? (
          <section className={`stream-page tone-${selectedStream.tone}`}>
            <div className="stream-topline"><button className="back-link" onClick={() => navigateHome('projects')}>← ALL WORK</button><span>{selectedStream.number} / FIVE PRACTICE AREAS</span></div>
            <div className="stream-hero" data-reveal>
              <div className="stream-kicker">{selectedStream.note}</div>
              <h1>{selectedStream.title}<span>.</span></h1>
              <p>{selectedStream.intro}</p>
              <div className="stream-count"><strong>{String(selectedProjects.length).padStart(2, '0')}</strong><span>PROJECTS IN THIS COLLECTION</span></div>
            </div>
            <div className="stream-grid">
              {selectedProjects.map((project, index) => <ProjectCard project={project} index={index} key={project.id} onOpen={() => setProjectOpen(project)} />)}
            </div>
            <div className="stream-footer"><span>THE WORK CONTINUES.</span><button onClick={() => navigateHome('contact')}>HAVE A PROJECT IN MIND? <Arrow /></button></div>
          </section>
        ) : (
          <>
            <section className="hero" id="home">
              <div className="hero-gridline" aria-hidden="true" />
              <div className="hero-copy">
                <div className="hero-eyebrow"><span className="eyebrow-line" /> DATA / SOFTWARE / STUDENT OPERATIONS</div>
                <p className="hero-pretitle">Hello, I’m</p>
                <h1>Krish<br /><em>Gupta</em></h1>
                <p className="hero-description">I study Data Science at IIT Madras, build software for practical problems and help student teams bring events together. I like being part of the whole process, from the first idea to the details on the day.</p>
                <p className="hero-education">DATA SCIENCE AT IIT MADRAS <span>·</span> MAJOR COMPLETED AT IIT ROPAR</p>
                <div className="hero-actions"><button className="button-primary" onClick={() => navigateHome('projects')}>See my work <Arrow /></button><a className="button-download" href="https://www.linkedin.com/in/krish-gupta-11612327a/" target="_blank" rel="noreferrer" aria-label="Open Krish Gupta LinkedIn profile in a new tab">LinkedIn <span aria-hidden="true">↗</span></a></div>
              </div>
              <div className="hero-visual">
                <div className="portrait-index">01 <span>/</span> THE PERSON</div>
                <div className="portrait-wrap"><img className="portrait" src="/krish-portrait.jpg" alt="Portrait of Krish Gupta" fetchPriority="high" /></div>
                <div className="portrait-caption"><span>KRISH GUPTA</span><span>PUNJAB, INDIA</span></div>
                <div className="portrait-side-note">A LITTLE ABOUT HOW I WORK / 2026</div>
              </div>
              <div className="hero-footer"><span>STUDYING / BUILDING / ORGANISING</span><span>SCROLL TO EXPLORE ↓</span></div>
            </section>
            <section className="signal-strip" aria-label="Selected impact">
              {stats.map((item, index) => <div className="signal-stat" key={item.label}><strong>{item.value}</strong><span>{item.label}</span><small>0{index + 1}</small></div>)}
            </section>
            <section className="section about-section" id="about">
              <SectionLabel number="01">ABOUT</SectionLabel>
              <div className="about-grid">
                <div className="about-title" data-reveal><p className="eyebrow">A LITTLE ABOUT ME</p><h2>Curious by nature.<br /><em>Practical by habit.</em></h2></div>
                <div className="about-copy" data-reveal><p className="about-lead">I’m studying Data Science at IIT Madras. I also completed the Artificial Intelligence Major at IIT Ropar.</p><p>Most of my work sits across software, data and student operations. I enjoy taking an idea from a rough first sketch to a tool or process that people can actually use.</p><p>Working with student teams has taught me to plan carefully, communicate clearly and stay useful when things change. Those lessons matter just as much to me as the technical side of a project.</p><a className="inline-link" href="https://www.linkedin.com/in/krish-gupta-11612327a/" target="_blank" rel="noreferrer">More about my work <Arrow /></a></div>
              </div>
            
              <div className="about-education" data-reveal>
                <div className="about-education-heading">
                  <div><p className="eyebrow">EDUCATION</p><h3>What I’ve studied.</h3></div>
                  <p>My academic work has given me a strong grounding in data science and artificial intelligence, with plenty of opportunity to put that learning into practice.</p>
                </div>
                <div className="education-heading"><span>ACADEMIC BACKGROUND</span><span>INSTITUTIONS AND PROGRAMMES</span></div>
                <div className="education-list">{education.map((item, index) => <div className="education-row" key={item.institution}><span>0{index + 1}</span><div><h3>{item.institution}</h3><p>{item.degree}</p></div><small>{item.period}</small></div>)}</div>
              </div></section>
            
            <section className="capabilities-section" id="capabilities">
              <div className="section-label section-label-light"><span>02</span><i />SKILLS AND TOOLS</div>
              <div className="capabilities-top" data-reveal><h2>Tools I use<br /><em>and know well.</em></h2><p>These are the tools I use most often in projects and coursework. I would rather know a useful set well than list every tool I have tried once.</p></div>
              <div className="capability-columns">
                {skillColumns.map((column, index) => <div className="capability-column" key={column.label} data-reveal><div className="capability-number">0{index + 1}</div><h3>{column.label}</h3><ul>{column.items.map(item => <li key={item}>{item}</li>)}</ul></div>)}
              </div>
            </section>
            <section className="section featured-section" id="projects">
              <SectionLabel number="03">SELECTED PROJECTS</SectionLabel>
              <div className="section-heading" data-reveal><div><p className="eyebrow">A FEW PROJECTS</p><h2>Things I’ve built.<br /><em>Problems I wanted to solve.</em></h2></div><p className="heading-aside">A selection of software, data and event projects. Each began with a real task, a question or something that could work better.</p></div>
              <div className="featured-grid">
                {featuredProjects.map((project, index) => <ProjectCard project={project} index={index} key={project.id} onOpen={() => setProjectOpen(project)} featured />)}
              </div>
            </section>
            <section className="work-index-section" id="project-collections">
              <div className="section-label section-label-light"><span>03</span><i />PROJECT COLLECTIONS</div>
              <div className="work-index-heading" data-reveal><div><p className="eyebrow">BROWSE PROJECTS</p><h2>Different interests.<br /><em>Different kinds of work.</em></h2></div><p>Choose an area to see the projects, what I set out to do and how I approached each one.</p></div>
              <div className="stream-list">
                {streams.map(stream => <a className={`stream-row tone-${stream.tone}`} key={stream.id} href={`/work/${stream.id}/`} onClick={event => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  navigateToStream(stream.id);
                }}>
                  <span className="stream-row-number">{stream.number}</span><span className="stream-row-title">{stream.title}</span><span className="stream-row-short">{stream.short}</span><span className="stream-row-arrow"><Arrow /></span><span className="stream-row-line" />
                </a>)}
              </div>
              <div className="work-index-foot"><span>{caseFiles.length} SELECTED PROJECTS / FIVE COLLECTIONS</span><span>CHOOSE A COLLECTION TO BROWSE</span></div>
            </section>
            <section className="experience-section" id="experience">
              <div className="experience-inner">
                <SectionLabel number="04">EXPERIENCE</SectionLabel>
                <div className="experience-content" data-reveal>
                <div className="about-experience-heading">
                  <div><p className="eyebrow">WHERE I’VE CONTRIBUTED</p><h3>Experience built alongside the work.</h3></div>
                  <p>Student communities, sports events and editorial work have taught me to plan carefully, communicate clearly and keep things moving when plans change.</p>
                </div>
                <div className="timeline-list">
                {experiences.map((item, index) => <article className="timeline-item" key={`${item.organization}-${item.role}`} data-reveal><div className="timeline-meta"><span>{String(index + 1).padStart(2, '0')}</span><small>{item.duration}</small></div><div className="timeline-body"><h3>{item.role}</h3><p className="timeline-org">{item.organization}</p><p>{item.description}</p><ul>{item.achievements.slice(0, 3).map(achievement => <li key={achievement}>{achievement}</li>)}</ul></div><span className="timeline-dot" /></article>)}
              </div>
              </div>
              </div>
            </section>
            <section className="credentials-section" id="credentials">
              <div className="section-label section-label-light"><span>05</span><i />LEARNING AND RECOGNITION</div>
              <div className="credentials-heading" data-reveal><div><p className="eyebrow">COURSES, RECOGNITION AND RESPONSIBILITY</p><h2>Work worth keeping a record of.</h2></div><p>Certificates and recognitions from coursework, competitions and the teams I have worked with. Each record includes the original document where it is available.</p></div>
              {showCredentialFeature && featuredCredential && <button className="credential-feature" onClick={() => setCredentialOpen(featuredCredential)} data-reveal>
                <span className="credential-feature-copy">
                  <span className="credential-feature-top"><span>FEATURED RECORD / 01</span><span>{featuredCredential.date}</span></span>
                  <span className="credential-feature-category">{credentialCategoryNames[featuredCredential.category]} · {featuredCredential.organization}</span>
                  <span className="credential-feature-title">{featuredCredential.title}</span>
                  <span className="credential-feature-description">{featuredCredential.description}</span>
                  <span className="credential-feature-tags">{featuredCredential.skills.slice(0, 3).map(skill => <span key={skill}>{skill}</span>)}</span>
                  <span className="credential-feature-action">OPEN CERTIFICATE <Arrow /></span>
                </span>
                <span className="credential-feature-document">{featuredCredential.imageKey && credentialImages[featuredCredential.imageKey] ? <img src={credentialImages[featuredCredential.imageKey]} alt={`${featuredCredential.title} certificate preview`} loading="lazy" /> : <span className="credential-document-fallback">KG / 38</span>}<span className="credential-document-caption">ISSUED BY / {featuredCredential.issuedBy}</span></span>
              </button>}
              <div className="credential-toolbar">
                <div className="credential-filters" role="group" aria-label="Filter credentials">{filterOptions.map(option => {
                  const count = option.value === 'all' ? credentials.length : credentials.filter(item => item.category === option.value).length;
                  return <button type="button" key={option.value} aria-pressed={credentialFilter === option.value} className={credentialFilter === option.value ? 'selected' : ''} onClick={() => setCredentialFilter(option.value)}>{option.label}<span>{count}</span></button>;
                })}</div>
                <label className="credential-search"><span className="sr-only">Search credentials</span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg><input type="search" value={credentialQuery} onChange={event => setCredentialQuery(event.target.value)} placeholder="Search records" /></label>
              </div>
              <div className="credential-archive-heading"><div><p className="eyebrow">THE ARCHIVE</p><h3>{credentialQuery.trim() ? 'Matching records' : credentialFilter === 'all' ? 'More milestones' : `${filterOptions.find(option => option.value === credentialFilter)?.label ?? 'Selected'} records`}</h3></div><span>{filteredCredentials.length} {filteredCredentials.length === 1 ? 'RECORD' : 'RECORDS'} FOUND</span></div>
              {archiveCredentials.length > 0 ? <div className="credential-grid">{archiveCredentials.map((credential, index) => <CredentialCard credential={credential} index={index} key={credential.id} onOpen={() => setCredentialOpen(credential)} />)}</div> : <div className="credential-empty"><strong>No matching records.</strong><span>Try a different name, organisation or category.</span><button type="button" onClick={() => { setCredentialFilter('all'); setCredentialQuery(''); }}>CLEAR SEARCH</button></div>}
            </section>
            <section className="section writing-section" id="writing">
              <SectionLabel number="06">WRITING AND BOOKS</SectionLabel>
              <div className="section-heading" data-reveal><div><p className="eyebrow">A FEW THINGS I’VE WRITTEN</p><h2>Ideas, lessons<br /><em>and stories.</em></h2></div><p className="heading-aside">A technical write-up and two books. One is about a modelling project. The others are about student life, leadership and the people who make those years memorable.</p></div>
              <div className="writing-entries">
                {thoughts.filter(item => !/when we were twenty/i.test(item.title)).map((item, index) => <a className="writing-entry" href="/articles/from-concept-to-accuracy.pdf" target="_blank" rel="noreferrer" key={item.id}><span>ARTICLE / 0{index + 1}</span><div><h3>{item.title}</h3><p>{item.excerpt}</p><small>{item.date} · {item.readTime}</small></div><Arrow /></a>)}
                {books.map((book, index) => <a className="writing-entry book-entry" href={book.buyUrl} target="_blank" rel="noreferrer" key={book.id}><span>BOOK / 0{index + 1}</span><div><h3>{book.title}</h3><strong>{book.subtitle}</strong><p>{book.description}</p><small>{book.published} · {book.pages} pages</small></div><Arrow /></a>)}
              </div>
            </section>
            <section className="contact-section" id="contact">
              <div className="contact-topline"><SectionLabel number="07">GET IN TOUCH</SectionLabel><span>KRISH GUPTA / PUNJAB, INDIA</span></div>
              <div className="contact-grid"><div className="contact-copy" data-reveal><p className="eyebrow">PROJECTS, QUESTIONS OR OPPORTUNITIES</p><h2>Have something<br /><em>in mind?</em></h2><p>I’m happy to hear about a project, an opportunity or a question. Send me a few lines and I’ll get back to you.</p><a href="mailto:krishgupta200510@gmail.com">krishgupta200510@gmail.com <Arrow /></a><div className="contact-links"><a href="https://www.linkedin.com/in/krish-gupta-11612327a/" target="_blank" rel="noreferrer">LINKEDIN <Arrow /></a><a href="https://github.com/23f2000792" target="_blank" rel="noreferrer">GITHUB <Arrow /></a></div></div>
                <div className="contact-form-wrap" data-reveal>
                  {contactStatus === 'sent' ? <div className="form-success"><span>MESSAGE SENT</span><h3>Thanks for writing.</h3><p>Your message has been sent. I’ll get back to you as soon as I can.</p><button onClick={() => setContactStatus('idle')}>SEND ANOTHER MESSAGE <Arrow /></button></div> : <form className="simple-contact-form" onSubmit={submitContact}>
                    <div className="form-heading"><span>YOUR MESSAGE</span><span>ALL FIELDS REQUIRED</span></div>
                    <label>Your name<input type="text" name="name" autoComplete="name" placeholder="Your name" required maxLength={120} /></label>
                    <label>Email address<input type="email" name="email" autoComplete="email" placeholder="Your email address" required maxLength={254} /></label>
                    <label>Message<textarea name="message" placeholder="Share a little about what you have in mind." rows={5} minLength={8} maxLength={5000} required /></label>
                    <label className="honeypot">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
                    {contactError && <p className="form-error" role="alert">{contactError}</p>}
                    <div className="form-footer"><span>I’LL ONLY USE YOUR DETAILS TO REPLY.</span><button type="submit" disabled={contactStatus === 'sending'}>{contactStatus === 'sending' ? 'Sending...' : 'Send message'} <Arrow /></button></div>
                  </form>}
                </div>
              </div>
              <footer className="site-footer"><span>© {new Date().getFullYear()} KRISH GUPTA</span><span>THANKS FOR TAKING A LOOK.</span><a href="#home">BACK TO TOP ↑</a></footer>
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
            {projectOpen.metrics.length > 0 && <><div className="modal-subheading">PROJECT NOTES</div><div className="modal-metrics">{projectOpen.metrics.map(metric => <div key={metric.label}><small>{metric.label}</small><strong>{metric.value}</strong></div>)}</div></>}
            <div className="modal-subheading">TOOLS AND TECHNOLOGIES</div><div className="modal-stack">{projectOpen.stack.map(item => <span key={item}>{item}</span>)}</div>
            <div className="modal-links">{projectOpen.demo && <a href={projectOpen.demo} target="_blank" rel="noreferrer">OPEN PROJECT <Arrow /></a>}{projectOpen.github && <a href={projectOpen.github} target="_blank" rel="noreferrer">VIEW SOURCE <Arrow /></a>}{projectOpen.adminPortal && <a href={projectOpen.adminPortal} target="_blank" rel="noreferrer">ADMIN PORTAL <Arrow /></a>}</div>
          </>}
          {credentialOpen && <>
            <div className="modal-index">CREDENTIAL / {String(credentialOpen.id).padStart(3, '0')}</div>
            <div className="credential-modal-image">{credentialOpen.imageKey && credentialImages[credentialOpen.imageKey] ? <img src={credentialImages[credentialOpen.imageKey]} alt={`${credentialOpen.title} certificate`} /> : <span>KRISH GUPTA / CREDENTIAL</span>}</div>
            <p className="eyebrow">{credentialCategoryNames[credentialOpen.category].toUpperCase()} · {credentialOpen.date}</p><h2>{credentialOpen.title}</h2><p className="credential-modal-org">{credentialOpen.organization}</p><p className="modal-detail">{credentialOpen.description}</p>
            <div className="credential-issued-by"><span>ISSUED BY</span><strong>{credentialOpen.issuedBy}</strong></div>
            {credentialOpen.skills.length > 0 && <div className="credential-modal-skills"><span>AREAS COVERED</span><div>{credentialOpen.skills.map(skill => <span key={skill}>{skill}</span>)}</div></div>}
            {credentialOpen.verificationUrl && <a className="verify-link" href={credentialOpen.verificationUrl} target="_blank" rel="noreferrer">OPEN VERIFICATION PAGE <Arrow /></a>}
          </>}
        </div>
      </div>}
    </div>
  );
}

function ProjectCard({ project, index, onOpen, featured = false }: { project: CaseFile; index: number; onOpen: () => void; featured?: boolean }) {
  const image = project.imageKey ? projectImages[project.imageKey] : undefined;
  return <button className={`project-card ${featured ? 'is-featured' : ''}`} onClick={onOpen} data-reveal data-lead={featured && index === 0 ? 'true' : undefined} aria-label={`Open project details for ${project.title}`}>
    <span className="project-card-image">{image ? <img src={image} alt={`${project.title} preview`} loading="lazy" /> : <span className="project-image-fallback">KG<span>/{project.index}</span></span>}<span className="project-card-index">PROJECT / {project.index}</span><span className="project-card-open"><Arrow /></span>{featured && index === 0 && <span className="project-featured-flag">FEATURED PROJECT</span>}</span>
    <span className="project-card-content">
      <span className="project-card-tag-row"><span className="project-card-tag">{project.tag}</span><span className="project-card-number">{String(index + 1).padStart(2, '0')}</span></span>
      <span className="project-card-title">{project.title}</span>
      <span className="project-card-summary">{project.summary}</span>
      <span className="project-card-technologies"><span>BUILT WITH</span>{project.stack.slice(0, 4).map(item => <span className="project-tech-chip" key={item}>{item}</span>)}</span>
      <span className="project-card-bottom"><span>PROJECT DETAILS</span><span>OPEN CASE STUDY <Arrow /></span></span>
    </span>
  </button>;
}

function CredentialCard({ credential, index, onOpen }: { credential: Credential; index: number; onOpen: () => void }) {
  const image = credential.imageKey ? credentialImages[credential.imageKey] : undefined;
  return <button className="credential-card" type="button" onClick={onOpen} data-reveal aria-label={`View ${credential.title} certificate details`}>
    <span className="credential-card-visual">
      {image ? <img src={image} alt={`${credential.title} document preview`} loading="lazy" /> : <span className="credential-document-fallback">KG / {String(credential.id).padStart(2, '0')}</span>}
      <span className="credential-card-visual-index">RECORD / {String(index + 1).padStart(2, '0')}</span>
      <span className="credential-card-open"><Arrow /></span>
    </span>
    <span className="credential-card-content">
      <span className="credential-card-top"><span>{credentialCategoryNames[credential.category]}</span><span>{credential.date}</span></span>
      <span className="credential-card-title">{credential.title}</span>
      <span className="credential-card-org">{credential.organization}</span>
      <span className="credential-card-tags">{credential.skills.slice(0, 2).map(skill => <span key={skill}>{skill}</span>)}</span>
      <span className="credential-card-bottom"><span>{credential.verificationUrl ? 'CERTIFICATE & VERIFICATION' : 'CERTIFICATE DETAILS'}</span><Arrow /></span>
    </span>
  </button>;
}
