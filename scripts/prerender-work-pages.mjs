import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distRoot = path.join(projectRoot, 'dist');
const siteOrigin = 'https://www.krishgupta.in';

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

async function loadTypeScriptModule(relativePath) {
  const sourcePath = path.join(projectRoot, relativePath);
  const source = await readFile(sourcePath, 'utf8');
  const output = ts.transpileModule(source, {
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
    },
  }).outputText;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(output).toString('base64')}`;
  return import(dataUrl);
}

function setMeta(html, attribute, name, content) {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const expression = new RegExp(`<meta\\s+${attribute}="${escaped}"\\s+content="[^"]*"\\s*\\/?>`, 'i');
  const tag = `<meta ${attribute}="${name}" content="${escapeHtml(content)}" />`;
  return expression.test(html) ? html.replace(expression, tag) : html.replace('</head>', `    ${tag}\n  </head>`);
}

function fallbackPage(stream, projects, projectImages) {
  const projectItems = projects.map(project => {
    const links = [
      project.demo ? `<a href="${escapeHtml(project.demo)}" rel="noopener noreferrer">View project</a>` : '',
      project.github ? `<a href="${escapeHtml(project.github)}" rel="noopener noreferrer">Source code</a>` : '',
    ].filter(Boolean).join(' <span aria-hidden="true">·</span> ');
    const tools = project.stack.slice(0, 6).map(escapeHtml).join(', ');
    const image = project.imageKey ? projectImages[project.imageKey] : '';
    return `<article class="collection-project">
      ${image ? `<img class="collection-project__image" src="${escapeHtml(image)}" alt="Screenshot of ${escapeHtml(project.title)}" loading="lazy" />` : ''}
      <p class="collection-project__number">${escapeHtml(project.index || '')}</p>
      <h3>${escapeHtml(project.title)}</h3>
      <p>${escapeHtml(project.summary)}</p>
      ${tools ? `<p class="collection-project__tools"><strong>Tools:</strong> ${tools}</p>` : ''}
      ${links ? `<p class="collection-project__links">${links}</p>` : ''}
    </article>`;
  }).join('\n');

  const css = `<style>
    .skip-link{position:absolute;top:8px;left:8px;padding:10px 14px;background:#191b20;color:white!important;transform:translateY(-160%);z-index:10}
    .skip-link:focus{transform:translateY(0)}
    .collection-fallback{max-width:1120px;margin:0 auto;padding:32px 24px 88px;color:#191b20;font-family:Arial,Helvetica,sans-serif}
    .collection-fallback a{color:inherit}
    .collection-fallback__nav{display:flex;justify-content:space-between;gap:16px;border-bottom:1px solid #d8d5cc;padding:10px 0 22px}
    .collection-fallback__nav a{text-decoration:none;font-weight:700}
    .collection-fallback__eyebrow{margin:64px 0 16px;color:#c94f36;font-size:12px;letter-spacing:.12em;text-transform:uppercase}
    .collection-fallback h1{max-width:900px;margin:0;font-size:clamp(42px,8vw,92px);line-height:1.02;letter-spacing:-.055em}
    .collection-fallback__intro{max-width:660px;margin:24px 0 54px;color:#5e605f;font-size:18px;line-height:1.75}
    .collection-fallback h2{font-size:28px;letter-spacing:-.035em}
    .collection-fallback__projects{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 36px;border-top:1px solid #d8d5cc}
    .collection-project{padding:24px 0;border-bottom:1px solid #d8d5cc}
    .collection-project__image{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#e5e1d8;border:1px solid #dedbd2;margin-bottom:16px}
    .collection-project__number{color:#c94f36;font-size:11px;letter-spacing:.12em}
    .collection-project h3{font-size:22px;letter-spacing:-.035em;margin:9px 0}
    .collection-project p{font-size:14px;line-height:1.7;color:#5e605f}
    .collection-project__tools{font-size:12px!important}
    .collection-project__links{display:flex;gap:12px;flex-wrap:wrap}
    .collection-fallback__footer{margin-top:45px;color:#777;font-size:12px}
    @media(max-width:680px){.collection-fallback__projects{grid-template-columns:1fr}.collection-fallback__eyebrow{margin-top:42px}}
  </style>`;

  return `${css}<a class="skip-link" href="#collection-project-heading">Skip to projects</a><main id="main-content" class="collection-fallback">
    <nav class="collection-fallback__nav" aria-label="Breadcrumb">
      <a href="/">Krish Gupta</a>
      <a href="/#projects">All projects</a>
    </nav>
    <p class="collection-fallback__eyebrow">${escapeHtml(stream.note)}</p>
    <h1>${escapeHtml(stream.title)}</h1>
    <p class="collection-fallback__intro">${escapeHtml(stream.intro)}</p>
    <section aria-labelledby="collection-project-heading">
      <h2 id="collection-project-heading">Selected projects</h2>
      <div class="collection-fallback__projects">${projectItems}</div>
    </section>
    <p class="collection-fallback__footer">Part of the portfolio of Krish Gupta, Data Science student at IIT Madras.</p>
  </main>`;
}


