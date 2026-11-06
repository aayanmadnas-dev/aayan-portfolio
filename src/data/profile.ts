// src/data/profile.ts

export interface SkillItem {
  name: string;
  icon: string;
}

export interface SkillCategory {
  category: string;
  items: SkillItem[];
}

export interface Project {
  id: string;
  name: string;
  category: string;
  filterCategory: 'Web Dev' | 'C++' | 'Creative';
  description: string;
  features: string[];
  tech: string[];
  github: string | null;
  live: string | null;
  color: string;
  featured: boolean;
}

export interface JourneyItem {
  year: string;
  title: string;
  description: string;
}

export interface EducationInfo {
  institution: string;
  degree: string;
  location: string;
  expected: string;
  description: string;
  coursework: string[];
}

export interface PersonalInfo {
  name: string;
  tagline: string;
  role: string;
  subtitle: string;
  supportingText: string;
  email: string;
  github: string;
  linkedin: string;
  location: string;
  availability: string;
  photoUrl: string;
  bio: string[];
  rotatingInterests: string[];
}

export interface StatItem {
  label: string;
  value: string;
}

export interface ProfileData {
  personal: PersonalInfo;
  stats: StatItem[];
  skills: SkillCategory[];
  projects: Project[];
  journey: JourneyItem[];
  education: EducationInfo;
}

