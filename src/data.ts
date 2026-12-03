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
    summary: 'Uses AI to analyze and predict trends in the stock market.',
    detail:
      'An LSTM network trained on historical stock data after extensive preprocessing and feature engineering, aimed at finding directional patterns in notoriously volatile financial data.',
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
    index: '02',
    title: 'YaatraSetu',
    tag: 'Web · Generative AI',
    summary:
      'A travel booking platform inspired by IRCTC, redesigned with a minimalist interface and AI-driven features.',
    detail:
      'Built a full-stack app on Next.js, Firebase and Tailwind CSS with AI-based waitlist prediction, Tatkal automation with pre-saved passenger details, live food ordering tied to train running status, and an AI journey planner powered by Gemini.',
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
    index: '03',
    title: 'KrishiSetu',
    tag: 'Web · AgriTech',
    summary: 'A digital marketplace connecting farmers directly with buyers for fair, transparent trade.',
    detail:
      'Integrated role-based authentication, farmer verification workflows, an AI-powered crop advisory ("Crop Doctor"), community forums, trust scores, and a transparent order/invoice system with fee breakdowns.',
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
    summary: 'A community-driven platform for renewable energy trading, awareness and collaboration.',
    detail:
      'Smart dashboards for energy producers and consumers, AI-driven usage insights, and peer-to-peer renewable energy trading with secure payment flows.',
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
    index: '05',
    title: 'JanSetu',
    tag: 'Web · Civic Tech',
    summary: 'A citizen engagement platform to report civic issues, monitor resolutions, and get real-time city alerts.',
    detail:
      'Geolocation-enabled issue reporting, real-time status updates, AI-driven issue categorization, disaster/alert notifications, and role-based access for citizens, municipal workers and admins.',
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
    id: 'proj-05',
    index: '06',
    title: 'Placement Portal V2',
    tag: 'Full-stack · Career Tech',
    summary: 'A centralized placement management platform designed to streamline student placement workflows.',
    detail: 'A major full-stack project with a dedicated student-facing portal and authentication flow. The platform brings placement-related access and workflows into one interface, with a live deployment and source repository for review.',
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
    id: 'proj-deckify',
    index: '07',
    title: 'Deckify - AI PPT Generator',
    tag: 'Generative AI · Productivity',
    summary: 'An AI-powered presentation generator that turns a simple prompt into a structured slide deck.',
    detail: 'An LLM-driven content generation pipeline behind a Next.js interface, designed to reduce the time spent outlining and assembling presentation decks.',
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
    id: 'proj-06',
    index: '08',
    title: 'LLM Agent',
    tag: 'Agents · LLM',
    summary: 'A browser-based agent with multi-tool reasoning capabilities built on top of LLMs.',
    detail:
      'A LangChain-style reasoning loop lets the LLM select tools (like web search) based on the query to formulate a comprehensive answer, handling multi-step questions a base LLM alone could not.',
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
    id: 'proj-08',
    index: '09',
    title: 'Data Analyst Agent',
    tag: 'Data Science · Agents',
    summary: 'An intelligent agent that performs data analysis tasks autonomously.',
    detail:
      'Ingests raw data, runs exploratory data analysis, generates visualizations, and summarizes key insights automatically. Automates the initial stages of a typical analysis workflow.',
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
    id: 'proj-09',
    index: '10',
    title: 'News Headline Generator',
    tag: 'NLP',
    summary: "An AI model that generates compelling headlines for news articles from the article's content.",
    detail:
      'A fine-tuned transformer model trained on news articles and their headlines, deployed on Hugging Face Spaces with a Gradio interface. A practical end-to-end NLP text-generation application.',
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
    summary: 'A modern take on the classic Minesweeper puzzle, with a retro aesthetic and web-based leaderboards.',
    detail:
      'Interactive grid logic, bomb detection, number-based deduction, a timer, four difficulty levels, and Firebase-backed personal best scores for logged-in users.',
    metrics: [
      { label: 'Status', value: 'Shipped' },
      { label: 'Stack', value: 'JavaScript · Firebase' },
      { label: 'Impact', value: 'Personalized best scores & leaderboards' },
    ],
    stack: ['JavaScript', 'HTML', 'CSS', 'Firebase Auth & Firestore'],
    github: 'https://github.com/KrishGupta-12/BlastGrid',
    demo: 'https://blast-grid.vercel.app/',
    imageKey: 'projBlastgrid',
  },
];

export const stats = [
  { label: 'Projects', value: '20+' },
  { label: 'Community Impact', value: '5000+' },
  { label: 'Events Led', value: '30+' },
  { label: 'Research Works', value: '2' },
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
      "Organized Saavan '26, coordinating 9 online sports and esports events across registrations, operations, logistics, and cross-functional teams",
      'Coordinated execution across events with 6,500+ participant registrations spanning multiple sports and esports formats',
      'Managed end-to-end operational workflows including registration systems, event SOPs, participant support, and dashboards',
    ],
  },
  {
    organization: 'Sportify · IIT Madras BS Degree Program',
    role: 'Deputy Secretary',
    duration: 'Oct 2025 to May 2026',
    description:
      'Led operations of the official Sports Society of the IIT Madras BS Degree Programme, coordinating 7 functional departments.',
    achievements: [
      'Directed planning and execution of 30+ online and offline events, including Paradox 2026 and Rashtriya Khel Mahotsav, serving 5,000+ participant registrations',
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
      'Coordinated regional operations for the Chandigarh Region, conducting 25+ community events with average participation of 500+ students and 3 meetups averaging 40+ students.',
    achievements: [
      "Co-founded Aryavarta Sangam and contributed to the Voices of Power series with 5,000+ attendees",
      'Facilitated feedback sessions and grievance redressals, reducing communication delays with central teams by 30%',
    ],
  },
  {
    organization: 'Paradox 2025',
    role: 'Event Head, Kampus Run',
    duration: 'Apr 2025 to Jun 2025',
    description: 'Managed large-scale event planning and execution for college fest activities.',
    achievements: [
      'Successfully organized event for 1200+ participants',
      'Reduced planning time by 30% through process optimization',
      'Led team of 20+ volunteers across multiple departments',
    ],
  },
  {
    organization: 'Devabhasha',
    role: 'Managing Editor',
    duration: 'Sep 2023 to Apr 2025',
    description: "Led editorial operations and content strategy for 'Saṃskṛta Makarandah', the Sanskrit publication.",
    achievements: [
      'Coordinated writers and reviewers to ensure quality',
      'Increased publication readership by 60%',
      'Streamlined editorial workflow, reducing production time by 25%',
    ],
  },
  {
    organization: 'The Sportify Society, IIT Madras',
    role: 'Head of Research & Publications',
    duration: 'Jun 2024 to Oct 2024',
    description: 'Led content development for newsletters and magazines featuring sports news and analytics.',
    achievements: [
      'Published 12+ research articles on sports analytics',
      'Established research collaboration with 5+ institutions',
      'Developed data-driven insights improving platform engagement by 45%',
    ],
  },
  {
    organization: 'Student Placement Council',
    role: 'Volunteer, Outreach Team',
    duration: 'Aug 2024 to Jan 2025',
    description: 'Connected with industry professionals and supported placement initiatives for students.',
    achievements: [
      'Facilitated connections with 50+ industry professionals',
      'Improved placement success rate by 15%',
      'Organized career development workshops for 200+ students',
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
