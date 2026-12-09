export type WorkStream = {
  id: string;
  number: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  short: string;
  intro: string;
  note: string;
  projectIds: string[];
  tone: 'blue' | 'orange' | 'green' | 'violet' | 'ink';
};

export const streams: WorkStream[] = [
  {
    id: 'products', number: '01', title: 'Software & products', seoTitle: 'Software Projects | Krish Gupta', seoDescription: 'Websites, dashboards and internal tools built by Krish Gupta, a Data Science student at IIT Madras.', short: 'Websites and tools people can use',
    intro: 'Websites, dashboards and internal tools designed around real needs, clear workflows and the people using them.',
    note: 'PRODUCT DEVELOPMENT / WEB SYSTEMS', projectIds: ['proj-sportify', 'proj-sports-oms', 'proj-05', 'proj-finwise', 'proj-quiz-master', 'proj-deckify'], tone: 'blue',
  },
  {
    id: 'intelligence', number: '02', title: 'Language & data tools', seoTitle: 'Document and Data Tools | Krish Gupta', seoDescription: 'Document, text and data tools built by Krish Gupta, a Data Science student at IIT Madras.', short: 'Making information easier to use',
    intro: 'Tools for working with documents, text and data. Each project starts with a specific task and a clear way to judge whether it works.',
    note: 'DOCUMENT TOOLS / PREDICTIVE MODELS', projectIds: ['proj-documind', 'proj-06', 'proj-08', 'proj-01', 'proj-02', 'proj-deckify', 'proj-09'], tone: 'orange',
  },
  {
    id: 'data', number: '03', title: 'Data & research', seoTitle: 'Data Analysis and Research | Krish Gupta', seoDescription: 'Data dashboards and research projects by Krish Gupta, a Data Science student at IIT Madras.', short: 'Look closely before drawing conclusions',
    intro: 'Dashboards and experiments that turn raw information into useful analysis and clearer decisions.',
    note: 'DATA ANALYSIS / RESEARCH', projectIds: ['proj-nifty-trend-analyzer', 'proj-07', 'proj-08', 'proj-finwise', 'proj-09'], tone: 'green',
  },
  {
    id: 'operations', number: '04', title: 'Sports & operations', seoTitle: 'Sports Operations Projects | Krish Gupta', seoDescription: 'Sports event tools and operations projects by Krish Gupta, a Data Science student at IIT Madras.', short: 'Making complex events run smoothly',
    intro: 'Tools and processes shaped by planning events, coordinating teams and supporting student communities.',
    note: 'EVENT OPERATIONS / COMMUNITY WORK', projectIds: ['proj-sportify', 'proj-sports-oms', 'proj-05'], tone: 'violet',
  },
  {
    id: 'experiments', number: '05', title: 'Prototypes & side projects', seoTitle: 'Side Projects and Experiments | Krish Gupta', seoDescription: 'Hackathon builds, games and side projects by Krish Gupta, a Data Science student at IIT Madras.', short: 'Small ideas, built and tested',
    intro: 'Hackathon builds, games and smaller projects where I tried a different approach or explored a new problem.',
    note: 'PROTOTYPES / SIDE PROJECTS', projectIds: ['proj-01', 'proj-02', 'proj-03', 'proj-04', 'proj-10'], tone: 'ink',
  },
];
