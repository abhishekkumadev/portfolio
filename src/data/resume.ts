export interface Profile {
  name: string;
  initials: string;
  currentRole: string;
  currentCompany: string;
  location: string;
  phone: string;
  email: string;
  linkedinUrl: string;
  linkedinLabel: string;
  githubUrl: string;
  githubLabel: string;
  summary: string;
}

export interface Metric {
  value: string;
  label: string;
  detail: string;
}

export interface SkillGroup {
  id: 'frontend-mobile' | 'backend-arch' | 'tooling-testing';
  category: string;
  description: string;
  items: string[];
}

export type ExperienceDomain =
  | 'all'
  | 'solar'
  | 'automotive'
  | 'logistics'
  | 'trading'
  | 'enterprise';

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  domain: Exclude<ExperienceDomain, 'all'>;
  domainLabel: string;
  summary: string;
  highlights: string[];
  stack: string[];
  featured?: boolean;
}

export interface SystemCaseStudy {
  id: string;
  company: string;
  period: string;
  title: string;
  subtitle: string;
  domain: string;
  scaleMetric: string;
  scaleLabel: string;
  overview: string;
  problem: string;
  deliverables: string[];
  stack: string[];
  hasWorkflowDiagram?: boolean;
}

export interface EngineeringPrinciple {
  title: string;
  description: string;
  evidence: string;
}

export interface EducationItem {
  institution: string;
  shortName: string;
  degree: string;
  period: string;
  location: string;
}

export const PROFILE: Profile = {
  name: 'Abhishek Kumar',
  initials: 'AK',
  currentRole: 'Staff Software Engineer',
  currentCompany: 'Enphase Energy',
  location: 'Bangalore, India',
  phone: '+91-8344693517',
  email: 'abhishekkr1895@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/abhishek-kumar-b9390713b/',
  linkedinLabel: 'linkedin.com/in/abhishek-kumar-b9390713b/',
  githubUrl: 'https://github.com/abhishekkumadev',
  githubLabel: 'github.com/abhishekkumadev',
  summary:
    'Staff / Senior Frontend Engineer with 9 years of IT experience (7+ years in modern frontend development), specializing in scalable, high-performance web and mobile applications using React, TypeScript, and JavaScript. Proven track record architecting complex enterprise workflows, design systems, and B2B/B2C SaaS platforms, backed by full-stack capabilities in Node.js, Express.js, and microservices.',
};

