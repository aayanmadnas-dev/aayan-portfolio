// ─────────────────────────────────────────────────────────────────────────────
// src/data/profile.ts
//
// CENTRALIZED DATA FILE
// Update your personal info, skills, projects, and links here.
// No need to touch any component files for content changes.
// ─────────────────────────────────────────────────────────────────────────────

export interface Certificate {
  id: string;
  title: string;
  organization: string;
  fileUrl: string | null;
  previewUrl: string | null;
  category: string;
  placeholderNotice: string;
}

export interface TechnicalSkill {
  name: string;
  badge: string;
}

export interface TechnicalSkillsCategory {
  id: 'using' | 'learning' | 'interest';
  title: string;
  subtitle: string;
  statusTag: string;
  items: TechnicalSkill[];
}

export interface InternshipDetails {
  organization: string;
  role: string;
  status: string;
  project: {
    title: string;
    description: string;
    objectives: string[];
  };
}

export interface SkillItem {
  name: string;
  icon: string; // emoji or icon name
}

export interface SkillCategory {
  category: string;
  items: SkillItem[];
}

export interface ProjectDemoAccess {
  hasDemoAccess: boolean;
  isVerified: boolean;
  warningMessage?: string;
  securityNotice: string;
  email: string;
  password: string;
  role: string;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  categoryTag: string; // filter tag
  description: string;
  status?: 'Production' | 'Work in Progress' | 'Completed';
  isWip?: boolean;
  context?: string;
  features?: string[];
  objectives?: string[];
  tech: string[];
  github: string | null;
  live: string | null;
  accentColor: string; // tailwind bg class for card accent
  demoAccess?: ProjectDemoAccess;
}

export interface JourneyMilestone {
  year: string;
  title: string;
  description: string;
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  specialization: string;
  location: string;
  expected: string;
  description: string;
  scheduleConfig: {
    startDate: string | null;
    semesterDurationMonths: number;
    totalSemesters: number;
    manualOverrideSemester: number | null;
    initialFallbackSemester: number;
  };
}

export interface Internship {
  role: string;
  organization: string;
  status: string;
  focus: string;
}

export interface PersonalInfo {
  name: string;
  firstName: string;
  tagline: string;
  careerGoal: string;
  degree: string;
  roles: string[];
  email: string;
  github: string;
  linkedin: string;
  location: string;
  bio: string[];
  strengths: { name: string; description: string }[];
  interests: string[];
  internship: Internship;
  availability: boolean;
  availabilityLabel: string;
}

// ── Personal Info ─────────────────────────────────────────────────────────────
export const personal: PersonalInfo = {
  name:          'Aayan Madnas',
  firstName:     'Aayan',
  tagline:       'Aspiring Data Scientist passionate about Machine Learning and Cybersecurity.',
  careerGoal:    'Data Scientist',
  degree:        'B.Tech CSE (AI/ML)',
  roles: [
    'Aspiring Data Scientist',
    'Machine Learning Enthusiast',
    'Cybersecurity Learner',
  ],
  email:             'aayanmadnas@outlook.com',
  github:            'https://github.com/aayanmadnas-dev',
  linkedin:          'https://linkedin.com/in/aayan-madnas-33a5a636',
  location:          'Indore, India',
  availability:      true,
  availabilityLabel: 'Open to opportunities & collaborations',
  bio: [
    "I'm Aayan Madnas, a Computer Science Engineering student specializing in AI/ML at Chameli Devi Group of Institutions, based in Indore, India.",
    "Driven by analytical thinking and an engineering mindset, my ultimate career goal is to become a Data Scientist — solving real-world challenges with intelligent algorithms, clean data pipelines, and secure architectures.",
    "Currently, I am expanding my practical domain expertise through an ongoing Data Science Internship at Unified Mentors, where I focus on real-world data processing, analysis, and applied machine learning models.",
    "Alongside academic coursework and professional training, I continually deepen my knowledge in Data Science, Machine Learning, and Cybersecurity.",
  ],
  strengths: [
    {
      name: 'Problem Solving',
      description: 'Deconstructing complex computational problems into clear, structured, and efficient solutions.',
    },
    {
      name: 'Curiosity',
      description: 'Eager exploration of emerging AI paradigms, mathematical models, and secure software concepts.',
    },
    {
      name: 'Practical Knowledge',
      description: 'Grounding theoretical algorithms in functional code, projects, and hands-on internship experience.',
    },
    {
      name: 'Consistency',
      description: 'Dedicated daily learning habit, code iteration, and continuous skill refinement.',
    },
  ],
  interests: ['Data Science', 'Machine Learning', 'Cybersecurity'],
  internship: {
    role: 'Data Science Intern',
    organization: 'Unified Mentors',
    status: 'Ongoing',
    focus: 'Applied data analysis, predictive modeling, and real-world machine learning implementations.',
  },
};

