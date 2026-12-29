
export interface StoryPhoto {
  src: string
  alt: string
  caption: string
  position?: string
}

export interface Experience {
  role: string
  company: string
  logo: string
  link?: string
  date: string
  bullets: string[]
  tech: string[]
}

export type ProjectMedia =
  | { kind: 'image'; src: string; alt: string; caption?: string }
  | { kind: 'video'; src: string; title: string }
  | { kind: 'youtube'; id: string; title: string }

export interface PortfolioProject {
  name: string
  featured?: boolean
  subtitle: string
  date: string
  tech: string[]
  media: ProjectMedia
  bullets: string[]
  repo?: string
  store?: string
  publication?: string
  badge?: { src: string; alt: string }
}

export const profile = {
  name: 'Kasmya Bhatia',
  roles: [
    'Software Developer',
    'AI/ML',
    'Cybersecurity',
    'Web Development',
  ],
  title: 'Software Developer | AI/ML, Cybersecurity & Web',
  showcaseYear: "Portfolio '27",
  location: 'India',
  email: 'kasmyabhatia@gmail.com',
  github: 'https://github.com/kasmya',
  linkedin: 'https://www.linkedin.com/in/kasmya',
  leetcode: 'https://leetcode.com/u/kasmya/',
  medium: '',
}

export const about: {
  story: {
    before: string[]
    photos: StoryPhoto[]
    after: string[]
  }
  closingPhoto: StoryPhoto
} = {
  story: {
    before: [
      "I'm Kasmya Bhatia, a Computer Science and Engineering student specialising in Artificial Intelligence and Machine Learning. My interests span software engineering, intelligent systems, cybersecurity and web technologies.",

      "I enjoy approaching technology from different perspectives: understanding complex problems, exploring possible solutions and turning ideas into functional applications. My work brings together programming, analytical thinking, experimentation and practical development.",

      "Beyond building software, I'm interested in research, technical communication and the wider technology community. I enjoy contributing to collaborative initiatives, participating in student communities and helping bring technical events and activities to life.",
    ],
    photos: [],
    after: [
      "Research and writing are an ongoing part of my learning journey. I've contributed to four research papers and enjoy exploring technical subjects, communicating ideas and learning from work beyond my immediate areas of expertise.",

      "Outside technology, I enjoy running, swimming and cycling, alongside creative interests such as playing the ukulele and sketching. I'm multilingual, communicate in English and Hindi, and actively work on improving my French.",

      "I'm curious by nature and enjoy moving between disciplines, learning unfamiliar concepts and developing ideas through hands-on work. I see every project, collaboration and new experience as an opportunity to grow.",
    ],
  },
  closingPhoto: {
    src: '/inner-os/avatar-placeholder.svg',
    alt: 'Kasmya Bhatia',
    caption: 'Kasmya Bhatia',
  },
}

export const highlights = [
  {
    logo: '/inner-os/logos/trophy.svg',
    year: 'B.Tech',
    text: 'Student Excellence Award · Two-time recipient',
    org: 'Manipal University Jaipur',
  },
  {
    logo: '/inner-os/logos/trophy.svg',
    year: '10.00/10',
    text: 'Perfect semester academic score',
    org: 'B.Tech · Manipal University Jaipur',
  },
  {
    logo: '/inner-os/logos/trophy.svg',
    year: '2 Wins',
    text: 'Front-end development hackathon wins',
    org: 'Student technology competitions',
  },
  {
    logo: '/inner-os/logos/trophy.svg',
    year: 'Research',
    text: 'Best Research Poster Presentation',
    org: 'EcoBudget',
  },
]

export const achievements = [
  {
    title: 'Student Excellence Award',
    description:
      'Recognised twice by Manipal University Jaipur during the B.Tech programme.',
    category: 'Academic Recognition',
  },
  {
    title: 'Perfect Semester Score',
    description:
      'Achieved a perfect 10.00/10 semester GPA during undergraduate studies.',
    category: 'Academic Achievement',
  },
  {
    title: 'Front-end Development Hackathons',
    description:
      'Won two front-end development hackathons, demonstrating interface development, implementation and collaborative problem-solving.',
    category: 'Technical Competitions',
  },
  {
    title: 'Research Poster Presentation',
    description:
      'Won a research poster presentation competition for EcoBudget, a sustainability-focused project.',
    category: 'Research Recognition',
  },
]

export const photos: StoryPhoto[] = []

export const education = [
  {
    school: 'Manipal University Jaipur',
    location: 'Jaipur, India',
    degree: 'B.Tech, Computer Science & Engineering (AI/ML)',
    date: '2023 - 2027',
    link: 'https://jaipur.manipal.edu/',
    logo: '/inner-os/avatar-placeholder.svg',
    awards: [
      'Student Excellence Award · Two-time recipient',
    ],
    activities: [
      'Student communities',
      'Technical events and collaborative initiatives',
      'Research and technical activities',
    ],
  },
]

