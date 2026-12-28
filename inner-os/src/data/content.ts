export const profile = {
  name: 'Jevan Bhatti',
  roles: ['Data Scientist', 'Software Engineer'],
  title: 'Software Engineer',
  showcaseYear: "Portfolio '26",
  location: 'Vancouver, BC, Canada',
  email: 'gurjevanbhatti@gmail.com',
  github: 'https://github.com/gurjevanbhatti',
  linkedin: 'https://www.linkedin.com/in/gurjevan-kaur-bhatti-35b42a185',
}

// The About page, laid out like a short personal essay (after Henry Heffernan's):
// a welcome, then sections of text with a captioned figure set into each.
export const about = {
  // "About me" reads as one story: text, a full-width photo, then more text
  story: {
    before: [
      "Growing up, school was hard for me. I needed extra help in elementary school, and for a long time I believed I just wasn't good at it. That changed when I saw how easy numbers could be. It wasn't about memorizing; it was about practicing until you could recognize the patterns, and that turned out to be exactly what I was good at. That helped me make the honor roll every semester for four years of high school and win over 30 awards.",
      "My whole family works in healthcare, so I started in neuroscience at SFU. But it felt like a choice that wasn't mine, so after my first year I chose to be undeclared, without knowing what came next. Then I took a data science course, and everything changed.",
    ],
    // photos between the paragraphs; add more (e.g. a teen photo) and they sit side by side
    photos: [
      { src: '/inner-os/photos/about-surgeon.jpg', alt: 'Young Jevan dressed up as a doctor in a gown and cap, hugging her little brother', caption: 'My mom dressing me up as a doctor.', position: '38% 25%' },
    ],
    after: [
      "What I loved most was how versatile it is. Data science is math, statistics, computer science and business all at once, and I loved every step: cleaning messy data, finding the patterns, building the model, and engineering the software that puts it in people's hands. It felt like a combination of all my strengths, and a choice that felt right.",
      "It came naturally to me, and I went on to win multiple competitions, not because I was the smartest person in the room, but because I enjoyed it. Along the way, I built projects I really care about, like SPEAR, a machine learning pipeline that detects epileptic seizures from EEG signals, and RED SEA, a full-stack web app that finds safer evacuation routes for refugees in Palestine. That led me to work with Amazon and Meta, where I built everything from serverless systems handling 330,000 requests a second to production infrastructure with real-time monitoring alongside Meta engineers. What I'm bringing to my work, and to my Master's at Georgia Tech, is a drive to use data and software to help people when it matters most.",
    ],
  },
  // a wide photo that closes out the story
  closingPhoto: {
    src: '/inner-os/photos/about-devfest.jpg',
    alt: 'Large group photo of attendees at DevFest 2025',
    caption: "Invited to Google's DevFest 2025 to take part in hands-on workshops.",
  },
}

// One-liners for the home page, newest first.
export const highlights = [
  { logo: '/inner-os/sf/logo-gt.png', year: "'27", text: 'Incoming MSc Data Science', org: 'Georgia Tech' },
  { logo: '/inner-os/sf/logo-sfu.png', year: "'26", text: 'BSc Data Science', org: 'Simon Fraser University' },
  { logo: '/inner-os/logos/meta.svg', year: "'25", text: 'Production Engineering Fellow', org: 'Meta × MLH' },
  { logo: '/inner-os/logos/amazon.svg', year: "'24", text: 'Student Software Developer', org: 'Amazon (SFU × AWS)' },
  { logo: '/inner-os/logos/trophy.svg', year: "'24", text: "2nd Place @ cmd-f, Canada's largest women's hackathon" },
]

// Shown beside the highlights. shape 'tall' spans two rows, 'wide' spans both columns.
export const photos = [
  { src: '/inner-os/photos/home-portrait.jpg', alt: 'Jevan Bhatti', shape: 'tall' },
  { src: '/inner-os/photos/home-campus.jpg', alt: 'Ivy-covered university building at sunset', position: '50% 45%' },
  { src: '/inner-os/photos/home-convocation.jpg', alt: 'Rows of graduates in caps and gowns at SFU convocation', position: '50% 52%' },
  { src: '/inner-os/photos/home-hackathon.jpg', alt: 'Group photo of hackathon participants in a lecture hall', shape: 'wide', position: '50% 62%' },
]

