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
  imageKey?: string;
}

export const caseFiles: CaseFile[] = [
{
    id: 'proj-05',
    index: '01',
    title: 'Placement Portal V2',
    tag: 'Full-stack · Career Tech',
    summary: 'A placement-focused web application built to bring student access and placement workflows into one place.',
    detail: 'Placement Portal V2 is a full-stack project centered on a student-facing placement portal and its authentication flow. The goal is to make placement-related information and actions easier for students to access through a single interface. The public project details do not specify additional workflow modules, so this case study focuses on the portal experience and application structure rather than claiming unverified features.',
    metrics: [
      { label: 'Status', value: 'Deployed' },
      { label: 'Type', value: 'Major full-stack project' },
      { label: 'Access', value: 'Student placement portal' },
    ],
    stack: ['Full-stack Development', 'Authentication', 'Web Application'],
    github: 'https://github.com/23f2000792/Placement-Portal-V2',
    demo: 'https://placement-portal-v2-woad.vercel.app/login',
    imageKey: 'projPlacementPortal',
  },
{
    id: 'proj-02',
    index: '02',
    title: 'KrishiSetu',
    tag: 'Web · AgriTech',
    summary: 'A farmer-to-buyer marketplace concept designed to make agricultural trade more direct and transparent.',
    detail:
      'KrishiSetu explores how digital tools can help farmers connect with buyers without relying entirely on fragmented intermediaries. The application combines marketplace workflows with farmer verification, crop guidance, community discussion and order information. It was built at Zinnovatio Hackathon 2025, with the aim of making discovery and trade more accessible and understandable.',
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
    id: 'proj-01',
    index: '03',
    title: 'YaatraSetu',
    tag: 'Web · Generative AI',
    summary:
      'A train travel experience that brings booking-related services and journey planning into a more cohesive interface.',
    detail:
      'YaatraSetu is a travel platform concept inspired by the complexity of planning and managing a train journey. It brings together booking-oriented flows and supporting services, with AI features for journey planning, waitlist estimates, passenger details and food ordering linked to train status. The project focuses on reducing the number of disconnected steps a traveller may face.',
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
    id: 'proj-deckify',
    index: '04',
    title: 'Deckify - AI PPT Generator',
    tag: 'Generative AI · Productivity',
    summary: 'A prompt-based tool that helps turn an initial idea into a structured presentation draft.',
    detail: 'Deckify is an AI presentation generator built around the early stages of making a slide deck. A user starts with a topic or prompt, and the application helps produce structured content that can serve as a first draft. The intent is to reduce time spent staring at a blank slide and give users something organized to refine, rather than replace their own review and design decisions.',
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
    id: 'proj-08',
    index: '05',
    title: 'Data Analyst Agent',
    tag: 'Data Science · Agents',
    summary: 'An analysis assistant that automates the first pass through a dataset and presents useful findings.',
    detail:
      'The Data Analyst Agent is designed to take some of the repetitive work out of exploratory data analysis. It can inspect a dataset, produce visual summaries and surface observations, helping a user get oriented before deeper statistical or domain-specific analysis. The project brings data processing and an agent-driven workflow together in one application.',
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
    index: '06',
    title: 'LLM Agent',
    tag: 'Agents · LLM',
    summary: 'A browser-based LLM agent that can use tools to work through multi-step questions.',
    detail:
      'This project explores how a language model can do more than respond from its initial prompt. It follows a tool-use workflow in which the model can select supporting actions, such as search, and use their results to build an answer. The focus is on orchestrating a multi-step process for questions that need more than a single response.',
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
    id: 'proj-03',
    index: '07',
    title: 'UrjaSetu',
    tag: 'Web · Sustainability',
    summary: 'A renewable-energy platform concept for sharing information and enabling peer-to-peer energy exchange.',
    detail:
      'UrjaSetu looks at how a digital community could support renewable energy adoption. The product concept includes producer and consumer dashboards, usage insights and peer-to-peer trading flows. It is intended to make participation and energy exchange easier to understand through a single platform.',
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
    id: 'proj-04',
    index: '08',
    title: 'JanSetu',
    tag: 'Web · Civic Tech',
    summary: 'A civic-tech application for reporting local issues and following their progress.',
    detail:
      'JanSetu gives citizens a proposed digital route to report civic problems and track what happens next. The platform concept includes location-aware reports, status updates, issue categorization and role-specific access for citizens and municipal teams. Its central idea is to make civic feedback more visible and easier to follow through.',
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
    id: 'proj-07',
    index: '09',
    title: 'Stock Market Trend Analyzer',
    tag: 'Machine Learning',
    summary: 'A time-series experiment exploring whether historical market data can help identify directional patterns.',
    detail:
      'The Stock Market Trend Analyzer uses an LSTM-based approach to study historical stock data after preprocessing and feature engineering. It is a research experiment in a noisy, volatile setting, not a promise of reliable market prediction. The project focuses on modelling sequential data and evaluating whether learned patterns carry useful signal.',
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
    id: 'proj-09',
    index: '10',
    title: 'News Headline Generator',
    tag: 'NLP',
    summary: "An AI model that generates compelling headlines for news articles from the article's content.",
    detail:
      'The News Headline Generator takes article content and produces a concise headline-style summary. It uses a transformer-based text-generation workflow and a Gradio interface, making the model accessible through a simple interactive demo. The project explores a practical language-generation task where clarity and relevance matter.',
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
    id: 'proj-10',
    index: '11',
    title: 'BlastGrid',
    tag: 'Game Dev',
    summary: 'A browser-based Minesweeper-inspired puzzle with difficulty settings and saved personal bests.',
    detail:
      'BlastGrid is a modern take on Minesweeper. Players reveal cells, use number clues to reason about hidden bombs and work through different difficulty levels. Logged-in players can save personal best scores, giving the classic puzzle a lightweight leaderboard-style progression.',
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
  { label: 'Projects', value: '11' },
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