export const skills = {
  'Programming & Development': [
    'Python',
    'C',
    'C++',
    'JavaScript',
    'TypeScript',
    'SQL',
  ],
  'Web & Application Engineering': [
    'React',
    'Node.js',
    'Express',
    'FastAPI',
    'REST APIs',
  ],
  'AI & Data': [
    'Machine Learning',
    'scikit-learn',
    'OpenCV',
    'Pandas',
    'NumPy',
    'Data Analysis',
  ],
  'Security & Engineering': [
    'Web Application Security',
    'API Security',
    'Vulnerability Analysis',
    'Git',
    'GitHub',
    'Docker',
  ],
  'Databases & Platforms': [
    'PostgreSQL',
    'MongoDB',
    'AWS',
    'Power BI',
  ],
}

export const skillIcons: Record<string, string> = {
  Python: 'python',
  C: 'c',
  'C++': 'cplusplus',
  JavaScript: 'javascript',
  TypeScript: 'typescript',
  SQL: 'sql',
  React: 'react',
  'Node.js': 'nodejs',
  Express: 'express',
  FastAPI: 'python',
  'scikit-learn': 'python',
  OpenCV: 'opencv',
  Pandas: 'pandas',
  NumPy: 'numpy',
  Docker: 'docker',
  Git: 'git',
  GitHub: 'github',
  MongoDB: 'mongodb',
}

export const experience: Experience[] = []

export const community = [
  {
    area: 'Student Communities',
    description:
      'Participating in student-led communities and initiatives that encourage technical learning, collaboration and peer engagement.',
  },
  {
    area: 'Technical Event Coordination',
    description:
      'Involvement in organising and coordinating technical events, bringing participants together and supporting collaborative activities.',
  },
  {
    area: 'Community & Collaboration',
    description:
      'Working with peers across different interests, contributing ideas and supporting initiatives that create opportunities for shared learning.',
  },
]

export const research = {
  title: 'Research & Technical Writing',
  introduction:
    'Research and technical communication are important parts of my development as an engineer. I enjoy investigating problems, exploring emerging technologies and communicating technical ideas.',
  paperCount: 4,
  description:
    'Contributed to four research papers across technical areas. Individual paper titles, publication details and links can be added to the research showcase.',
  interests: [
    'Artificial Intelligence and Machine Learning',
    'Cybersecurity and application security',
    'Software systems and emerging technologies',
  ],
}

export const languages = [
  {
    name: 'English',
    level: 'Fluent',
  },
  {
    name: 'Hindi',
    level: 'Fluent',
  },
  {
    name: 'French',
    level: 'Actively learning',
  },
]

export const interests = [
  {
    name: 'Running & Athletics',
    description:
      'Distance running and athletic competitions, with medals from school and college sporting events and participation in marathons.',
    icon: 'footprints',
  },
  {
    name: 'Swimming',
    description:
      'Enjoying swimming as a sport and a way to stay active.',
    icon: 'waves',
  },
  {
    name: 'Cycling',
    description:
      'Exploring cycling and staying active through sport.',
    icon: 'bike',
  },
  {
    name: 'Music',
    description:
      'Playing the ukulele and exploring music.',
    icon: 'music',
  },
  {
    name: 'Sketching',
    description:
      'Creative expression through drawing and visual art.',
    icon: 'pencil',
  },
]