// ── Education ──────────────────────────────────────────────────────────────────
export const education: Education = {
  institution:    'Chameli Devi Group of Institutions',
  degree:         'Bachelor of Technology',
  field:          'Computer Science Engineering',
  specialization: 'Computer Science Engineering — AI/ML',
  location:       'Indore, India',
  expected:       '2029',
  description:    'Comprehensive engineering curriculum centered on Artificial Intelligence, Machine Learning algorithms, Data Structures, Mathematics, and Computer Science fundamentals.',
  scheduleConfig: {
    // Configurable start date: set to null initially so we never invent an unconfigured date
    startDate: null,
    semesterDurationMonths: 6,
    totalSemesters: 8,
    // Configurable manual override: initially set to 3 to display 3rd Semester
    manualOverrideSemester: 3,
    initialFallbackSemester: 3,
  },
};

// ── Technical Skills (Phase 4 Verified Categories) ─────────────────────────────
export const technicalSkills: TechnicalSkillsCategory[] = [
  {
    id: 'using',
    title: 'Currently Using',
    subtitle: 'Active tools & technologies applied in daily workflow and projects',
    statusTag: 'Active Stack',
    items: [
      { name: 'Python', badge: 'Programming Language' },
      { name: 'VS Code', badge: 'Development Environment' },
      { name: 'Jupyter Notebook', badge: 'Interactive Analysis' },
      { name: 'Google Colab', badge: 'Cloud Computing' },
      { name: 'GitHub commands', badge: 'Version Control' },
    ],
  },
  {
    id: 'learning',
    title: 'Currently Learning',
    subtitle: 'Under active academic study and practical progression',
    statusTag: 'In Progress',
    items: [
      { name: 'Machine Learning concepts', badge: 'Algorithmic Theory' },
      { name: 'Predictive modeling', badge: 'Statistical Analysis' },
    ],
  },
  {
    id: 'interest',
    title: 'Areas of Interest',
    subtitle: 'Domain specializations driving long-term engineering focus',
    statusTag: 'Core Focus',
    items: [
      { name: 'Data Science', badge: 'Data Analytics & Insights' },
      { name: 'Machine Learning', badge: 'Intelligent Systems' },
      { name: 'Cybersecurity', badge: 'System & Data Protection' },
    ],
  },
];

// ── Internship Experience (Phase 4 Verified Details) ───────────────────────────
export const internshipExperience: InternshipDetails = {
  organization: 'Unified Mentors',
  role: 'Data Science Intern',
  status: 'Currently Ongoing',
  project: {
    title: 'Coffee Shop Sales Analysis',
    description: 'An analytical data science investigation analyzing retail sales data across temporal dimensions to uncover customer purchasing patterns and operational bottlenecks.',
    objectives: [
      'Daily sales analysis',
      'Weekly sales analysis',
      'Yearly sales analysis',
      'Identify busiest weekday',
      'Identify peak sales hours',
    ],
  },
};

