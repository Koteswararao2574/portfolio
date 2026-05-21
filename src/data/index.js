/* =========================================================
   data/index.js  –  Single source of truth for all content
   ========================================================= */

/* ---------- NAVIGATION ---------- */
export const NAV_LINKS = [
  { label: 'About',       href: '#about' },
  { label: 'Skills',      href: '#skills' },
  { label: 'Projects',    href: '#projects' },
  { label: 'Experience',  href: '#experience' },
  { label: 'Education',   href: '#education' },
  { label: 'Contact',     href: '#contact' },
];

/* ---------- HERO – typing roles ---------- */
export const TYPED_ROLES = [
  'Java Developer',
  'Spring Boot Developer',
  'React Developer',
  'Full Stack Developer',
];

/* ---------- SKILLS ---------- */
export const SKILLS = {
  'Programming Languages': [
    { name: 'Java',        icon: '☕', pct: 85 },
    { name: 'JavaScript',  icon: '🟨', pct: 78 },
    { name: 'HTML',        icon: '🌐', pct: 90 },
    { name: 'CSS',         icon: '🎨', pct: 85 },
    { name: 'SQL',         icon: '🗄️',  pct: 80 },
    { name: 'React.js',    icon: '⚛️',  pct: 75 },
  ],
  'Frameworks & Backend': [
    { name: 'Spring Boot', icon: '🍃', pct: 72 },
    { name: 'REST APIs',   icon: '🔗', pct: 76 },
  ],
  'Databases & Tools': [
    { name: 'MySQL',       icon: '🐬', pct: 80 },
    { name: 'Git',         icon: '🔀', pct: 82 },
    { name: 'GitHub',      icon: '🐙', pct: 85 },
    { name: 'Postman',     icon: '📮', pct: 75 },
    { name: 'VS Code',     icon: '💙', pct: 90 },
    { name: 'Eclipse IDE', icon: '🟣', pct: 78 },
  ],
  'Core Concepts': [
    { name: 'OOP',                icon: '🏗️', pct: 88 },
    { name: 'Exception Handling', icon: '🛡️', pct: 85 },
    { name: 'DSA',                icon: '📊', pct: 75 },
    { name: 'SQL Queries',        icon: '🔍', pct: 82 },
    { name: 'SDLC',               icon: '🔄', pct: 78 },
  ],
};

/* ---------- PROJECTS ----------
   Replace `image` paths with your actual screenshot filenames placed
   inside  src/assets/projects/  (e.g. wikipedia.png, expense.png, finance.png)
   ------------------------------------------------------------------ */
export const PROJECTS = [
  {
    id: 'wikipedia',
    title: 'Wikipedia Search App',
    // ── Put your screenshot at src/assets/projects/wikipedia.png ──
    image: '/assets/projects/wikipedia.png',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    emoji: '🔎',
    description: [
      'Integrated Wikipedia REST APIs to fetch real-time article data',
      'Implemented keyboard shortcuts & structured result rendering',
      'Robust error handling and no-results fallback UX',
      'Optimised UI design improved task completion speed by 35 %',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'REST API'],
    github: 'https://github.com/Koteswararao2574/Wikipedia-Search-App',
    demo: 'https://wikipedia-search-app-five.vercel.app/',
  },
  {
    id: 'expense',
    title: 'Expense Tracker',
    // ── Put your screenshot at src/assets/projects/expense.png ──
    image: '/assets/projects/expense.png',
    gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
    emoji: '💰',
    description: [
      'Real-time income and expense tracking dashboard',
      'localStorage for persistent cross-session data storage',
      'Automated balance calculations reducing manual effort by 70 %',
      'Fully responsive across all device sizes',
    ],
    tech: ['React.js', 'JavaScript', 'CSS', 'localStorage'],
    github: 'https://github.com/Koteswararao2574/Expense-Tracker',
    demo: '#',
  },
  {
    id: 'CryptoPortfolio Tracker',
    title: 'CryptoPortfolio Tracker',
    // ── Put your screenshot at src/assets/projects/finance.png ──
    image: '/assets/projects/finance.png',
    gradient: 'linear-gradient(135deg, #f7971e 0%, #ffd200 100%)',
    emoji: '📈',
    description: [
      'Built with React.js and Tailwind CSS',
      'Automated P&L summaries and tax-ready CSV exports',
      'Reduced manual crypto tax calculations by 40 %',
      'Clean, data-rich visual interface for financial insights',
    ],
    tech: ['React.js', 'Tailwind CSS'],
    github: 'https://github.com/koteswararao',
    demo: 'https://crypto-portfolio-tracker-fvi0.onrender.com/',
  },
];