export const education = [
  {
    school: 'Georgia Institute of Technology',
    location: 'Atlanta, GA',
    degree: "Master's Degree, Data Science",
    date: 'Incoming 2027',
    link: 'https://www.gatech.edu/',
    logo: '/inner-os/sf/logo-gt.png',
    awards: [] as string[],
    activities: [] as string[],
  },
  {
    school: 'Simon Fraser University',
    location: 'Vancouver, BC',
    degree: 'Bachelor of Science - BS, Data Science',
    date: '2022 - 2026',
    link: 'https://www.sfu.ca/',
    logo: '/inner-os/sf/logo-sfu.png',
    awards: ['Undergraduate Award for Women in Faculty of Science (2025)'],
    activities: ['Women in Computer Science (WiCS)', 'Girls Who Code (GWC)'],
  },
]

export const skills = {
  Languages: ['Python', 'R', 'C', 'C++', 'JavaScript', 'HTML', 'CSS', 'Java', 'TypeScript'],
  'Frameworks / Libraries': [
    'Spring Boot',
    'React',
    'Node.js',
    'Express',
    'TensorFlow',
    'NumPy',
    'Pandas',
    'PyTorch',
  ],
  'Tools / Databases': [
    'AWS',
    'Azure',
    'SQL',
    'MongoDB',
    'Docker',
    'Postman',
    'CI/CD',
    'Git',
    'GitHub',
  ],
}

// Logo for each skill (in public/skills); anything missing shows without one.
export const skillIcons: Record<string, string> = {
  Python: 'python', R: 'r', C: 'c', 'C++': 'cplusplus', JavaScript: 'javascript', HTML: 'html5',
  CSS: 'css3', Java: 'java', TypeScript: 'typescript', 'Spring Boot': 'spring', React: 'react',
  'Node.js': 'nodejs', Express: 'express', TensorFlow: 'tensorflow', NumPy: 'numpy', Pandas: 'pandas',
  PyTorch: 'pytorch', AWS: 'amazonwebservices', Azure: 'azure', SQL: 'sql', MongoDB: 'mongodb',
  Docker: 'docker', Postman: 'postman', 'CI/CD': 'githubactions', Git: 'git', GitHub: 'github',
}

export const experience = [
  {
    company: 'Meta | Major League Hacking',
    link: 'https://mlh.io/',
    logo: '/inner-os/logos/meta.svg',
    role: 'Production Engineer',
    date: 'September 2025 - December 2025',
    bullets: [
      'Achieved 90% code coverage across the open-source repository by authoring 20+ unit and integration tests, optimizing database queries to execute in under 2 milliseconds.',
      'Collaborated with Meta Engineers in an Agile environment to integrate Prometheus and Grafana, establishing real-time system visualization and container monitoring for the deployment environment.',
    ],
    tech: ['Flask', 'MySQL', 'Docker', 'CI/CD', 'Grafana'],
  },
  {
    company: 'Simon Fraser University (SFU)',
    link: 'https://www.sfu.ca/',
    logo: '/inner-os/sf/logo-sfu.png',
    role: 'Software Engineer Intern',
    date: 'May 2025 - Aug 2025',
    bullets: [
      "Led early-stage modernization of Peru's dairy traceability infrastructure by architecting a full-stack digital quality management platform (React, TypeScript, Express, PostgreSQL) within a national dairy market serving ~24M consumers.",
      'Automated manual reconciliation, lab reporting, and supplier performance tracking workflows across operations and QA teams, driving up to 30% operational efficiency improvement and modeling up to ~$100K in annualized labor cost savings.',
    ],
    tech: ['React', 'TypeScript', 'Express', 'PostgreSQL'],
  },
  {
    company: 'Simon Fraser University (SFU)',
    link: 'https://www.sfu.ca/',
    logo: '/inner-os/sf/logo-sfu.png',
    role: 'Data Analyst Intern',
    date: 'May 2025 - Aug 2025',
    bullets: [
      'Collaborated with Professor Jason Ho, PhD (UBC) to analyze enrollment trends across 200+ course sections, improving course scheduling for ~5,000+ current and future Beedie undergraduate students.',
      'Built interactive Power BI dashboards to visualize fill rates, waitlists, and cancellation patterns, enabling leadership to identify 45% summer under-enrollment and 30% spring over-capacity, guiding resource reallocation decisions.',
    ],
    tech: ['SQL', 'Power BI'],
  },
  {
    company: 'Amazon - SFU x AWS Collaboration',
    link: 'https://www.amazon.com/',
    logo: '/inner-os/logos/amazon.svg',
    role: 'Student Software Developer',
    date: 'May 2024 - September 2024',
    bullets: [
      'Developed a Spring Boot service in collaboration with the AWS Solution Architect Team, optimizing cross-region performance and reducing infrastructure latency by up to 85%.',
      'Designed and implemented a serverless, distributed architecture by deploying Lambdas across 30+ AWS regions using CDK, efficiently managing up to 330,000 client requests per second while ensuring performance and availability.',
    ],
    tech: ['Spring Boot', 'AWS Lambda', 'CDK', 'Bedrock', 'DynamoDB'],
  },
]