// ── Skills ────────────────────────────────────────────────────────────────────
export const skills: SkillCategory[] = [
  {
    category: 'Programming',
    items: [
      { name: 'C++',        icon: '⚙️' },
      { name: 'Python',     icon: '🐍' },
      { name: 'JavaScript', icon: '⚡' },
      { name: 'PHP',        icon: '🐘' },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { name: 'HTML5',                icon: '🌐' },
      { name: 'CSS3',                 icon: '🎨' },
      { name: 'Responsive Web Design', icon: '📱' },
    ],
  },
  {
    category: 'Core Concepts',
    items: [
      { name: 'Object-Oriented Programming', icon: '🧩' },
      { name: 'Data Structures & Algorithms', icon: '🗂️' },
      { name: 'Database Fundamentals',        icon: '🗃️' },
    ],
  },
  {
    category: 'Tools',
    items: [
      { name: 'Git',               icon: '🔧' },
      { name: 'GitHub',            icon: '🐙' },
      { name: 'Visual Studio Code', icon: '💻' },
      { name: 'Jupyter Notebook',   icon: '📓' },
    ],
  },
  {
    category: 'Areas of Interest',
    items: [
      { name: 'Data Science',    icon: '📊' },
      { name: 'Data Analysis',   icon: '🔬' },
      { name: 'Machine Learning', icon: '🤖' },
      { name: 'UI/UX',           icon: '✏️' },
    ],
  },
];

// ── Projects ──────────────────────────────────────────────────────────────────
export const projects: Project[] = [
  {
    id:          'retailflow',
    name:        'RetailFlow',
    category:    'Retail Management SaaS',
    categoryTag: 'Web Application',
    status:      'Production',
    isWip:       false,
    description: 'A cloud-based retail management platform designed to streamline billing, real-time inventory tracking, customer accounts, and store operations.',
    features: [
      'Point of Sale billing',
      'Inventory management',
      'Customer management',
      'Sales reporting',
      'Business management',
      'Responsive interface',
    ],
    tech:        ['JavaScript', 'HTML5', 'CSS3', 'Node.js', 'Vercel'],
    github:      'https://github.com/aayanmadnas-dev/Retail-shop',
    live:        'https://retail-shop-iota.vercel.app/',
    accentColor: 'bg-blue-600',
    demoAccess: {
      hasDemoAccess: true,
      isVerified: true,
      securityNotice:
        'Security Notice: This demo access uses public guest credentials restricted to isolated demonstration data with safe, non-administrative permissions. Administrator credentials are never exposed.',
      email: 'demo-guest@retailflow.app',
      password: 'DemoGuest2025!',
      role: 'Guest Demo (Restricted Sandbox)',
    },
  },
  {
    id:          'coffee-shop-sales',
    name:        'Coffee Shop Sales Analysis',
    category:    'Data Science & Analytics',
    categoryTag: 'Data Analytics',
    status:      'Work in Progress',
    isWip:       true,
    context:     'Unified Mentors Internship',
    description: 'An ongoing data science project analyzing retail transactions to uncover temporal sales patterns, peak revenue windows, and store operation trends without requiring authentication.',
    objectives: [
      'Daily sales analysis',
      'Weekly sales analysis',
      'Yearly sales analysis',
      'Identify busiest weekday',
      'Identify peak sales hours',
    ],
    tech:        ['Python', 'Jupyter Notebook', 'Data Analytics', 'VS Code'],
    github:      null,
    live:        null, // No live preview URL provided yet — no fake URL or fake demo
    accentColor: 'bg-indigo-600',
  },
  {
    id:          'scrapflow',
    name:        'ScrapFlow',
    category:    'Scrap Shop Udhaar Management',
    categoryTag: 'Web Dev',
    description: 'A management application designed to simplify credit records, transactions and financial tracking for scrap businesses.',
    features: [
      'Credit record management',
      'Transaction tracking',
      'Financial summaries',
      'Customer ledger',
    ],
    tech:        ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    github:      null,
    live:        null,
    accentColor: 'bg-emerald-500',
  },
  {
    id:          'auto-garage',
    name:        'Auto Garage Management System',
    category:    'Web Development',
    categoryTag: 'Web Dev',
    description: 'A PHP and MySQL-based application designed to organize garage management operations.',
    features: [
      'Job card management',
      'Service tracking',
      'Customer records',
      'Parts inventory',
    ],
    tech:        ['PHP', 'MySQL', 'HTML', 'CSS'],
    github:      null,
    live:        null,
    accentColor: 'bg-orange-500',
  },
  {
    id:          'atm-logic',
    name:        'ATM Logic',
    category:    'C++ Programming',
    categoryTag: 'C++',
    description: 'A C++ programming project demonstrating ATM-style transaction logic and object-oriented programming concepts.',
    features: [
      'Account balance inquiry',
      'Deposit & withdrawal logic',
      'OOP class design',
      'Error handling',
    ],
    tech:        ['C++', 'OOP'],
    github:      null,
    live:        null,
    accentColor: 'bg-purple-500',
  },
  {
    id:          '3d-portfolio',
    name:        '3D Portfolio Website',
    category:    'Creative Web Development',
    categoryTag: 'Creative',
    description: 'An interactive portfolio experience exploring Three.js and modern web animations.',
    features: [
      'Three.js 3D scene',
      'Scroll-based animations',
      'Interactive particles',
      'Modern design',
    ],
    tech:        ['React', 'Three.js', 'TypeScript', 'Tailwind CSS'],
    github:      null,
    live:        null,
    accentColor: 'bg-pink-500',
  },
];