/* ---------- EXPERIENCE ---------- */
export const EXPERIENCE = [
  {
    role: 'Spring Boot Intern',
    company: 'Infosys Springboard',
    period: 'Internship Program',
    logo: 'IS',
    logoGrad: 'linear-gradient(135deg, #0052cc, #0065ff)',
    points: [
      'Gained practical industry exposure in backend development',
      'Applied Spring Boot concepts to real-world API scenarios',
      'Worked on RESTful services and backend architecture patterns',
      'Collaborated in a structured environment mirroring industry workflows',
    ],
  },
];

/* ---------- ACHIEVEMENTS ---------- */
export const ACHIEVEMENTS = [
  {
    icon: '🏆',
    number: '#708',
    label: 'CodeQuezt #21 Coding Challenge',
    detail: 'Secured Rank 708 among 26,000+ participants on Naukri Campus',
  },
  {
    icon: '📝',
    number: '72%',
    label: 'All India NCAT Aptitude Test',
    detail: 'Scored 72 % in the national-level aptitude assessment',
  },
];

/* ---------- CERTIFICATIONS ----------
   (Azure removed per request)
   ------------------------------------------------------------------ */
export const CERTIFICATIONS = [
  {
    icon: '🟢',
    name: 'SQL',
    issuer: 'HackerRank',
    bg: 'rgba(0,200,150,0.08)',
    color: '#00c896',
  },
  {
    icon: '🔵',
    name: 'Programming Using Java',
    issuer: 'Infosys Springboard',
    bg: 'rgba(0,99,255,0.08)',
    color: '#0065ff',
  },
  {
    icon: '🍃',
    name: 'Spring Boot Fundamentals',
    issuer: 'Infosys Springboard',
    bg: 'rgba(107,203,119,0.08)',
    color: '#6bcb77',
  },
];

/* ---------- EDUCATION ---------- */
export const EDUCATION = [
  {
    icon: '🎓',
    degree: 'B.Tech in Computer Science & Engineering',
    school: 'Mohanbabu University',
    period: '2022 – 2026',
    grade: 'CGPA: 8.95 / 10',
    desc: 'Pursuing CS with focus on Full Stack Development, Data Structures, Algorithms, and Cloud Computing.',
  },
  {
    icon: '📚',
    degree: 'MPC – Mathematics, Physics, Chemistry',
    school: 'Narayana Junior College',
    period: '2020 – 2022',
    grade: '95.7 %',
    desc: 'Achieved exceptional scores building a strong analytical and problem-solving foundation.',
  },
];

/* ---------- CONTACT ---------- */
export const CONTACT_ITEMS = [
  { icon: '✉️', label: 'Email',    value: 'koteswaraonandikolu@gmail.com',       href: 'mailto:koteswaraonandikolu@gmail.com' },
  { icon: '📱', label: 'Phone',    value: '+91 9346768963',               href: 'tel:+919346768963' },
  { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/koteswararao-nandikolu',  href: 'https://linkedin.com/in/koteswararao-nandikolu' },
  { icon: '🐙', label: 'GitHub',   value: 'github.com/Koteswararao2574',       href: 'https://github.com/Koteswararao2574' },
];
