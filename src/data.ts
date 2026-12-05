export interface CaseFile {
  id: string;
  index: string;
  title: string;
  tag: string;
  summary: string;
  detail: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  github?: string;
  demo?: string;
  adminPortal?: string;
  imageKey?: string;
}

export const caseFiles: CaseFile[] = [
{
    id: 'proj-sportify',
    index: '01',
    title: 'Sportify - IIT Madras BS Sports Society',
    tag: 'Full-stack · Community Platform',
    summary: 'The official Sportify society website, combining its public presence with event archives, team information, certificate verification, helpdesk and grievance workflows.',
    detail: 'I built the Sportify website as a feature-rich digital home for the IIT Madras BS Degree Programme Sports Society. Beyond the public-facing identity and event discovery, it brings together past events, chronicles and highlights, team information, a certificate verification system, a helpdesk and a grievance portal. The project is supported by a backend and an administrative interface, making it more than a static society landing page: it serves community-facing information and operational workflows in one ecosystem.',
    metrics: [
      { label: 'Organization', value: 'Sportify Society, IIT Madras BS' },
      { label: 'Key capability', value: 'Certificate verification' },
      { label: 'Platform', value: 'Website + backend admin' },
    ],
    stack: ['Full-stack Web', 'Backend APIs', 'Verification Workflow', 'Admin Portal', 'Community Platform'],
    github: 'https://github.com/23f2000792/TheSportify',
    demo: 'https://the-sportify.vercel.app/',
    adminPortal: 'https://sportify.iitmbs.org/vault/admin',
    imageKey: 'projSportify',
},
{
    id: 'proj-nifty-trend-analyzer',
    index: '02',
    title: 'Nifty 50 Trend Analyzer',
    tag: 'Machine Learning · NLP · Quant Research',
    summary: 'A deployed market-research dashboard that combines Nifty 50 price and fundamental data, news processing, walk-forward model evaluation, explainability and benchmarked strategy backtesting.',
    detail: 'Built an end-to-end research pipeline for the Nifty 50 universe. It fetches OHLCV and fundamentals, ingests financial RSS headlines, computes technical features, trains an XGBoost classifier with walk-forward validation, and evaluates a strategy against the Nifty 50 benchmark. The dashboard exposes ranked probabilities, stock-level SHAP explanations, backtest and benchmark views, and refresh controls. VADER is the lightweight sentiment backend in the hosted app, while FinBERT is available for local or CI runs. Importantly, the current production ranking excludes sentiment-derived features until point-in-time news coverage and incremental value pass the project’s validation gates. This is an educational research tool, not a trading recommendation.',
    metrics: [
      { label: 'Walk-forward accuracy', value: '50.2%' },
      { label: 'Strategy backtest return', value: '-9.8%' },
      { label: 'Relative to Nifty 50', value: '-8.9 pts' },
    ],
    stack: ['Python', 'Streamlit', 'Pandas', 'yfinance', 'XGBoost', 'SHAP', 'VADER', 'FinBERT', 'RSS'],
    github: 'https://github.com/23f2000792/nifty-trend-analyzer',
    demo: 'https://nifty-trend-analyzer.streamlit.app/',
    imageKey: 'projNiftyTrendAnalyzer',
},
,
{
    id: 'proj-documind',
    index: '03',
    title: 'DocuMind - RAG Document Q&A Assistant',
    tag: 'Generative AI · RAG Systems',
    summary: 'A document-grounded AI workspace that lets users query PDFs, DOCX files, TXT files and pasted text, with source-level citations and retrieval confidence controls.',
    detail: 'DocuMind is a Retrieval-Augmented Generation assistant implemented from the core pipeline rather than relying on LangChain. It handles document loading, overlapping chunking, selectable semantic or TF-IDF embeddings, cosine-similarity retrieval, confidence gating and grounded answer generation. Responses cite the retrieved source chunks and page metadata, while low-confidence retrieval can abstain instead of inventing an answer. The Streamlit workspace includes a document library, conversational follow-ups, persistent index save and reload, adjustable retrieval settings, analytics, Markdown export and a Recall@k evaluation harness. Full and Lite deployment profiles provide graceful operation across machines with different dependency constraints, and the project includes Docker packaging and GitHub Actions tests.',
    metrics: [
      { label: 'Architecture', value: 'RAG pipeline built from scratch' },
      { label: 'Grounding', value: 'Citations + confidence-based abstention' },
      { label: 'Deployment', value: 'Streamlit Cloud + Docker' },
    ],
    stack: ['Python', 'Streamlit', 'NumPy', 'Scikit-learn', 'Sentence Transformers'],
    github: 'https://github.com/23f2000792/DocuMind-RAG-Document-Q-A-Assistant',
    demo: 'https://documind-rag-document-q-a-assistant.streamlit.app/',
    imageKey: 'projDocuMind',
},
{
    id: 'proj-sports-oms',
    index: '04',
    title: 'Sports - Operations Management System',
    tag: 'Full-stack · Operations Product',
    summary: 'A purpose-built operations platform for the Paradox Sports Department at IIT Madras, designed to centralize departmental workflows and make on-ground coordination easier.',
    detail: 'Sports OMS is an internal operations management system I built for the Sports Department, Paradox, IIT Madras. It brings the department’s operational picture into one workspace: command-centre visibility, event and session oversight, readiness tracking, task coordination, schedules, duty rosters, staffing control, issue and request handling, verticals, people and access, reporting, and activity history. The goal is to replace scattered coordination with a clearer shared system, surface staffing and coverage gaps early, and help teams make decisions and execute smoothly on the ground. The deployed interface includes an automatically refreshed command centre and a staffing desk.',
    metrics: [
      { label: 'Built for', value: 'Paradox Sports · IIT Madras' },
      { label: 'Purpose', value: 'Department-wide operations' },
      { label: 'Status', value: 'Deployed' },
    ],
    stack: ['React', 'Vite', 'FastAPI', 'PostgreSQL', 'Neon', 'Vercel'],
    github: 'https://github.com/Sports-iitm-paradox/Operations-Management-System',
    demo: 'https://sports-oms.vercel.app/',
    imageKey: 'projSportsOms',
},
{
    id: 'proj-05',
    index: '05',
    title: 'Placement Portal V2',
    tag: 'Full-stack · Career Tech',
    summary: 'A campus placement portal that gives students a dedicated online place to access placement services and related workflows.',
    detail: 'Placement Portal V2 is a student-facing campus recruitment application built around a dedicated portal and sign-in experience. It brings placement-related access into one interface, with the aim of making the student journey more organized and easier to navigate. The project demonstrates the design and implementation of a focused full-stack web application for a real student use case.',
    metrics: [
      { label: 'Status', value: 'Deployed' },
      { label: 'Product', value: 'Campus placement portal' },
      { label: 'Experience', value: 'Student-facing web app' },
    ],
    stack: ['Full-stack Development', 'Authentication', 'Web Application'],
    github: 'https://github.com/23f2000792/Placement-Portal-V2',
    demo: 'https://placement-portal-v2-woad.vercel.app/login',
    imageKey: 'projPlacementPortal',
  },
{
    id: 'proj-08',
    index: '06',
    title: 'Data Analyst Agent',
    tag: 'Data Science · Agents',
    summary: 'An agent-based data analysis assistant that helps turn a dataset into an initial set of summaries, visualizations and observations.',
    detail:
      'The Data Analyst Agent is designed to reduce the repetitive work involved in getting familiar with a new dataset. It runs an exploratory analysis workflow, generates visual summaries and surfaces observations that can guide further investigation. It combines Python data tooling with an agent-oriented interface, while keeping interpretation and validation with the analyst.',
    metrics: [
      { label: 'Status', value: 'Shipped' },
      { label: 'Stack', value: 'Python · Pandas' },
      { label: 'Impact', value: 'Automated EDA workflow' },
    ],
    stack: ['Python', 'Pandas', 'Matplotlib', 'AI Agent', 'Automation'],
    github: 'https://github.com/23f2000792/TDS_Data_Analyst_Agent',
    demo: 'https://tds-data-analyst-agent-2.onrender.com/',
    imageKey: 'projDataanalyst',
  },
{
    id: 'proj-06',
    index: '07',
    title: 'LLM Agent',
    tag: 'Agents · LLM',
    summary: 'A browser-based LLM agent that can use tools to work through multi-step questions.',
    detail:
      'This project explores tool-using language models rather than a single-turn chatbot. The agent can choose supporting actions, incorporate their outputs and continue through a multi-step workflow before responding. The central engineering focus is the orchestration loop that connects an LLM with tools to handle questions requiring more than an immediate answer.',
    metrics: [
      { label: 'Status', value: 'Shipped' },
      { label: 'Stack', value: 'Python · LangChain' },
      { label: 'Impact', value: 'Multi-step reasoning for complex queries' },
    ],
    stack: ['Python', 'LangChain', 'LLM', 'AI Agent', 'React'],
    github: 'https://github.com/23f2000792/llm_agent',
    demo: 'https://llm-agent-five.vercel.app/',
    imageKey: 'projLlmagent',
  },
{
    id: 'proj-07',
    index: '08',
    title: 'Stock Market Trend Analyzer',
    tag: 'Machine Learning',
    summary: 'A time-series machine learning experiment that studies historical market data for patterns relevant to trend analysis.',
    detail:
      'The Stock Market Trend Analyzer applies an LSTM model to historical stock data after preprocessing and feature engineering. It explores how sequential models learn patterns from financial time series and how those patterns perform on test data. Since markets are volatile and difficult to forecast, this is presented as a modelling experiment rather than a dependable investment prediction tool.',
    metrics: [
      { label: 'Status', value: 'Research' },
      { label: 'Model', value: 'LSTM' },
      { label: 'Result', value: 'Notable test-set accuracy' },
    ],
    stack: ['Python', 'TensorFlow', 'LSTM', 'Time Series', 'Finance'],
    github: 'https://github.com/23f2000792/ai-market-trend-analysis',
    demo: 'https://ai-market-trend-analysis-v5.streamlit.app',
    imageKey: 'projStockmarket',
  },
{
    id: 'proj-01',
    index: '09',
    title: 'YaatraSetu',
    tag: 'Web · Generative AI',
    summary:
      'A train travel platform concept that brings journey planning and related services into a more connected experience.',
    detail:
      'YaatraSetu explores how train travel planning can feel less fragmented. It brings journey planning together with supporting features such as AI-assisted itinerary guidance, waitlist estimates, saved passenger details and food ordering linked to train status. The product goal is to reduce the effort of coordinating separate parts of a trip through one clearer interface.',
    metrics: [
      { label: 'Status', value: 'Shipped' },
      { label: 'Stack', value: 'Next.js · Firebase' },
      { label: 'Impact', value: 'Unified train, hotel & food booking' },
    ],
    stack: ['Next.js', 'Firebase', 'Tailwind CSS', 'TypeScript', 'Gemini', 'Genkit'],
    github: 'https://github.com/KrishGupta-12/YatraSetu',
    demo: 'https://yatra-setu-nu.vercel.app/',
    imageKey: 'projYatrasetu',
  },
{
    id: 'proj-02',
    index: '10',
    title: 'KrishiSetu',
    tag: 'Web · AgriTech',
    summary: 'A digital marketplace concept that helps farmers discover buyers and conduct agricultural trade with greater transparency.',
    detail:
      'KrishiSetu was developed at Zinnovatio Hackathon 2025 around the challenge of helping farmers reach buyers and understand the terms of a sale. The product combines marketplace workflows with farmer verification, crop guidance, community features and order information. Its focus is improving access and transparency across the farmer-to-buyer journey.',
    metrics: [
      { label: 'Status', value: 'Shipped' },
      { label: 'Stack', value: 'Next.js · Firebase' },
      { label: 'Recognition', value: 'Built at Zinnovatio Hackathon 2025' },
    ],
    stack: ['Next.js', 'Firebase', 'Tailwind CSS', 'TypeScript', 'AI/ML'],
    github: 'https://github.com/KrishGupta-12/KrishiSetu',
    demo: 'https://krishi-setu-beta.vercel.app/',
    imageKey: 'projKrishisetu',
  },
{
    id: 'proj-deckify',
    index: '11',
    title: 'Deckify - AI PPT Generator',
    tag: 'Generative AI · Productivity',
    summary: 'A generative AI tool that turns a topic or prompt into a structured starting point for a presentation.',
    detail: 'Deckify is designed to shorten the gap between having an idea and starting a presentation. A user supplies a prompt and the application generates organized slide content that can be reviewed and refined. The project explores an LLM-powered productivity workflow, with generated material serving as a useful first draft rather than a replacement for editorial judgment.',
    metrics: [
      { label: 'Status', value: 'Shipped' },
      { label: 'Impact', value: 'Faster first-draft deck creation' },
      { label: 'Focus', value: 'Prompt-to-presentation workflow' },
    ],
    stack: ['AI', 'LLM', 'Next.js', 'Productivity'],
    github: 'https://github.com/23f2000792/deckify-ppt-generator',
    demo: 'https://deckify-ppt-generator.vercel.app/',
    imageKey: 'projDeckify',
  },
{
    id: 'proj-finwise',
    index: '12',
    title: 'FinWise - Personal Finance Dashboard',
    tag: 'Web · Finance & Data Visualization',
    summary: 'A personal finance experience focused on presenting financial information clearly through a dashboard, progress views and insight-led guidance.',
    detail: 'FinWise presents a financial overview in a clean dashboard experience, helping users bring their financial information into one place, follow trends and make more informed decisions. The interface emphasizes visual summaries and progress tracking, with AI-powered insights positioned as a way to identify patterns and offer spending guidance. This project explores how data visualization and contextual assistance can make personal finance easier to understand.',
    metrics: [
      { label: 'Product', value: 'Personal finance dashboard' },
      { label: 'Focus', value: 'Visualization & insights' },
      { label: 'Status', value: 'Deployed' },
    ],
    stack: ['Web Application', 'Financial Dashboard', 'Data Visualization', 'AI-assisted Insights'],
    github: 'https://github.com/23f2000792/FinWise',
    demo: 'https://fin-wise-v3.vercel.app/',
    imageKey: 'projFinWise',
},
{
    id: 'proj-04',
    index: '13',
    title: 'JanSetu',
    tag: 'Web · Civic Tech',
    summary: 'A civic-tech platform for reporting local problems and following their status through a digital workflow.',
    detail:
      'JanSetu is built around a simple civic need: residents want to report local issues and know whether they are being addressed. The platform concept supports location-aware submissions, issue categorization, progress updates and distinct views for citizens and municipal teams. It focuses on making reporting and follow-up more transparent.',
    metrics: [
      { label: 'Status', value: 'Shipped' },
      { label: 'Stack', value: 'Next.js · Firebase · PWA' },
      { label: 'Impact', value: 'Faster civic issue resolution' },
    ],
    stack: ['Next.js', 'Firebase', 'Tailwind CSS', 'AI/ML'],
    github: 'https://github.com/KrishGupta-12/JanSetu',
    demo: 'https://jan-setu-one.vercel.app/',
    imageKey: 'projJansetu',
  },
{
    id: 'proj-03',
    index: '14',
    title: 'UrjaSetu',
    tag: 'Web · Sustainability',
    summary: 'A sustainability-focused platform concept for connecting energy producers and consumers and exploring peer-to-peer exchange.',
    detail:
      'UrjaSetu examines how a digital platform could make community participation in renewable energy more accessible. It brings producer and consumer views, energy-use insights and peer-to-peer exchange into a shared product concept. The emphasis is on making energy information and potential trading relationships easier to explore.',
    metrics: [
      { label: 'Status', value: 'Shipped' },
      { label: 'Stack', value: 'Next.js · Firebase' },
      { label: 'Impact', value: 'P2P clean-energy trading' },
    ],
    stack: ['Next.js', 'Firebase', 'Tailwind CSS', 'AI/ML'],
    github: 'https://github.com/23f2000792/UrjaSetu',
    demo: 'https://urja-setu-seven.vercel.app/',
    imageKey: 'projUrjasetu',
  },
{
    id: 'proj-09',
    index: '15',
    title: 'News Headline Generator',
    tag: 'NLP',
    summary: "An NLP application that proposes a concise headline from the content of a news article.",
    detail:
      'The News Headline Generator takes article content and produces a headline candidate that captures its central idea. A transformer-based generation workflow is exposed through a Gradio interface, allowing users to try the task without interacting directly with the model code. The project explores applied NLP, concise text generation and the challenge of preserving meaning in a short line.',
    metrics: [
      { label: 'Status', value: 'Shipped' },
      { label: 'Stack', value: 'Transformers · Gradio' },
      { label: 'Impact', value: 'Automated headline creation' },
    ],
    stack: ['NLP', 'Transformers', 'Hugging Face', 'Gradio', 'Python'],
    github: 'https://huggingface.co/spaces/krish200510/headline-generator2',
    demo: 'https://huggingface.co/spaces/krish200510/headline-generator2',
    imageKey: 'projNews',
  },
{
    id: 'proj-quiz-master',
    index: '16',
    title: 'Quiz Master',
    tag: 'Full-stack · EdTech',
    summary: 'A Flask-based quiz management platform with separate user and administrator workflows for organizing learning content, taking assessments and reviewing performance.',
    detail: 'Quiz Master is a web-based assessment system built with Flask and Flask-SQLAlchemy. Administrators can manage subjects and chapters, create quizzes and questions, and oversee users, while learners can register, browse and search quizzes, attempt assessments and review scores. The application includes user and admin dashboards, session-based authentication, a relational data model for quizzes and attempts, and score visualizations using Matplotlib. It was designed to make quiz creation, participation and performance tracking available through a single structured application.',
    metrics: [
      { label: 'Product', value: 'Quiz & assessment platform' },
      { label: 'Roles', value: 'Admin and learner' },
      { label: 'Core focus', value: 'Quiz management and score tracking' },
    ],
    stack: ['Python', 'Flask', 'Flask-SQLAlchemy', 'SQLite'],
    github: 'https://github.com/23f2000792/quiz-master-app-v1',
    imageKey: 'projQuizMaster',
  },
{
    id: 'proj-10',
    index: '17',
    title: 'BlastGrid',
    tag: 'Game Dev',
    summary: 'A browser-based Minesweeper-style puzzle with selectable difficulty and saved personal bests.',
    detail:
      'BlastGrid recreates the logic-driven appeal of Minesweeper in a browser. Players uncover cells, interpret neighbouring-number clues and avoid hidden bombs across multiple difficulty levels. Logged-in players can retain personal bests, adding progression to a familiar puzzle format.',
    metrics: [
      { label: 'Status', value: 'Shipped' },
      { label: 'Stack', value: 'JavaScript · Firebase' },
      { label: 'Impact', value: 'Personalized best scores & leaderboards' },
    ],
    stack: ['JavaScript', 'HTML', 'CSS', 'Firebase Auth & Firestore'],
    github: 'https://github.com/KrishGupta-12/BlastGrid',
    demo: 'https://blast-grid.vercel.app/',
    imageKey: 'projBlastgrid',
  }
];

