export const profile = {
  name: 'Sehrish Azmat',
  role: 'Computer Science Student · Full-Stack & AI Developer',
  tagline: 'From thought to action — building reality from ideas.',
  intro:
    'I build full-stack and desktop software that people use for real work: finance tools, campus management systems and offline record keeping. I like turning messy spreadsheets and manual processes into clear, tested applications.',
  email: 'gorayaumer79@gmail.com',
  linkedin: 'https://linkedin.com/in/sehrish322',
  github: 'https://github.com/SehrishAzmat',
  cv: 'Sehrish-Azmat-CV.pdf',
}

export const about = [
  'I am a seventh-semester BS Computer Science student at the University of Gujrat with two software internships, at Webbuggs and Labverse. My work covers the whole stack: database design and migrations, REST APIs, web and mobile front ends, and Windows desktop apps with installers.',
  'I care about software that holds up: automated tests, clear documentation, safe data migrations and backups. My interests include web development, software engineering and applied AI.',
]

export type Experience = {
  role: string
  org: string
  period: string
  points: string[]
}

export const experience: Experience[] = [
  {
    role: 'Software Engineering Intern',
    org: 'Webbuggs',
    period: 'Oct 2026 – Present',
    points: [
      'Building Account Manager, a multi-user personal finance platform, with a Django REST Framework + PostgreSQL API and a React + TypeScript front end.',
      'Implemented authentication (registration, email verification, password recovery), workspaces, accounts, transactions, transfers, loans and a tax tracker against a versioned API contract.',
      'Worked with Docker Compose, GitHub Actions CI and Playwright end-to-end tests, under the supervision of Zeeshan Rafiq.',
    ],
  },
  {
    role: 'Backend & Database Lead — Final Year Project',
    org: 'University of Gujrat — P&D Department',
    period: 'In progress',
    points: [
      'Leading database design and backend for the Planning & Development department\u2019s infrastructure management system with a Flutter app and a Node.js / Express / MySQL backend.',
      'Delivered modules phase by phase: shared infrastructure, religious sites and halls, guest house, faculty residences and commercial facilities, each with migrations, API contracts and tests.',
    ],
  },
  {
    role: 'Frontend Developer Intern',
    org: 'Labverse',
    period: 'Jul – Oct 2025',
    points: [
      'Turned UI/UX wireframes into responsive, cross-browser code using React.js, JavaScript, HTML5 and CSS3.',
      'Contributed to the Labverse Admin Panel: improved user experience and fixed front-end integration issues.',
      'Collaborated in a software team using Git for version control and code review.',
    ],
  },
]

export const leadership = [
  {
    title: 'General Secretary',
    org: 'JavaEE Workshop → Hayatian Computing Alumni',
    detail:
      'Coordinated between domain leads, the council and senior hierarchy for a department workshop led by the HOD, later extended into the Hayatian Computing Alumni community. Supported domain secretaries and handed the role over to juniors.',
  },
  {
    title: 'Aspire Leaders Program',
    org: 'Aspire Institute · Nov 2024',
    detail: '30 hours of coursework, all stages completed.',
  },
]

export type Project = {
  name: string
  summary: string
  context: string
  highlights: string[]
  stack: string[]
  visibility: 'public' | 'private'
  link?: string
  note?: string
}

export const projects: Project[] = [
  {
    name: 'Account Manager',
    summary: 'Multi-user personal finance platform with workspaces, ledgers, loans and a tax tracker.',
    context: 'Webbuggs internship',
    highlights: [
      'Session auth with CSRF protection, signed expiring tokens and rate limiting',
      'Accounts, categories, transactions, transfers, remittances, loans and monthly summaries',
      'OpenAPI contract with decimal-string money rules and standard error envelopes',
      'Dockerised PostgreSQL, GitHub Actions CI, Playwright end-to-end tests',
    ],
    stack: ['Django REST', 'PostgreSQL', 'React', 'TypeScript', 'Vite', 'Docker'],
    visibility: 'private',
    note: 'Company project, hosted on my supervisor\u2019s GitHub account',
  },
  {
    name: 'P&D Management System',
    summary: 'Campus infrastructure platform for the University of Gujrat\u2019s Planning & Development department.',
    context: 'Final Year Project',
    highlights: [
      'Facilities, buildings, floors and rooms with hostels, halls, guest house and residences',
      'Residence allotments with readiness rules and a commercial facilities module',
      'Role-based access (Director, staff, viewer), Excel and PDF export, building photos',
      'Versioned MySQL migrations and documented API contracts for every module',
    ],
    stack: ['Flutter', 'Dart', 'Node.js', 'Express', 'MySQL', 'Firebase Auth'],
    visibility: 'private',
    note: 'University project, private repository',
  },
  {
    name: 'Easy Accounts',
    summary: 'Offline Windows app that tracks rent and tax for UOG Estate Care & Maintenance.',
    context: 'University client project',
    highlights: [
      'Imports the existing Excel workbooks with reconciliation, sign-off and undo',
      'Payment allocation across years, dashboard and reports with Export to Excel',
      'Automatic checksummed backups and a backup before every database migration',
      '181 automated tests and a one-click Windows installer (PyInstaller + Inno Setup)',
    ],
    stack: ['Python', 'PySide6', 'SQLite', 'SQLAlchemy', 'pytest'],
    visibility: 'private',
    note: 'Client project, private repository',
  },
  {
    name: 'Mental Health AI',
    summary: 'AI mood tracker that reads how you feel from text and voice using NLP transformer models.',
    context: 'Personal project',
    highlights: [
      'Emotion classification with HuggingFace transformer models',
      'Voice input, mood history, Plotly trend charts and PDF export',
      'Gemini-powered chat with a multi-model fallback chain',
    ],
    stack: ['Python', 'FastAPI', 'PyQt5', 'SQLite', 'HuggingFace', 'Gemini'],
    visibility: 'public',
    link: 'https://github.com/SehrishAzmat/mental_health_ai',
  },
]

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'Java', 'C++', 'JavaScript', 'TypeScript', 'Dart', 'SQL'] },
  { group: 'Frontend & Mobile', items: ['React', 'HTML5', 'CSS3', 'Flutter', 'PyQt5 / PySide6'] },
  { group: 'Backend', items: ['Django', 'Django REST', 'FastAPI', 'Node.js / Express', 'REST APIs'] },
  { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'SQLite', 'Schema design & migrations'] },
  { group: 'AI & Tools', items: ['HuggingFace', 'Gemini API', 'Git / GitHub', 'Firebase', 'Docker', 'GitHub Actions', 'Automated testing'] },
]

export const education = {
  degree: 'BS Computer Science',
  school: 'University of Gujrat',
  status: '2023 – 2027 · 7th semester',
}