function homepageFallback({ caseFiles, education, experiences, stats, thoughts, credentials, books, streams, projectImages, credentialImages }) {
  const featuredIds = ['proj-sports-oms', 'proj-documind', 'proj-nifty-trend-analyzer', 'proj-sportify'];
  const featuredProjects = featuredIds
    .map(id => caseFiles.find(project => project.id === id))
    .filter(Boolean);
  const projectLinks = featuredProjects.map(project => {
    const href = project.demo || project.github || '/#projects';
    const image = project.imageKey ? projectImages[project.imageKey] : '';
    return `<article class="home-project">
      ${image ? `<img class="home-project__image" src="${escapeHtml(image)}" alt="Screenshot of ${escapeHtml(project.title)}" loading="lazy" />` : ''}
      <h3><a href="${escapeHtml(href)}">${escapeHtml(project.title)}</a></h3>
      <p>${escapeHtml(project.summary)}</p>
      <p class="home-project__tools">${project.stack.slice(0, 5).map(escapeHtml).join(' · ')}</p>
    </article>`;
  }).join('\n');
  const educationItems = education.map(item => `<li><strong>${escapeHtml(item.institution)}</strong><span>${escapeHtml(item.degree)} · ${escapeHtml(item.period)}</span></li>`).join('\n');
  const experienceItems = experiences.map(item => `<li>
    <h3>${escapeHtml(item.role)}</h3>
    <p><strong>${escapeHtml(item.organization)}</strong> · ${escapeHtml(item.duration)}</p>
    <p>${escapeHtml(item.description)}</p>
  </li>`).join('\n');
  const credentialsItems = credentials.slice(0, 8).map(item => {
    const image = item.imageKey ? credentialImages[item.imageKey] : '';
    return `<li>
    ${image ? `<img class="home-credential__image" src="${escapeHtml(image)}" alt="${escapeHtml(item.title)} certificate" loading="lazy" />` : ''}
    <strong>${escapeHtml(item.title)}</strong>
    <span>${escapeHtml(item.organization)} · ${escapeHtml(item.date)}</span>
  </li>`;
  }).join('\n');
  const writingItems = [
    ...thoughts.map(item => `<li><a href="/articles/from-concept-to-accuracy.pdf">${escapeHtml(item.title)}</a><span>${escapeHtml(item.excerpt)}</span></li>`),
    ...books.map(item => `<li><a href="${escapeHtml(item.buyUrl)}" rel="noopener noreferrer">${escapeHtml(item.title)}</a><span>${escapeHtml(item.subtitle)} · ${escapeHtml(item.description)}</span></li>`),
  ].join('\n');
  const streamLinks = streams.map(stream => `<li><a href="/work/${escapeHtml(stream.id)}/">${escapeHtml(stream.title)}</a><span>${escapeHtml(stream.short)}</span></li>`).join('\n');
  const skillItems = ['Python', 'SQL', 'JavaScript', 'TypeScript', 'React', 'FastAPI', 'PostgreSQL', 'Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'PyTorch'];

  const css = `<style>
    .skip-link{position:absolute;top:8px;left:8px;padding:10px 14px;background:#191b20;color:white!important;transform:translateY(-160%);z-index:10}
    .skip-link:focus{transform:translateY(0)}
    .home-fallback{max-width:1280px;margin:0 auto;padding:44px 24px 90px;color:#191b20;font-family:Arial,Helvetica,sans-serif}
    .home-fallback a{color:inherit}
    .home-fallback__nav{display:flex;justify-content:space-between;align-items:center;gap:24px;padding:8px 0 22px;border-bottom:1px solid #d8d5cc}
    .home-fallback__nav strong{font-size:14px}
    .home-fallback__nav-links{display:flex;gap:18px;flex-wrap:wrap;font-size:13px}
    .home-fallback__hero{padding:clamp(54px,9vw,110px) 0 60px;max-width:900px}
    .home-fallback__portrait{display:block;width:170px;height:220px;object-fit:cover;object-position:center 25%;border:1px solid #d8d5cc;margin-bottom:30px}
    .home-fallback__eyebrow{color:#c94f36;font-size:11px;letter-spacing:.12em;text-transform:uppercase}
    .home-fallback h1{font-size:clamp(68px,13vw,150px);line-height:.92;letter-spacing:-.075em;margin:18px 0 22px}
    .home-fallback h1 span{color:#e45f42}
    .home-fallback__intro{max-width:700px;color:#5e605f;font-size:clamp(17px,2vw,21px);line-height:1.75}
    .home-fallback__section{padding:48px 0;border-top:1px solid #d8d5cc}
    .home-fallback__section h2{font-size:clamp(30px,4vw,46px);letter-spacing:-.05em;margin:0 0 20px}
    .home-fallback__section p,.home-fallback__section li{color:#5e605f;font-size:14px;line-height:1.75}
    .home-fallback__section ul{padding:0;list-style:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 34px}
    .home-project{padding:18px 0;border-top:1px solid #dedbd2}
    .home-project__image{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#e5e1d8;margin-bottom:14px;border:1px solid #dedbd2}
    .home-credential__image{display:block;width:100%;max-width:230px;aspect-ratio:1.4;object-fit:contain;object-position:left center;background:#e5e1d8;margin:0 0 12px}
    .home-project h3{font-size:19px;margin:0 0 8px}
    .home-project__tools{font-size:12px!important}
    .home-fallback__links{display:flex;gap:14px;flex-wrap:wrap}
    .home-fallback__links a{display:inline-block;padding:11px 14px;border:1px solid #cfcac0;text-decoration:none}
    .home-fallback__stats{display:flex;gap:36px;flex-wrap:wrap;padding:22px 0;border-top:1px solid #d8d5cc;border-bottom:1px solid #d8d5cc}
    .home-fallback__stats strong{display:block;color:#c94f36;font-size:28px}
    .home-fallback__stats span{font-size:12px;color:#666}
    @media(max-width:680px){.home-fallback__section ul{grid-template-columns:1fr}.home-fallback__nav{align-items:flex-start;flex-direction:column}.home-fallback__nav-links{gap:10px 15px}}
  </style>`;

  return `${css}<a class="skip-link" href="#about">Skip to content</a><main id="main-content" class="home-fallback">
    <nav class="home-fallback__nav" aria-label="Main navigation">
      <strong>KG / Krish Gupta</strong>
      <div class="home-fallback__nav-links">
        <a href="#about">About</a><a href="#capabilities">Skills</a><a href="#projects">Projects</a>
        <a href="#experience">Experience</a><a href="#credentials">Certificates</a><a href="#writing">Writing</a><a href="#contact">Contact</a>
      </div>
    </nav>
    <section class="home-fallback__hero" id="home">
      <img class="home-fallback__portrait" src="/krish-portrait.jpg" alt="Portrait of Krish Gupta" width="240" height="360" fetchpriority="high" />
      <p class="home-fallback__eyebrow">Data · Software · Student Operations</p>
      <p>Hello, I’m</p>
      <h1>Krish<br /><span>Gupta.</span></h1>
      <p class="home-fallback__intro">I study Data Science at IIT Madras, build software for practical problems and help student teams bring events together. I like being part of the whole process, from the first idea to the details on the day.</p>
      <div class="home-fallback__links">
        <a href="#projects">See my work</a>
        <a href="https://www.linkedin.com/in/krish-gupta-11612327a/" rel="noopener noreferrer">LinkedIn</a>
        <a href="/Krish-Gupta-Resume.pdf">Resume</a>
      </div>
    </section>
    <div class="home-fallback__stats">${stats.map(item => `<div><strong>${escapeHtml(item.value)}</strong><span>${escapeHtml(item.label)}</span></div>`).join('')}</div>
    <section class="home-fallback__section" id="about">
      <p class="home-fallback__eyebrow">01 / About</p><h2>Curious by nature. Practical by habit.</h2>
      <p>I’m studying Data Science at IIT Madras. I also completed the Artificial Intelligence Major at IIT Ropar. Most of my work sits across software, data and student operations. I enjoy taking an idea from a rough first sketch to a tool or process that people can actually use.</p>
      <h3>Education</h3><ul>${educationItems}</ul>
    </section>
    <section class="home-fallback__section" id="capabilities">
      <p class="home-fallback__eyebrow">02 / Skills</p><h2>Tools I use and know well.</h2>
      <ul>${skillItems.map(skill => `<li>${escapeHtml(skill)}</li>`).join('')}</ul>
    </section>
    <section class="home-fallback__section" id="projects">
      <p class="home-fallback__eyebrow">03 / Projects</p><h2>Things I’ve built. Problems I wanted to solve.</h2>
      <div>${projectLinks}</div>
      <h3>Browse by area</h3><ul>${streamLinks}</ul>
    </section>
    <section class="home-fallback__section" id="experience">
      <p class="home-fallback__eyebrow">04 / Experience</p><h2>Where I’ve contributed.</h2>
      <ul>${experienceItems}</ul>
    </section>
    <section class="home-fallback__section" id="credentials">
      <p class="home-fallback__eyebrow">05 / Certificates</p><h2>Learning and recognition.</h2>
      <ul>${credentialsItems}</ul>
    </section>
    <section class="home-fallback__section" id="writing">
      <p class="home-fallback__eyebrow">06 / Writing</p><h2>Ideas, lessons and stories.</h2>
      <ul>${writingItems}</ul>
    </section>
    <section class="home-fallback__section" id="contact">
      <p class="home-fallback__eyebrow">07 / Contact</p><h2>Have something in mind?</h2>
      <p><a href="mailto:krishgupta200510@gmail.com">krishgupta200510@gmail.com</a></p>
      <p><a href="https://www.linkedin.com/in/krish-gupta-11612327a/" rel="noopener noreferrer">LinkedIn</a> · <a href="https://github.com/23f2000792" rel="noopener noreferrer">GitHub</a></p>
    </section>
  </main>`;
}


const [
  { streams },
  { caseFiles, education, experiences, stats, thoughts },
  { credentials },
  { books },
  { projectImages, credentialImages },
] = await Promise.all([
  loadTypeScriptModule('src/workStreams.ts'),
  loadTypeScriptModule('src/data.ts'),
  loadTypeScriptModule('src/credentials.ts'),
  loadTypeScriptModule('src/books.ts'),
  loadTypeScriptModule('src/media.ts'),
]);
const baseHtml = await readFile(path.join(distRoot, 'index.html'), 'utf8');

for (const stream of streams) {
  const selected = caseFiles.filter(project => stream.projectIds.includes(project.id));
  const route = `/work/${stream.id}/`;
  const canonical = `${siteOrigin}${route}`;
  const title = stream.seoTitle;
  const description = stream.seoDescription;
  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  html = setMeta(html, 'name', 'description', description);
  html = setMeta(html, 'property', 'og:type', 'website');
  html = setMeta(html, 'property', 'og:title', title);
  html = setMeta(html, 'property', 'og:description', description);
  html = setMeta(html, 'property', 'og:url', canonical);
  html = setMeta(html, 'name', 'twitter:title', title);
  html = setMeta(html, 'name', 'twitter:description', description);
  html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/>/i, `<link rel="canonical" href="${canonical}" />`);

  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    description,
    url: canonical,
    isPartOf: { '@type': 'WebSite', name: 'Krish Gupta', url: `${siteOrigin}/` },
    about: { '@type': 'Person', name: 'Krish Gupta', url: `${siteOrigin}/` },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteOrigin}/` },
        { '@type': 'ListItem', position: 2, name: 'Projects', item: `${siteOrigin}/#projects` },
        { '@type': 'ListItem', position: 3, name: stream.title, item: canonical },
      ],
    },
  };
  html = html.replace('</head>', `  <script id="page-structured-data" type="application/ld+json">${JSON.stringify(pageSchema)}</script>\n  </head>`);

  const rootMarkup = fallbackPage(stream, selected, projectImages);
  if (!html.includes('<div id="root"></div>')) {
    throw new Error('Could not find the Vite root element in dist/index.html.');
  }
  html = html.replace('<div id="root"></div>', `<div id="root">${rootMarkup}</div>`);

  const routeDirectory = path.join(distRoot, 'work', stream.id);
  await mkdir(routeDirectory, { recursive: true });
  await writeFile(path.join(routeDirectory, 'index.html'), html, 'utf8');
  console.log(`Pre-rendered ${route} (${selected.length} projects)`);
}


// Keep the homepage useful to crawlers and link-preview bots before React starts.
const homeHtml = baseHtml.replace(
  '<div id="root"></div>',
  `<div id="root">${homepageFallback({ caseFiles, education, experiences, stats, thoughts, credentials, books, streams, projectImages, credentialImages })}</div>`,
);
await writeFile(path.join(distRoot, 'index.html'), homeHtml, 'utf8');
console.log('Pre-rendered / (homepage)');