export const stats = [
  { label: 'Projects', value: '20+' },
  { label: 'Participants reached', value: '5,000+' },
  { label: 'Events Led', value: '100+' },
  { label: 'Technical Write-up', value: '1' },
];

export const skills = {
  languages: ['Python', 'Java', 'SQL', 'JavaScript', 'TypeScript', 'HTML/CSS'],
  ml: ['NumPy', 'Pandas', 'Scikit-learn', 'XGBoost', 'LightGBM', 'TensorFlow', 'PyTorch', 'Transformers'],
  tools: ['Next.js', 'React', 'Flask', 'Firebase', 'MySQL', 'PostgreSQL', 'Git', 'Linux'],
  focus: ['Computer Vision', 'NLP', 'Time Series Forecasting', 'LLMs', 'LangChain', 'Prompt Engineering'],
};

export interface EducationEntry {
  institution: string;
  degree: string;
  period: string;
  details: string;
}

export const education: EducationEntry[] = [
  {
    institution: 'Indian Institute of Technology Madras',
    degree: 'B.S. in Data Science and Applications',
    period: '2023 to present',
    details:
      'Completed foundational Data Science courses including ML Foundations, ML Techniques and Business Analytics. Programming experience in Python, Java, PostgreSQL and Linux, working with Flask, Vue, NumPy, Scikit-learn, PyTorch and OpenCV.',
  },
  {
    institution: 'Indian Institute of Technology Ropar',
    degree: 'Major in Artificial Intelligence',
    period: '2024 to 2025',
    details:
      'Focused on neural networks, convolutional neural networks (CNNs), reinforcement learning, NLP, and IoT applications, with hands-on labs building AI solutions for real-world problems.',
  },
  {
    institution: 'St. Thomas Senior Secondary School, Ludhiana',
    degree: 'Schooling (Mathematics & Science)',
    period: '2010 to 2023',
    details:
      'Strong foundation in core academics with high marks in CBSE board examinations. Active in leadership roles, school clubs, and extracurriculars including cricket, football and chess.',
  },
];

