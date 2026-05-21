/* ============================================================
   portfolioData.js  –  All content lives here.
   Update this file to change any text, links, or skills.
   ============================================================ */

export const personal = {
  name:        "Koteswararao Nandikolu",
  shortName:   "KN",
  roles:       ["Java Developer", "Spring Boot Developer", "React Developer", "Full Stack Developer"],
  tagline:     "Java Full Stack Developer | Problem Solver",
  about:       "Computer Science student with a strong foundation in Java, SQL, and web development. Experienced in building responsive applications, integrating REST APIs, and applying data structures and algorithms to solve real-world problems. Quick learner, team player, and passionate about creating impactful software solutions.",
  email:       "koteswaraonandikolu@gmail.com",
  phone:       "+91 9346768963",
  linkedin:    "https://www.linkedin.com/in/koteswararao-nandikolu/",
  github:      "https://github.com/Koteswararao2574",
  // ⬇  Replace with your actual profile photo path (put image in src/assets/images/)
  profilePic: require('../assets/images/profile.jpg'),   // e.g. require('./assets/images/profile.jpg')
};

export const skills = [
  {
    category: "Programming Languages",
    items: [
      { name: "Java",       icon: "☕", pct: 85 },
      { name: "JavaScript", icon: "🟨", pct: 78 },
      { name: "HTML5",      icon: "🌐", pct: 90 },
      { name: "CSS3",       icon: "🎨", pct: 85 },
      { name: "SQL",        icon: "🗄️",  pct: 80 },
      { name: "React.js",   icon: "⚛️",  pct: 75 },
    ],
  },
  {
    category: "Frameworks & Backend",
    items: [
      { name: "Spring Boot",    icon: "🍃", pct: 70 },
      { name: "REST APIs",      icon: "🔗", pct: 78 },
      { name: "Spring MVC",     icon: "🌱", pct: 65 },
      { name: "Hibernate/JPA",  icon: "💾", pct: 62 },
    ],
  },
  {
    category: "Databases & Tools",
    items: [
      { name: "MySQL",    icon: "🐬", pct: 80 },
      { name: "Git",      icon: "🔀", pct: 82 },
      { name: "GitHub",   icon: "🐙", pct: 85 },
      { name: "Postman",  icon: "📮", pct: 75 },
      { name: "VS Code",  icon: "💙", pct: 90 },
      { name: "Eclipse",  icon: "🟣", pct: 78 },
    ],
  },
  {
    category: "Core Concepts",
    items: [
      { name: "OOP",               icon: "🏗️", pct: 88 },
      { name: "Exception Handling",icon: "🛡️", pct: 85 },
      { name: "DSA",               icon: "📊", pct: 75 },
      { name: "SQL Queries",       icon: "🔍", pct: 82 },
      { name: "SDLC",              icon: "🔄", pct: 78 },
    ],
  },
];

export const projects = [
  {
    title:       "Wikipedia Search App",
    icon:        "🔎",
    // ⬇  Replace with your actual screenshot — put file in src/assets/images/
    image:       require('../assets/images/wikipedia.png'),   // e.g. require('../assets/images/wikipedia.png')
    gradFallback:"linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    description: [
      "Built a web app integrating Wikipedia REST APIs to fetch real-time data",
      "Implemented keyboard shortcuts and structured result rendering",
      "Added robust error & no-results handling",
      "Improved task completion speed by 35% via optimized UI design",
    ],
    tech:  ["HTML", "CSS", "JavaScript", "REST API"],
    github:"https://github.com/Koteswararao2574/Wikipedia-Search-App",
    demo:  "https://wikipedia-search-app-five.vercel.app/",
  },
  {
    title:       "Expense Tracker",
    icon:        "💰",
    image:       require('../assets/images/expense.png'),   // e.g. require('../assets/images/expense.png')
    gradFallback:"linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
    description: [
      "Real-time income and expense tracking dashboard",
      "localStorage for persistent cross-session data storage",
      "Automated balance calculations reducing manual effort by 70%",
      "Fully responsive across all device sizes",
    ],
    tech:  ["React.js", "JavaScript", "CSS", "localStorage"],
    github:"https://github.com/Koteswararao2574/Expense-Tracker",
    demo:  "#",
  },
  {
    title:       "CryptoPortfolio Tracker",
    icon:        "📈",
    image:       require('../assets/images/finance.png'),   // e.g. require('../assets/images/finance.png')
    gradFallback:"linear-gradient(135deg, #f7971e 0%, #ffd200 100%)",
    description: [
      "Built with React.js and Tailwind CSS for a clean data-rich UI",
      "Automated P&L summaries and tax-ready CSV exports",
      "Reduced manual crypto tax calculations by 40%",
      "Clean, interactive charts and responsive layout",
    ],
    tech:  ["React.js", "Tailwind CSS"],
    github:"#",
    demo:  "https://crypto-portfolio-tracker-fvi0.onrender.com/",
  },
];

export const experience = [
  {
    logo:    "IS",
    logoBg:  "linear-gradient(135deg, #0052cc, #0065ff)",
    role:    "Spring Boot Intern",
    company: "Infosys Springboard",
    period:  "Internship Program",
    points:  [
      "Gained practical industry exposure in backend development",
      "Applied Spring Boot concepts to real-world RESTful API scenarios",
      "Worked on backend architecture and data persistence with Hibernate",
      "Collaborated in a structured environment mirroring industry workflows",
    ],
  },
];

export const achievements = [
  {
    icon:   "🏆",
    number: "#708",
    label:  "CodeQuezt #21 – Naukri Campus",
    sub:    "Secured Rank 708 among 26,000+ participants in the coding challenge.",
  },
  {
    icon:   "📝",
    number: "72%",
    label:  "All India NCAT Aptitude Test",
    sub:    "Scored 72% in the national-level aptitude assessment.",
  },
];

export const certifications = [
  { icon: "🟢", name: "SQL",                     issuer: "HackerRank",         bg: "rgba(0,200,150,.08)",   color: "#00c896" },
  { icon: "🔵", name: "Programming Using Java",   issuer: "Infosys Springboard", bg: "rgba(0,99,255,.08)",    color: "#0065ff" },
  { icon: "☕", name: "Java Full Stack Development", issuer: "Wipro",             bg: "rgba(200,50,50,.08)",   color: "#c83232" },
];

export const education = [
  {
    icon:   "🎓",
    degree: "B.Tech in Computer Science & Engineering",
    school: "Mohanbabu University",
    period: "2022 – 2026",
    grade:  "CGPA: 8.95 / 10",
    desc:   "Pursuing Computer Science with focus on Full Stack Development, Data Structures, Algorithms, and Cloud Computing.",
  },
  {
    icon:   "📚",
    degree: "MPC – Mathematics, Physics, Chemistry",
    school: "Narayana Junior College",
    period: "2020 – 2022",
    grade:  "95.7%",
    desc:   "Achieved exceptional scores in the MPC stream, building a strong analytical and problem-solving foundation.",
  },
];
