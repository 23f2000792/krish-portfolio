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
    summary: 'The Sportify website brings together society information, event archives, team details, certificate checks and ways for students to get help.',
    detail: 'I built the website for the IIT Madras BS Degree Programme Sports Society. Students can find society information, browse past events, check certificates and reach the team through the helpdesk and grievance portal. There is also a backend and an admin area for keeping the information up to date.',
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
    tag: 'Market data · Quantitative research',
    summary: 'A market research dashboard that brings together Nifty 50 prices, company data and financial news, with model testing, strategy backtests and explanations for individual results.',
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
{
    id: 'proj-documind',
    index: '03',
    title: 'DocuMind',
    tag: 'Document search & Q&A',
    summary: 'A document Q&A workspace for PDFs, DOCX files, text files and pasted notes. Answers link back to the source passages, and the system can hold back when the documents do not provide a reliable answer.',
    detail: 'DocuMind processes uploaded documents, splits them into searchable sections and finds the passages most relevant to a question. Answers include links to the source text and page details. When the documents do not provide a reliable answer, the system can say so instead of guessing. The Streamlit workspace includes a document library, follow-up questions, saved indexes, adjustable search settings, usage summaries and Markdown export. It also includes an evaluation workflow, two deployment profiles, Docker packaging and GitHub Actions tests.',
    metrics: [
      { label: 'Architecture', value: 'Document search pipeline built from scratch' },
      { label: 'Answer quality', value: 'Source links and confidence checks' },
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
    summary: 'An operations workspace for the Paradox Sports Department at IIT Madras, bringing schedules, duties, staffing and issue tracking into one place.',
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
    title: 'Placement Portal',
    tag: 'Full-stack · Career Tech',
    summary: 'A student-facing portal for accessing placement services and related information in one place.',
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
    title: 'Data Analyst Assistant',
    tag: 'Data analysis · Automation',
    summary: 'A data analysis assistant that creates an initial set of summaries, charts and observations from a dataset.',
    detail:
      'The assistant takes a first pass through a new dataset, runs basic exploratory checks, creates charts and highlights observations worth investigating. It uses familiar Python data tools and leaves the interpretation and final decisions with the person doing the analysis.',
    metrics: [
      { label: 'Status', value: 'Shipped' },
      { label: 'Stack', value: 'Python · Pandas' },
      { label: 'Impact', value: 'Automated EDA workflow' },
    ],
    stack: ['Python', 'Pandas', 'Matplotlib', 'Data analysis', 'Automation'],
    github: 'https://github.com/23f2000792/TDS_Data_Analyst_Agent',
    demo: 'https://tds-data-analyst-agent-2.onrender.com/',
    imageKey: 'projDataanalyst',
  },
{
    id: 'proj-06',
    index: '07',
    title: 'Browser Assistant',
    tag: 'Browser tools · Automation',
    summary: 'A browser-based assistant that can use connected tools to work through questions with several steps.',
    detail:
      'The assistant can choose a supporting tool, use its result and continue through a question that takes several steps. The main engineering challenge is coordinating the model and its tools so each action informs the next one before the final response is shown.',
    metrics: [
      { label: 'Status', value: 'Shipped' },
      { label: 'Stack', value: 'Python · LangChain' },
      { label: 'Impact', value: 'Multi-step reasoning for complex queries' },
    ],
    stack: ['Python', 'LangChain', 'Tool use', 'Automation', 'React'],
    github: 'https://github.com/23f2000792/llm_agent',
    demo: 'https://llm-agent-five.vercel.app/',
    imageKey: 'projLlmagent',
  },
{
    id: 'proj-07',
    index: '08',
    title: 'Stock Market Trend Analyzer',
    tag: 'Time series · Market research',
    summary: 'A time-series project that looks for patterns in historical stock data and tests how well they hold up on unseen data.',
    detail:
      'The Stock Market Trend Analyzer applies an LSTM model to historical stock data after cleaning and preparing the data. It tests whether patterns in earlier prices carry over to unseen periods. Markets are difficult to forecast, so this is a modelling experiment, not a trading recommendation.',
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
    tag: 'Travel planning · Web app',
    summary:
      'A train travel concept that brings journey planning, passenger details and related services into one experience.',
    detail:
      'YaatraSetu brings together train journey planning, itinerary guidance, waitlist estimates, saved passenger details and food ordering linked to train status. The aim is to make the different parts of planning a trip easier to manage in one place.',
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
    summary: 'A marketplace concept designed to help farmers connect with buyers and follow the details of a sale.',
    detail:
      'KrishiSetu was developed at Zinnovatio Hackathon 2025 around the challenge of helping farmers reach buyers and understand the terms of a sale. The product combines marketplace workflows with farmer verification, crop guidance, community features and order information. Its focus is improving access and transparency across the farmer-to-buyer journey.',
    metrics: [
      { label: 'Status', value: 'Shipped' },
      { label: 'Stack', value: 'Next.js · Firebase' },
      { label: 'Recognition', value: 'Built at Zinnovatio Hackathon 2025' },
    ],
    stack: ['Next.js', 'Firebase', 'Tailwind CSS', 'TypeScript'],
    github: 'https://github.com/KrishGupta-12/KrishiSetu',
    demo: 'https://krishi-setu-beta.vercel.app/',
    imageKey: 'projKrishisetu',
  },
{
    id: 'proj-deckify',
    index: '11',
    title: 'Deckify',
    tag: 'Presentation builder',
    summary: 'A presentation tool that turns a topic or prompt into a first draft of slide content.',
    detail: 'Deckify helps users get past the blank-slide stage. Enter a topic or prompt and it creates an outline with suggested slide content that can be reviewed, edited and developed into a presentation.',
    metrics: [
      { label: 'Status', value: 'Shipped' },
      { label: 'Impact', value: 'Faster first-draft deck creation' },
      { label: 'Focus', value: 'Prompt-to-presentation workflow' },
    ],
    stack: ['Next.js', 'Presentation workflow', 'Content generation'],
    github: 'https://github.com/23f2000792/deckify-ppt-generator',
    demo: 'https://deckify-ppt-generator.vercel.app/',
    imageKey: 'projDeckify',
  },
{
    id: 'proj-finwise',
    index: '12',
    title: 'FinWise - Personal Finance Dashboard',
    tag: 'Web · Finance & Data Visualization',
    summary: 'A personal finance dashboard for keeping track of income, spending, budgets and financial goals.',
    detail: 'FinWise brings personal financial information into one dashboard. Users can follow spending, keep an eye on budgets and review simple summaries of where their money is going. The focus is on making everyday financial information easier to read and act on.',
    metrics: [
      { label: 'Product', value: 'Personal finance dashboard' },
      { label: 'Focus', value: 'Visualization & insights' },
      { label: 'Status', value: 'Deployed' },
    ],
    stack: ['Web Application', 'Financial Dashboard', 'Data Visualization', 'Spending Insights'],
    github: 'https://github.com/23f2000792/FinWise',
    demo: 'https://fin-wise-v3.vercel.app/',
    imageKey: 'projFinWise',
},
{
    id: 'proj-04',
    index: '13',
    title: 'JanSetu',
    tag: 'Web · Civic Tech',
    summary: 'A platform concept for reporting local problems and following updates as they are handled.',
    detail:
      'JanSetu is built around a simple civic need: residents want to report local issues and know whether they are being addressed. The platform concept supports location-aware submissions, issue categorization, progress updates and distinct views for citizens and municipal teams. It focuses on making reporting and follow-up more transparent.',
    metrics: [
      { label: 'Status', value: 'Shipped' },
      { label: 'Stack', value: 'Next.js · Firebase · PWA' },
      { label: 'Impact', value: 'Faster civic issue resolution' },
    ],
    stack: ['Next.js', 'Firebase', 'Tailwind CSS'],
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
    stack: ['Next.js', 'Firebase', 'Tailwind CSS'],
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
  { label: 'Events led', value: '100+' },
  { label: 'Technical write-up', value: '1' },
];

export const skills = {
  languages: ['Python', 'SQL', 'JavaScript', 'TypeScript'],
  ml: ['Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'PyTorch'],
  tools: ['React', 'FastAPI', 'Flask', 'PostgreSQL', 'Git'],
  focus: ['Data analysis', 'Text classification', 'Computer vision', 'Predictive modelling'],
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
      'Covered neural networks, convolutional networks, reinforcement learning, language processing and IoT applications, with practical lab work throughout the programme.',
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
      'I help plan and run sports and esports activities for Paradox, working with event teams on schedules, logistics and delivery.',
    achievements: [
      "Organised Saavan ’26 across nine online sports and esports events, looking after registrations, logistics and participant support with the event teams.",
      'Set up registration workflows, rulebooks and tracking dashboards so event teams had the information they needed.',
    ],
  },
  {
    organization: 'Sportify · IIT Madras BS Degree Program',
    role: 'Deputy Secretary',
    duration: 'Oct 2025 to May 2026',
    description:
      'I led day-to-day operations for the official Sports Society of the IIT Madras BS Degree Programme, working with seven functional teams.',
    achievements: [
      'Helped organise more than 30 online and offline sports activities, including events at Paradox 2026 and Rashtriya Khel Mahotsav.',
      "Started Sportify HER to create more opportunities for women to take part in sports.",
      'Created SOPs, dashboards and shared documentation to make recurring event work easier to manage.',
      'Worked with faculty, student leaders, volunteers and external teams on logistics, publicity, sponsorships and event delivery.',
    ],
  },
  {
    organization: 'Sundarbans House',
    role: 'Regional Coordinator',
    duration: 'Aug 2024 to Jul 2025',
    description:
      'I coordinated student activities in the Chandigarh Region and helped bring people together through meetups and community initiatives.',
    achievements: [
      "Co-founded Aryavarta Sangam and contributed to the Voices of Power series.",
      'Facilitated feedback sessions and grievance redressals, helping students communicate issues to central teams.',
    ],
  },
  {
    organization: 'Paradox 2025',
    role: 'Event Head, Kampus Run',
    duration: 'Apr 2025 to Jun 2025',
    description: 'I coordinated planning and event-day operations for Kampus Run during Paradox 2025.',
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
    description: "I managed the editorial process for 'Saṃskṛta Makarandah', coordinating contributors, reviews and publication planning.",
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
    description: 'I worked on research and editorial content for sports newsletters and magazines.',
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
    description: 'I supported outreach to industry professionals and helped share placement opportunities with students.',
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
    id: 'thought-02',
    date: 'December 24, 2024',
    title: 'From Concept to Accuracy: Building an ML Model to Detect AI-Generated Text',
    excerpt:
      'A practical account of the ML Challenge 2.0 model: the dataset choices, BERT fine-tuning, language-pattern experiments and evaluation that led to a 0.948 F1 score.',
    tags: ['Machine Learning', 'AI Detection', 'NLP'],
    readTime: '30 min read',
  },

];