export interface ExperienceEntry {
  organization: string;
  role: string;
  duration: string;
  description: string;
  achievements: string[];
}

export const experiences: ExperienceEntry[] = [
  {
    organization: 'Paradox, IIT Madras',
    role: 'Deputy Core, Sports Department',
    duration: 'Aug 2026 to present',
    description:
      'Driving planning, coordination, and execution of sports and esports activities under Paradox as a Deputy Core of the Sports Department.',
    achievements: [
      "Organized Saavan ’26, coordinating nine online sports and esports events across registrations, operations, logistics, and participant support.",
      'Managed event workflows, including registration systems, rulebooks, operational dashboards, and coordination with event teams to support execution.',
    ],
  },
  {
    organization: 'Sportify · IIT Madras BS Degree Program',
    role: 'Deputy Secretary',
    duration: 'Oct 2025 to May 2026',
    description:
      'Led operations of the official Sports Society of the IIT Madras BS Degree Programme, coordinating 7 functional departments.',
    achievements: [
      'Helped plan and execute 30+ online and offline sports activities, including events during Paradox 2026 and Rashtriya Khel Mahotsav.',
      "Founded Sportify HER, a women-centric sports initiative focused on expanding female participation",
      'Designed SOPs, analytics dashboards, documentation systems, and event workflows, improving operational consistency',
      'Led collaboration with faculty, student leaders, volunteers, external organizations, and media teams across logistics, publicity, sponsorships, and execution',
    ],
  },
  {
    organization: 'Sundarbans House',
    role: 'Regional Coordinator',
    duration: 'Aug 2024 to Jul 2025',
    description:
      'Coordinated regional community activities for the Chandigarh Region and helped organize student meetups and engagement initiatives.',
    achievements: [
      "Co-founded Aryavarta Sangam and contributed to the Voices of Power series.",
      'Facilitated feedback sessions and grievance redressals, helping students communicate issues to central teams.',
    ],
  },
  {
    organization: 'Paradox 2025',
    role: 'Event Head, Kampus Run',
    duration: 'Apr 2025 to Jun 2025',
    description: 'Managed large-scale event planning and execution for college fest activities.',
    achievements: [
      'Led planning and execution of Kampus Run as an event head.',
      'Coordinated event planning, operations and volunteer responsibilities.',
      'Worked with volunteers and cross-functional teams during event delivery.',
    ],
  },
  {
    organization: 'Devabhasha',
    role: 'Managing Editor',
    duration: 'Sep 2023 to Apr 2025',
    description: "Led editorial operations and content strategy for 'Saṃskṛta Makarandah', the Sanskrit publication.",
    achievements: [
      'Coordinated writers and reviewers to ensure quality',
      'Worked on editorial planning and publication quality.',
      'Coordinated the editorial workflow from contributions through review.',
    ],
  },
  {
    organization: 'The Sportify Society, IIT Madras',
    role: 'Head of Research & Publications',
    duration: 'Jun 2024 to Oct 2024',
    description: 'Led content development for newsletters and magazines featuring sports news and analytics.',
    achievements: [
      'Produced sports-related research and publication content.',
      'Supported research and publication initiatives within the society.',
      'Contributed data-informed content and analysis for student-facing publications.',
    ],
  },
  {
    organization: 'Student Placement Council',
    role: 'Volunteer, Outreach Team',
    duration: 'Aug 2024 to Jan 2025',
    description: 'Connected with industry professionals and supported placement initiatives for students.',
    achievements: [
      'Supported outreach to industry professionals.',
      'Helped communicate placement initiatives and opportunities to students.',
      'Supported career development and outreach activities.',
    ],
  },
];

export interface Thought {
  id: string;
  date: string;
  title: string;
  excerpt: string;
  tags: string[];
  readTime: string;
}

export const thoughts: Thought[] = [
  {
    id: 'thought-01',
    date: 'July 2026',
    title: 'When We Were Twenty',
    excerpt:
      "A personal account of the friendships, hard calls, behind-the-scenes work and unexpected lessons that shaped my time around Paradox 2026. The events are the setting. The people are the point.",
    tags: ['Memoir', 'Leadership', 'Friendship', 'College Life'],
    readTime: 'Book project',
  },
  {
    id: 'thought-02',
    date: 'December 24, 2024',
    title: 'From Concept to Accuracy: Building an ML Model to Detect AI-Generated Text',
    excerpt:
      'A practical account of the ML Challenge 2.0 model: the dataset choices, BERT fine-tuning, language-pattern experiments and evaluation that led to a 0.948 F1 score.',
    tags: ['Machine Learning', 'AI Detection', 'NLP'],
    readTime: '30 min read',
  },

];