// ── Certificates (Phase 6 Confirmed Records) ──────────────────────────────────
export const certificates: Certificate[] = [
  {
    id: 'azure-training',
    title: 'Microsoft Azure Training Certificate',
    organization: 'Chameli Devi Group of Institutions',
    fileUrl: null,
    previewUrl: null,
    category: 'Cloud Computing & Infrastructure',
    placeholderNotice: 'Official Certificate Document Pending Upload',
  },
  {
    id: 'lit-chowk-volunteer',
    title: 'Lit Chowk Volunteer Certificate',
    organization: 'Lit Chowk',
    fileUrl: null,
    previewUrl: null,
    category: 'Community Volunteering',
    placeholderNotice: 'Official Certificate Document Pending Upload',
  },
];

// ── Journey ───────────────────────────────────────────────────────────────────
export const journey: JourneyMilestone[] = [
  {
    year:        '2023',
    title:       'Programming Fundamentals',
    description: 'Started learning programming fundamentals — logic, problem-solving and core computer science concepts.',
  },
  {
    year:        '2023',
    title:       'C++ & Python',
    description: 'Explored C++ for systems programming and OOP, and Python for scripting and automation.',
  },
  {
    year:        '2024',
    title:       'Web Development',
    description: 'Began building web applications using HTML, CSS, JavaScript, PHP and MySQL.',
  },
  {
    year:        '2024',
    title:       'Practical Software Projects',
    description: 'Built real-world applications including the Auto Garage Management System and ATM Logic project.',
  },
  {
    year:        '2025',
    title:       'SaaS Applications',
    description: 'Developed the Retail-shop SaaS platform and ScrapFlow management application, shipping to production.',
  },
  {
    year:        '2025–Present',
    title:       'Data Science & Machine Learning',
    description: 'Exploring data analysis, data science workflows and machine learning concepts alongside engineering studies.',
  },
];

// ── Navigation ────────────────────────────────────────────────────────────────
export const navLinks = [
  { label: 'Home',         href: '#home' },
  { label: 'About',        href: '#about' },
  { label: 'Education',    href: '#education' },
  { label: 'Skills',       href: '#skills' },
  { label: 'Journey',      href: '#journey' },
  { label: 'Projects',     href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Activity',     href: '#github' },
  { label: 'Contact',      href: '#contact' },
];