export const METRICS: Metric[] = [
  {
    value: '9+',
    label: 'Years in IT',
    detail: '7+ years in modern frontend development',
  },
  {
    value: '3M+',
    label: 'Solar Proposals',
    detail: 'Powered by Solargraf financing platform',
  },
  {
    value: '1,000+',
    label: 'Solar Installers',
    detail: 'Companies served on Solargraf',
  },
  {
    value: '70K+',
    label: 'Truckers Served',
    detail: 'React Native partner mobile app',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend-mobile',
    category: 'Frontend & Mobile',
    description: 'Accessible, responsive web, mobile, and offline-ready PWA interfaces.',
    items: [
      'JavaScript (ES6+)',
      'TypeScript',
      'React.js',
      'React Native',
      'Redux',
      'Redux-Saga',
      'React Query',
      'Material UI',
      'HTML5',
      'CSS3',
      'PWA',
    ],
  },
  {
    id: 'backend-arch',
    category: 'Backend & Architecture',
    description: 'Full-stack APIs, microservices, and scalable monorepo foundations.',
    items: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'Microservices',
      'Monorepo Architecture',
    ],
  },
  {
    id: 'tooling-testing',
    category: 'Tooling, Testing & Performance',
    description: 'Modern build pipelines, automated testing, quality, and web audits.',
    items: [
      'Vite',
      'Webpack',
      'Jest',
      'Lighthouse',
      'Axe DevTools',
      'Git',
      'NPM',
      'ESLint',
      'Prettier',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'enphase',
    company: 'Enphase Energy',
    role: 'Staff Software Engineer',
    location: 'Bangalore, India',
    period: 'Nov 2025 – Dec 2026',
    domain: 'solar',
    domainLabel: 'Solar Financing',
    summary:
      'Owned end-to-end frontend development of solar financing integrations for Solargraf, serving 1,000+ solar installation companies and 3M+ proposals.',
    featured: true,
    highlights: [
      'Owned end-to-end frontend development of solar financing integrations for Solargraf (serving 1,000+ solar installation companies and 3M+ proposals), enabling direct in-platform submission of homeowner loan and lease applications.',
      'Engineered responsive, multi-step financing UIs—covering lender configuration, real-time status tracking, and contract management—using React, TypeScript, React Query, Redux, and Material UI.',
      'Improved type safety, developer velocity, and build efficiency across the frontend codebase by driving the JavaScript-to-TypeScript migration and modernizing API build tooling.',
    ],
    stack: ['React.js', 'TypeScript', 'React Query', 'Redux', 'Material UI'],
  },
  {
    id: 'tekion',
    company: 'Tekion',
    role: 'Software Engineer',
    location: 'Bangalore, India',
    period: 'Apr 2022 – Oct 2025',
    domain: 'automotive',
    domainLabel: 'Automotive Retail',
    summary:
      'Built consumer-facing digital retail workflows and a configurable admin portal for car OEM dealers.',
    highlights: [
      'Built core consumer-facing digital retail workflows enabling car buyers to configure vehicles, manage carts, complete pre-checkout, and generate qualified dealer leads.',
      'Developed a configurable admin portal empowering car OEM dealers to dynamically customize features, inventory settings, and UI configurations displayed on consumer storefronts.',
    ],
    stack: ['React.js', 'TypeScript', 'JavaScript (ES6+)', 'Redux', 'REST APIs'],
  },
  {
    id: 'lets-transport',
    company: 'LetsTransport',
    role: 'UI Engineer 1 – Frontend',
    location: 'Bangalore, India',
    period: 'Dec 2020 – Apr 2022',
    domain: 'logistics',
    domainLabel: 'Logistics & Mobility',
    summary:
      'Shipped partner mobile app features for 70,000+ onboarded truckers and architected a shared React component library with PWA support.',
    highlights: [
      'Developed and shipped production features for a partner mobile app serving 70,000+ onboarded truckers using React Native, TypeScript, Redux-Saga, and ES6.',
      'Built core Trip Management and Discovery user flows to streamline freight matching and real-time transit tracking for logistics partners.',
      'Architected a shared React common component library adopted across internal web portals and implemented Progressive Web App (PWA) capabilities for offline resilience.',
    ],
    stack: ['React.js', 'React Native', 'TypeScript', 'Redux-Saga', 'Webpack', 'PWA'],
  },
  {
    id: 'alethea',
    company: 'Alethea Communications',
    role: 'Software Engineer',
    location: 'Bangalore, India',
    period: 'Jun 2019 – Dec 2020',
    domain: 'trading',
    domainLabel: 'Trading & Telemetry',
    summary:
      'Built a React financial analytics app for commodity trading and co-architected backend microservices for real-time device telemetry.',
    highlights: [
      'VALR (Trading Web Application): Built a React-based financial analytics interface enabling users to analyze, predict, and forecast commodity trading events.',
      'ATF (Agent-Based Test Framework): Co-architected backend microservices from scratch in a 2-person team to remotely configure devices and aggregate real-time monitoring telemetry.',
    ],
    stack: ['React.js', 'JavaScript (ES6+)', 'Node.js', 'Microservices', 'REST APIs'],
  },
  {
    id: 'cognizant',
    company: 'Cognizant Technology Solutions',
    role: 'Programmer Analyst',
    location: 'Bangalore, India',
    period: 'Nov 2017 – May 2019',
    domain: 'enterprise',
    domainLabel: 'Enterprise Web',
    summary:
      'Developed and maintained enterprise web applications alongside cross-functional engineering teams.',
    highlights: [
      'Developed and maintained enterprise web applications, collaborating with cross-functional teams on UI enhancements, bug resolution, and production support.',
    ],
    stack: [],
  },
];