// The featured project comes first, then 1st-place wins, then the rest (newest first).
export const projects = [
  {
    name: 'RED SEA',
    featured: true,
    subtitle: '2nd place winner, 2024 cmd-f hackathon',
    date: 'April 2024',
    badge: { src: '/inner-os/badges/second.png', alt: '2nd place' },
    tech: ['Python', 'JavaScript', 'HTML', 'CSS', 'PostgreSQL', 'Node.js', 'Mapbox API'],
    media: { kind: 'youtube', id: 'LY2TVymYyNM', title: 'RED SEA demo video' },
    bullets: [
      "Built an AI-powered web app that finds the safest evacuation routes for refugees fleeing war in Palestine, using 15,000 records of conflict and geospatial data, and took 2nd place out of 300+ participants at Canada's largest women's hackathon.",
    ],
  },
  {
    name: 'Brick Kiln Detection',
    subtitle: "1st place winner, SFU master's ML competition",
    date: 'December 2025',
    badge: { src: '/inner-os/badges/first.png', alt: '1st place' },
    tech: ['Python', 'PyTorch', 'EfficientNetV2', 'ResNet-50', 'scikit-learn'],
    media: {
      kind: 'image',
      src: '/inner-os/photos/project-kilns.jpg',
      alt: 'Two satellite photos side by side: a zigzag brick kiln and a fixed-chimney brick kiln',
      caption: 'Left: a cleaner zigzag kiln. Right: a polluting fixed-chimney kiln.',
    },
    bullets: [
      'Won 1st place at 99.95% AUC, classifying polluting vs. cleaner brick kilns across 1,617 Bangladesh satellite images. I led feature engineering (normalization, 384px high-resolution inputs, heavy augmentation, class-balanced sampling) that lifted our score from 56.9% to 97.8% AUC, feeding a 5-fold EfficientNetV2-S ensemble.',
    ],
  },
  {
    name: 'Esports Match Prediction',
    subtitle: "1st place winner, SFU master's ML competition",
    date: 'November 2025',
    badge: { src: '/inner-os/badges/first.png', alt: '1st place' },
    tech: ['R', 'glmnet', 'XGBoost', 'Random Forest', 'dplyr'],
    media: {
      kind: 'image',
      src: '/inner-os/photos/project-esports.png',
      alt: 'Dot plot of validation AUC for 9 models predicting match winners: ridge is best at 0.715, well above the 0.5 coin-flip baseline',
      caption: 'Predicting winners before the game starts.',
    },
    bullets: [
      'Won 1st place forecasting 2023 pro League of Legends matches (winner, kills and game length) from 41,333 games. I engineered pre-game features like Elo ratings and rolling player, team and league stats, and benchmarked 9 models to set our winner-prediction baseline at 0.715 AUC.',
    ],
  },
  {
    name: 'SPEAR',
    subtitle: 'Seizure Prediction via EEG Analysis and Recognition',
    date: 'November 2025',
    tech: ['Python', 'scikit-learn', 'TensorFlow', 'Pandas', 'NumPy', 'Flask'],
    media: { kind: 'video', src: '/inner-os/videos/spear-demo.mp4', title: 'SPEAR demo video' },
    bullets: [
      'Built a machine learning pipeline that compared six models on 11,500 EEG recordings to detect epileptic seizures, where our Random Forest reached 97% accuracy (0.997 ROC AUC), served through a Flask web app for live predictions.',
    ],
  },
  {
    name: 'Instagram Creators Platform',
    subtitle: 'Engagement analytics for Meta Digital Creators',
    date: 'February 2024',
    tech: ['Python', 'SQL', 'Pandas', 'NumPy', 'PostgreSQL', 'GitHub'],
    media: {
      kind: 'image',
      src: '/inner-os/photos/project-ig-features.png',
      alt: 'Bar chart of random forest feature importance: shares per view is highest, then comments, likes and saves per view',
      caption: 'Shares predict views best.',
    },
    bullets: [
      'Analyzed 50M+ views across 1M+ posts with Meta Digital Creators to find what drives high-performing content, building a data system that handles 5K+ daily interactions and cut manual analysis time by 40%.',
    ],
  },
]