export const projects: PortfolioProject[] = [
  {
    name: 'FedCL-NIDS',
    featured: true,
    subtitle:
      'Federated Closed-Loop Network Intrusion Detection with Automated YARA Rule Voting Consensus.',
    date: 'IEEE Xplore · 2026',
    tech: [
      'Python',
      'Federated Learning',
      'Random Forest',
      'XGBoost',
      'YARA',
      'CICIDS2017',
      'Cybersecurity',
    ],
    media: {
      kind: 'image',
      src: '/inner-os/photos/fedcl-nids-architecture.svg',
      alt: 'FedCL-NIDS federated intrusion detection architecture diagram',
    },
    bullets: [
      'Co-authored a privacy-preserving network intrusion detection framework using federated learning across heterogeneous network environments.',
      'Evaluated four simulated clients representing web, database, email and file-server environments using CICIDS2017.',
      'Integrated local anomaly detection with automated YARA rule generation for emerging threats.',
      'Introduced collaborative rule validation using Jaccard and Levenshtein similarity with a three-of-four client voting consensus.',
      'The complete system achieved an 80.52% F1 score in the reported experimental evaluation.',
    ],
    publication:
      'https://ieeexplore.ieee.org/document/11620194',
  },
  {
    name: 'EcoBudget',
    featured: true,
    subtitle:
      'Task-Sufficient Web Retrieval with Adaptive Stopping for Data-Efficient 5G Access.',
    date: '1st Place · Research Poster · IC5G 2026',
    tech: [
      'Python',
      'Machine Learning',
      'Web Retrieval',
      'Adaptive Stopping',
      'Energy Measurement',
      'Carbon Intensity',
    ],
    media: {
      kind: 'image',
      src: '/inner-os/photos/ecobudget-poster.JPG',
      alt: 'EcoBudget research poster presented at IC5G 2026',
      caption: 'EcoBudget research poster · IC5G 2026',
    },
    bullets: [
      'Co-developed a task-sufficient web retrieval framework that decomposes user questions into requirements and retrieves only the evidence needed to answer them.',
      'Improved question-decomposition accuracy from 49.6% to 89.2% and top-1 retrieval from 91.4% to 98.9%.',
      'Reduced data transferred by 72.9% while maintaining task success in the reported evaluation.',
      'Used adaptive stopping and energy-aware retrieval policies to reduce unnecessary retrieval and network activity.',
      'Won 1st Position in the Research Poster Presentation at the IC5G 2026 International Conference on 5G for Sustainable Development.',
    ],
    repo: 'https://github.com/kasmya/EcoBudget',
  },
  {
    name: 'AI Cosmetic Recommendation System',
    featured: true,
    subtitle:
      'A machine learning application for skincare recommendations and makeup shade matching.',
    date: 'Featured Project',
    tech: [
      'Python',
      'scikit-learn',
      'OpenCV',
      'FastAPI',
      'Pandas',
      'NumPy',
      'PostgreSQL',
    ],
    media: {
      kind: 'image',
      src: '/inner-os/photos/cosmetic-recommender-architecture.webp',
      alt: 'Illustrated workflow preview of the AI Cosmetic Recommendation System',
    },
    bullets: [
      'Built a skincare recommendation service using 8,600 reviews and 315 products, combining ingredient-based filtering and hybrid ranking.',
      'Implemented OpenCV skin-tone detection and foundation shade matching across 621 shades.',
      'The review sentiment model achieved an AUC of 0.956; application data is hosted on PostgreSQL via Render.',
    ],
    repo:
      'https://github.com/kasmya/AI-Cosmetic-Reccomendation-System',
  },
  {
    name: 'WebAudit',
    featured: true,
    subtitle:
      'A web development and security analysis tool delivered as a Chrome and Microsoft Edge browser extension.',
    date: 'Published · Microsoft Edge Add-ons',
    tech: [
      'JavaScript',
      'Manifest V3',
      'Browser APIs',
      'Web Security',
      'DOM Analysis',
      'Accessibility',
    ],
    media: {
      kind: 'image',
      src: '/inner-os/photos/webaudit-architecture.webp',
      alt: 'WebAudit browser-based website security analysis workflow',
    },
    bullets: [
      'Built a browser-based web development and security analysis tool that helps developers inspect websites directly from the browser.',
      'Checks security headers and Content Security Policy, Subresource Integrity, cookie attributes, mixed content and potentially risky script patterns.',
      'Produces a weighted 0–100 security score to help developers identify and prioritise potential issues.',
      'Published as a Manifest V3 extension on Microsoft Edge Add-ons; analysis runs locally in the browser.',
    ],
    repo: 'https://github.com/kasmya/WebAudit',
    store: 'https://lnkd.in/grURNtJF',
  },
  {
    name: 'KYRION',
    featured: true,
    subtitle:
      'AI-generated Python code auditing and configurable Trust Scoring.',
    date: 'IEEE Conference Submission · Under Review',
    tech: [
      'Python',
      'AST',
      'Static Analysis',
      'LLM Evaluation',
      'Code Security',
      'CLI',
    ],
    media: {
      kind: 'image',
      src: '/inner-os/photos/kyrion-architecture.webp',
      alt: 'KYRION code auditing pipeline and configurable Trust Score architecture',
    },
    bullets: [
      'Developed a framework to evaluate AI-generated Python code across hallucinated imports, instruction adherence and code quality.',
      'Uses AST-based analysis to identify unresolved or unused imports and inspect generated code.',
      'Combines instruction-adherence checks with static code-quality and security analysis.',
      'Aggregates evaluation dimensions into a configurable weighted Trust Score.',
      'Supports command-line reports in text, JSON and HTML formats, alongside a reproducible research evaluation pipeline.',
    ],
    repo: 'https://github.com/kasmya/KYRION',
  },
]