export const CASE_STUDIES: SystemCaseStudy[] = [
  {
    id: 'solargraf-financing',
    company: 'Enphase Energy · Solargraf',
    period: 'Nov 2025 – Dec 2026',
    title: 'Solargraf Solar Financing Platform',
    subtitle: 'In-platform homeowner loan & lease workflows at scale',
    domain: 'Solar Financing',
    scaleMetric: '3M+ Proposals',
    scaleLabel: '1,000+ solar installation companies',
    overview:
      'Owned end-to-end frontend development for solar financing integrations inside Solargraf, allowing installers to submit homeowner loan and lease applications directly within their proposal platform.',
    problem:
      'Installers needed seamless, responsive workflows covering lender setup, multi-step applications, live status visibility, and contract handling—while the codebase needed stronger type safety and faster build tooling.',
    deliverables: [
      'Owned end-to-end frontend development of solar financing integrations serving 1,000+ solar installation companies and 3M+ proposals.',
      'Engineered responsive, multi-step financing UIs covering lender configuration, real-time status tracking, and contract management using React, TypeScript, React Query, Redux, and Material UI.',
      'Drove the JavaScript-to-TypeScript migration and modernized API build tooling to improve type safety, developer velocity, and build efficiency.',
    ],
    stack: ['React.js', 'TypeScript', 'React Query', 'Redux', 'Material UI'],
    hasWorkflowDiagram: true,
  },
  {
    id: 'tekion-ecommerce',
    company: 'Tekion',
    period: 'Apr 2022 – Oct 2025',
    title: 'Automotive Digital Retail & OEM Portal',
    subtitle: 'Buyer checkout workflows paired with dynamic dealer configuration',
    domain: 'Automotive Retail',
    scaleMetric: '3.5 Years',
    scaleLabel: 'Consumer + admin SaaS delivery',
    overview:
      'Built core consumer-facing digital retail workflows alongside a configurable admin portal empowering car OEM dealers to tailor their online storefronts.',
    problem:
      'Online car buying requires guiding shoppers through multi-step configuration, cart, and pre-checkout stages while letting individual OEM dealers dynamically control storefront features and inventory settings.',
    deliverables: [
      'Built vehicle configuration, cart management, pre-checkout, and qualified dealer lead-generation workflows.',
      'Developed a configurable admin portal enabling OEM dealers to dynamically customize features, inventory settings, and UI configurations on consumer storefronts.',
    ],
    stack: ['React.js', 'TypeScript', 'JavaScript (ES6+)', 'Redux', 'REST APIs'],
  },
  {
    id: 'letstransport-ecosystem',
    company: 'LetsTransport',
    period: 'Dec 2020 – Apr 2022',
    title: 'Partner Mobile App & Shared UI Library',
    subtitle: 'Trip Management, Discovery, component architecture & PWA resilience',
    domain: 'Logistics & Mobility',
    scaleMetric: '70,000+',
    scaleLabel: 'Onboarded truckers',
    overview:
      'Shipped production mobile experiences for truckers and architected a shared React component library powering internal logistics portals.',
    problem:
      'Freight matching and live transit tracking demanded fast mobile UX, consistent reusable UI building blocks across internal web tools, and offline resilience for variable connectivity.',
    deliverables: [
      'Developed and shipped production features for a partner mobile app serving 70,000+ onboarded truckers using React Native, TypeScript, Redux-Saga, and ES6.',
      'Built core Trip Management and Discovery user flows to streamline freight matching and real-time transit tracking.',
      'Architected a shared React common component library adopted across internal web portals and implemented Progressive Web App (PWA) capabilities for offline resilience.',
    ],
    stack: ['React.js', 'React Native', 'TypeScript', 'Redux-Saga', 'Webpack', 'PWA'],
  },
  {
    id: 'alethea-systems',
    company: 'Alethea Communications',
    period: 'Jun 2019 – Dec 2020',
    title: 'VALR Trading UI & Device Telemetry Framework',
    subtitle: 'Financial forecasting analytics paired with backend microservices',
    domain: 'Trading & Telemetry',
    scaleMetric: '2-Person',
    scaleLabel: 'Microservices core team',
    overview:
      'Built the React financial analytics interface for VALR commodity trading and co-architected backend microservices for the Agent-Based Test Framework (ATF).',
    problem:
      'Traders needed clear interfaces to analyze and forecast commodity events, while testing teams needed automated remote device control and aggregated real-time monitoring telemetry.',
    deliverables: [
      'VALR: Built a React-based financial analytics interface enabling users to analyze, predict, and forecast commodity trading events.',
      'ATF: Co-architected backend microservices from scratch in a 2-person team to remotely configure devices and aggregate real-time monitoring telemetry.',
    ],
    stack: ['React.js', 'JavaScript (ES6+)', 'Node.js', 'Microservices', 'REST APIs'],
  },
];

export const ENGINEERING_PRINCIPLES: EngineeringPrinciple[] = [
  {
    title: 'End-to-End Ownership',
    description:
      'From responsive multi-step UI workflows and state architecture down to API integrations and microservices.',
    evidence: 'Solargraf · 1,000+ installers',
  },
  {
    title: 'Design Systems & Reuse',
    description:
      'Building shared React component libraries and configurable admin tooling that scale across product teams.',
    evidence: 'Shared UI library & OEM portal',
  },
  {
    title: 'Type Safety & Velocity',
    description:
      'Leading incremental JavaScript-to-TypeScript migrations, monorepo workflows, and modern build tooling upgrades.',
    evidence: 'JS-to-TS & Vite / Webpack',
  },
  {
    title: 'Performance & Accessibility',
    description:
      'Shipping resilient PWAs backed by automated testing, Lighthouse audits, and Axe DevTools accessibility checks.',
    evidence: 'Jest, Lighthouse, Axe & PWA',
  },
];

export const EDUCATION: EducationItem = {
  institution: 'Vellore Institute of Technology (VIT)',
  shortName: 'VIT',
  degree: 'B.Tech in Electronics and Communication Engineering',
  period: '2013 – 2017',
  location: 'Vellore, India',
};

export const NAV_LINKS = [
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Platforms', href: '#work' },
  { label: 'Contact', href: '#contact' },
];
