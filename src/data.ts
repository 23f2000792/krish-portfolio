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
    id: 'proj-07',
    index: '01',
    title: 'Stock Market Trend Analyzer',
    tag: 'Machine Learning',
    summary: 'Explores whether historical price patterns can offer useful signals about future market movement.',
    detail:
      'This project treats market prices as a time series rather than a collection of isolated values. Historical data is cleaned and prepared for an LSTM model, then used to study how sequence-based learning behaves on noisy financial signals. It is an experimental forecasting project, not a trading recommendation.',
    metrics: [
      { label: 'Status', value: 'Research' },
      { label: 'Model', value: 'LSTM' },
      { label: 'Result', value: 'Model evaluation' },
    ],
    stack: ['Python', 'TensorFlow', 'LSTM', 'Time Series', 'Finance'],
    github: 'https://github.com/23f2000792/ai-market-trend-analysis',
    demo: 'https://ai-market-trend-analysis-v5.streamlit.app',
    imageKey: 'projStockmarket',
  },
  {
    id: 'proj-01',
    index: '02',
    title: 'YatraSetu',
    tag: 'Web · Generative AI',
    summary:
      'A concept for making the train journey experience less fragmented, from planning a trip to handling the practical details around it.',
    detail:
      'YaatraSetu brings several journey-related tasks into one web experience. The prototype combines a booking-oriented interface with passenger-detail reuse for Tatkal flows, waitlist prediction, food ordering linked to train status, and a Gemini-powered journey planner. The goal is to reduce the number of separate steps a traveller has to manage.',
    metrics: [
      { label: 'Status', value: 'Shipped' },
      { label: 'Stack', value: 'Next.js · Firebase' },
      { label: 'Product focus', value: 'Journey planning in one place' },
    ],
    stack: ['Next.js', 'Firebase', 'Tailwind CSS', 'TypeScript', 'Gemini', 'Genkit'],
    github: 'https://github.com/KrishGupta-12/YatraSetu',
    demo: 'https://yatra-setu-nu.vercel.app/',
    imageKey: 'projYatrasetu',
  },
  {
    id: 'proj-02',
    index: '03',
    title: 'KrishiSetu',
    tag: 'Web · AgriTech',
    summary: 'A marketplace concept that gives farmers and buyers a more direct way to discover one another and understand the terms of a transaction.',
    detail:
      'The platform brings together farmer and buyer accounts, farmer verification, crop guidance through a feature called Crop Doctor, community discussion, and order records with visible fee breakdowns. The emphasis is on making the transaction process easier to understand and building trust into the experience.',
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
    id: 'proj-03',
    index: '04',
    title: 'UrjaSetu',
    tag: 'Web · Sustainability',
    summary: 'A web product concept for helping people explore local renewable-energy participation and exchange.',
    detail:
      'UrjaSetu is designed around two sides of the energy ecosystem: people producing energy and people consuming it. The experience brings their activity into dashboards and explores how usage insights and peer-to-peer exchange could make community energy participation more accessible.',
    metrics: [
      { label: 'Status', value: 'Shipped' },
      { label: 'Stack', value: 'Next.js · Firebase' },
      { label: 'Product focus', value: 'Community energy exchange' },
    ],
    stack: ['Next.js', 'Firebase', 'Tailwind CSS', 'AI/ML'],
    github: 'https://github.com/23f2000792/UrjaSetu',
    demo: 'https://urja-setu-seven.vercel.app/',
    imageKey: 'projUrjasetu',
  },
  {
    id: 'proj-04',
    index: '05',
    title: 'JanSetu',
    tag: 'Web · Civic Tech',
    summary: 'A civic-tech platform that gives residents a clear way to raise local issues and follow what happens after they are reported.',
    detail:
      'JanSetu is structured around the lifecycle of a civic complaint: submit an issue with location context, track its status, and route it to the relevant role. The concept also includes issue categorization and city alerts, with separate access for residents, municipal teams, and administrators.',
    metrics: [
      { label: 'Status', value: 'Shipped' },
      { label: 'Stack', value: 'Next.js · Firebase · PWA' },
      { label: 'Product focus', value: 'Issue reporting and follow-up' },
    ],
    stack: ['Next.js', 'Firebase', 'Tailwind CSS', 'AI/ML'],
    github: 'https://github.com/KrishGupta-12/JanSetu',
    demo: 'https://jan-setu-one.vercel.app/',
    imageKey: 'projJansetu',
  },
  {
    id: 'proj-05',
    index: '06',
    title: 'Placement Portal V2',
    tag: 'Full-stack · Career Tech',
    summary: 'A student-facing placement portal intended to bring placement information and related actions into one organized, authenticated experience instead of making students navigate disconnected channels.',
    detail: 'Placement Portal V2 is built around a practical campus problem: students need a consistent place to access placement-related information and workflows. The project provides a dedicated login-based portal and a central interface for those activities. I am presenting it as a full-stack product build, with the live application and source code available for review. The emphasis is on making placement-related access easier to find and use through a single student-facing experience.',
    metrics: [
      { label: 'Status', value: 'Deployed' },
      { label: 'Purpose', value: 'Student placement workflows' },
      { label: 'Access', value: 'Authenticated portal' },
    ],
    stack: ['Full-stack Development', 'Authentication', 'Web Application'],
    github: 'https://github.com/23f2000792/Placement-Portal-V2',
    demo: 'https://placement-portal-v2-woad.vercel.app/login',
    imageKey: 'projPlacementPortal',
  },
  {
    id: 'proj-deckify',
    index: '07',
    title: 'Deckify - AI PPT Generator',
    tag: 'Generative AI · Productivity',
    summary: 'A productivity tool that helps someone move from a rough topic or prompt to a first-pass presentation structure.',
    detail: 'Deckify explores a prompt-to-deck workflow. A language model helps draft and organize slide content, while the web interface gives the user a starting point for assembling a presentation. It is intended to speed up the first draft, not replace the their own editing and design decisions.',
    metrics: [
      { label: 'Status', value: 'Shipped' },
      { label: 'Product focus', value: 'Prompt-to-slide outline' },
      { label: 'Focus', value: 'Prompt-to-presentation workflow' },
    ],
    stack: ['AI', 'LLM', 'Next.js', 'Productivity'],
    github: 'https://github.com/23f2000792/deckify-ppt-generator',
    demo: 'https://deckify-ppt-generator.vercel.app/',
    imageKey: 'projDeckify',
  },
  {
    id: 'proj-06',
    index: '08',
    title: 'LLM Agent',
    tag: 'Agents · LLM',
    summary: 'An LLM application that attempts to answer more involved requests by deciding when to use tools, rather than relying only on a single generated response.',
    detail:
      'The agent uses a tool-oriented workflow in which the model can choose an available action, gather additional information, and continue reasoning before returning an answer. The project is a hands-on exploration of how tool use can support multi-step tasks and where an agent workflow differs from a plain chat completion.',
    metrics: [
      { label: 'Status', value: 'Shipped' },
      { label: 'Stack', value: 'Python · LangChain' },
      { label: 'Core capability', value: 'Tool-assisted multi-step answers' },
    ],
    stack: ['Python', 'LangChain', 'LLM', 'AI Agent', 'React'],
    github: 'https://github.com/23f2000792/llm_agent',
    demo: 'https://llm-agent-five.vercel.app/',
    imageKey: 'projLlmagent',
  },
  {
    id: 'proj-08',
    index: '09',
    title: 'Data Analyst Agent',
    tag: 'Data Science · Agents',
    summary: 'A data-analysis assistant designed to take some of the repetitive first steps out of exploring a dataset.',
    detail:
      'The workflow accepts a dataset, performs exploratory checks, creates visual summaries, and produces a readable overview of potential patterns. It is meant to help users get oriented with unfamiliar data more quickly, while leaving interpretation and validation to the analyst.',
    metrics: [
      { label: 'Status', value: 'Shipped' },
      { label: 'Stack', value: 'Python · Pandas' },
      { label: 'Core capability', value: 'Dataset exploration and summaries' },
    ],
    stack: ['Python', 'Pandas', 'Matplotlib', 'AI Agent', 'Automation'],
    github: 'https://github.com/23f2000792/TDS_Data_Analyst_Agent',
    demo: 'https://tds-data-analyst-agent-2.onrender.com/',
    imageKey: 'projDataanalyst',
  },
  {
    id: 'proj-09',
    index: '10',
    title: 'News Headline Generator',
    tag: 'NLP',
    summary: "A natural-language generation project that creates a short headline from the body of a news article.",
    detail:
      'The model learns the relationship between article text and its headline, then generates a candidate headline for a new article. It is packaged in a Gradio interface on Hugging Face Spaces, making the NLP experiment accessible as a small interactive demo.',
    metrics: [
      { label: 'Status', value: 'Shipped' },
      { label: 'Stack', value: 'Transformers · Gradio' },
      { label: 'Core capability', value: 'Article-to-headline generation' },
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
    summary: 'A browser-based minesweeper game that pairs familiar deduction gameplay with a retro visual treatment and saved personal scores.',
    detail:
      'BlastGrid implements the core puzzle loop, including mine placement, adjacent-cell clues, reveal and flag interactions, a timer, and multiple difficulty settings. Firebase authentication and Firestore are used to retain personal bests for signed-in players.',
    metrics: [
      { label: 'Status', value: 'Shipped' },
      { label: 'Stack', value: 'JavaScript · Firebase' },
      { label: 'Core capability', value: 'Saved personal bests' },
    ],
    stack: ['JavaScript', 'HTML', 'CSS', 'Firebase Auth & Firestore'],
    github: 'https://github.com/KrishGupta-12/BlastGrid',
    demo: 'https://blast-grid.vercel.app/',
    imageKey: 'projBlastgrid',
  },
];

export const stats = [
  { label: 'Projects', value: '11' },
  { label: 'Registrations across events', value: '5,000+' },
  { label: 'Sports activities', value: '30+' },
  { label: 'Technical write-up', value: '1' },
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