export const profile: ProfileData = {
  personal: {
    name: 'Aayan Madnas',
    role: 'Software Engineering Student | Web Developer | Data Science Enthusiast',
    subtitle: 'Software Engineering Student',
    tagline: 'Building meaningful digital experiences through code.',
    supportingText:
      'I enjoy transforming ideas into practical software solutions, exploring modern technologies and building applications that solve real-world problems.',
    email: 'aayanmadnas@outlook.com',
    github: 'https://github.com/aayanmadnas-dev',
    linkedin: 'https://linkedin.com/in/aayan-madnas-33a5a636',
    location: 'Indore, Madhya Pradesh, India',
    availability: 'Available for opportunities',
    photoUrl: '/images/profile.png',
    bio: [
      "I'm Aayan Madnas, a Software Engineering student at Chameli Devi Group of Institutions, India.",
      'I am passionate about software development, web technologies and building practical applications.',
      'I enjoy working with programming languages, exploring new technologies, solving problems and turning ideas into functional products.',
      'Alongside software engineering, I am developing my knowledge of data science, data analysis and machine learning.',
      'My goal is to continuously improve my technical abilities and contribute to meaningful technology projects.',
    ],
    rotatingInterests: [
      'Software Engineer',
      'Web Developer',
      'Problem Solver',
      'Data Science Enthusiast',
    ],
  },
  stats: [
    { label: 'Projects Built', value: '5+' },
    { label: 'Technologies', value: '12+' },
    { label: 'Currently Learning', value: 'Data Science' },
    { label: 'Expected Graduation', value: '2029' },
  ],
  skills: [
    {
      category: 'Programming',
      items: [
        { name: 'C++', icon: '⚡' },
        { name: 'Python', icon: '🐍' },
        { name: 'JavaScript', icon: '📜' },
        { name: 'PHP', icon: '🐘' },
      ],
    },
    {
      category: 'Frontend',
      items: [
        { name: 'HTML5', icon: '🌐' },
        { name: 'CSS3', icon: '🎨' },
        { name: 'Responsive Web Design', icon: '📱' },
      ],
    },
    {
      category: 'Core Concepts',
      items: [
        { name: 'Object-Oriented Programming', icon: '🧩' },
        { name: 'Data Structures and Algorithms', icon: '🌲' },
        { name: 'Database Fundamentals', icon: '🗄️' },
      ],
    },
    {
      category: 'Tools',
      items: [
        { name: 'Git', icon: '🌿' },
        { name: 'GitHub', icon: '🐙' },
        { name: 'Visual Studio Code', icon: '💻' },
        { name: 'Jupyter Notebook', icon: '📓' },
      ],
    },
    {
      category: 'Areas of Interest',
      items: [
        { name: 'Data Science', icon: '📊' },
        { name: 'Data Analysis', icon: '📈' },
        { name: 'Machine Learning', icon: '🤖' },
        { name: 'UI/UX', icon: '✨' },
      ],
    },
  ],
  projects: [
    {
      id: 'retail-shop',
      name: 'Retail-shop',
      category: 'Retail Management SaaS',
      filterCategory: 'Web Dev',
      description:
        'A retail management platform designed to simplify billing, inventory management and business operations for retail stores.',
      features: [
        'Point of Sale billing system with rapid checkout',
        'Real-time inventory & stock tracking',
        'Customer management and ledger tracking',
        'Sales reporting and performance analytics',
        'Business management and order auditing',
        'Mobile-first responsive interface',
      ],
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Vercel'],
      github: 'https://github.com/aayanmadnas-dev/Retail-shop',
      live: 'https://retail-shop-iota.vercel.app/',
      color: '#ff6600',
      featured: true,
    },
    {
      id: 'scrapflow',
      name: 'ScrapFlow',
      category: 'Scrap Shop Udhaar Management System',
      filterCategory: 'Web Dev',
      description:
        'A management application designed to simplify credit records, transactions and financial tracking for scrap businesses.',
      features: [
        'Udhaar (credit) and debit balance ledger',
        'Daily scrap material weight & rate calculation',
        'Customer account ledger and repayment logs',
        'Cashflow and pending debt summaries',
      ],
      tech: ['JavaScript', 'HTML5', 'CSS3', 'Local Storage'],
      github: null,
      live: null,
      color: '#3b82f6',
      featured: false,
    },
    {
      id: 'auto-garage',
      name: 'Auto Garage Management System',
      category: 'Web Development',
      filterCategory: 'Web Dev',
      description:
        'A PHP and MySQL-based application designed to organize garage management operations.',
      features: [
        'Vehicle service intake and job card creation',
        'Parts inventory tracking and supplier records',
        'Mechanic task assignment and billing workflows',
        'Customer vehicle repair history log',
      ],
      tech: ['PHP', 'MySQL', 'JavaScript', 'CSS3'],
      github: null,
      live: null,
      color: '#10b981',
      featured: false,
    },
    {
      id: 'atm-logic',
      name: 'ATM Logic',
      category: 'C++ Programming',
      filterCategory: 'C++',
      description:
        'A C++ programming project demonstrating ATM-style transaction logic and object-oriented programming concepts.',
      features: [
        'Secure multi-tier PIN verification',
        'Withdrawal, deposit and account balance inquiry',
        'Encapsulation and robust class hierarchies',
        'Edge-case handling with input verification',
      ],
      tech: ['C++', 'OOP', 'Data Structures', 'Console Architecture'],
      github: null,
      live: null,
      color: '#8b5cf6',
      featured: false,
    },
    {
      id: '3d-portfolio',
      name: '3D Portfolio Website',
      category: 'Creative Web Development',
      filterCategory: 'Creative',
      description:
        'An interactive portfolio experience exploring Three.js and modern web animations.',
      features: [
        'Interactive 3D particle canvas with WebGL',
        'Framer Motion scroll-driven animations',
        'Editorial dark aesthetics with electric orange accents',
        'Responsive layout across desktop, tablet, and mobile',
      ],
      tech: ['React', 'TypeScript', 'Three.js', 'React Three Fiber', 'Tailwind CSS'],
      github: null,
      live: null,
      color: '#ec4899',
      featured: false,
    },
  ],
  journey: [
    {
      year: '2023',
      title: 'Learning Programming Fundamentals',
      description:
        'Began the software engineering journey by diving into core computer science concepts, algorithmic logic, and fundamental problem solving.',
    },
    {
      year: '2023 – 2024',
      title: 'Exploring C++ & Python',
      description:
        'Mastered object-oriented programming and data structures in C++, and expanded into Python for scripting, automation, and computational logic.',
    },
    {
      year: '2024',
      title: 'Developing Web Applications',
      description:
        'Transitioned into modern web development with JavaScript, responsive design, and full-stack concepts using PHP and relational databases.',
    },
    {
      year: '2024 – 2025',
      title: 'Working on Practical Software Projects',
      description:
        'Engineered operational management systems including ScrapFlow, Auto Garage Management, and the Retail-shop SaaS platform solving actual small-business challenges.',
    },
    {
      year: '2025',
      title: 'Building SaaS Applications',
      description:
        'Designed and deployed production-ready, responsive SaaS applications on Vercel with structured data workflows and intuitive user interfaces.',
    },
    {
      year: 'Present',
      title: 'Exploring Data Science & Machine Learning',
      description:
        'Actively expanding knowledge into data science, exploratory data analysis using Jupyter Notebook, and foundational machine learning techniques.',
    },
  ],
  education: {
    institution: 'Chameli Devi Group of Institutions',
    degree: 'Engineering Student',
    location: 'Indore, Madhya Pradesh, India',
    expected: '2029',
    description:
      'Pursuing an engineering degree with a focus on computer science, core programming paradigms, data structures, algorithms, database systems, and modern software development practices.',
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming (C++)',
      'Database Management Systems',
      'Discrete Mathematics & Logic',
      'Computer Architecture & OS Basics',
    ],
  },
};
