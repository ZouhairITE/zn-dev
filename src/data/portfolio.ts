/**
 * All site content lives here. Edit this file to make the portfolio yours -
 * no component changes needed.
 *
 * Style rules for this file: no em-dashes, max one middle dot per line.
 */

export interface Project {
  name: string;
  role: string;
  stack: string[];
  outcome: string;
  url?: string;
  image?: string;
}

export interface Experience {
  period: string;
  title: string;
  company: string;
  summary: string;
}

export const site = {
  name: 'Zouhair Nasser',
  firstName: 'Zouhair',
  title: 'Web Developer',
  email: 'zouhair.nasser.ite@gmail.com',
  location: 'Damascus, Syria',
  url: 'https://me.zouhair-nasser-ite.workers.dev',
  socialImage: '/og.png',
  description:
    'Frontend developer portfolio showcasing performance-focused, accessible web experiences built with Astro and modern frontend tooling.',
  socials: [
    { label: 'GitHub', url: 'https://github.com/ZouhairITE' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/zouhair-nasser' },
    { label: 'WhatsApp', url: 'https://wa.me/963958286803' },
  ],
};

export const hero = {
  typed: 'web developer · frontend development · software engineering',
  statement:
    'I build fast, accessible web experiences and care deeply about the details most people scroll past.',
  primaryCta: { label: 'View work', href: '#work' },
  secondaryCta: { label: 'Get in touch', href: '#contact' },
};

export const marquee = 'Available for hire and open to freelance, ready to build your next web product.';

export const about = {
  paragraphs: [
    'I am a web developer proficient in frontend development technologies with a strong passion for software engineering and computer science.',
    'My work spans e-learning platforms, multi-tenant systems, digital transformation products, and performance-focused dashboards built with modern web frameworks.',
  ],
  stats: [
    { value: '+5', label: 'years building web products' },
    { value: '+10', label: 'real-world product teams' },
    { value: '100%', label: 'detail oriented and quality-focused' },
  ],
};

export const projects: Project[] = [
  {
    name: 'CCDCP',
    role: 'Frontend Developer & Product Manager',
    stack: ['Next.js', 'Automation', 'Deployment', 'SSG'],
    outcome:
      'Led the digital transformation of Damascus Countryside Chamber of Commerce platform, delivering website, control panel, and mobile app readiness for launch.',
    url: 'https://ccdcp.net',
    image: '/ccdcp.png',
  },
  {
    name: 'Adrus',
    role: 'Web Developer',
    stack: ['React', 'Next.js', 'TypeScript', 'SSG'],
    outcome:
      'Built an e-learning platform for hosting, marketing, and selling online courses with a seamless discovery-to-playback experience.',
    url: 'http://72.62.17.76:7001/ar',
    image: '/adrus.png',
  },
  {
    name: 'Seelbach+Schäfer GmbH Website',
    role: 'Frontend Developer',
    stack: ['Vue', 'Nuxt.js', 'Wordpress', 'CMS'],
    outcome:
      'Built a responsive, corporate website for Seelbach+Schäfer, focusing on accessibility and easy content editing.',
    url: 'https://seelbach-architekten.de',
    image: '/seelbach-schaefer.png',
  },
];

export const experience: Experience[] = [
  {
    period: 'Jun 2026 – Present',
    title: 'Web Developer',
    company: 'Adrus',
    summary:
      'Developed a comprehensive e-learning platform for hosting, marketing, and selling online courses with a seamless user journey from discovery to progress tracking.',
  },
  {
    period: 'Sep 2025 – Jul 2026',
    title: 'Web Developer',
    company: 'Eduly Platform',
    summary:
      'Managed the end-to-end development of a multi-tenant K12 e-learning system, delivering a responsive, accessible experience for students and educators.',
  },
  {
    period: 'Dec 2025 – Jul 2026',
    title: 'Frontend Developer & Product Manager',
    company: 'Damascus Countryside Chamber of Commerce Digital Platform (CCDCP)',
    summary:
      'Oversaw product lifecycle and frontend delivery for a multi-language automation platform including website, control panel, and mobile-ready features.',
  },
  {
    period: 'Mar 2025 – Jul 2025',
    title: 'Frontend Developer',
    company: 'Cooplus (Technologies LLC)',
    summary:
      'Built an online shopping platform integrated with the Emirati Industrial Coop and optimized it for strong performance and usability.',
  },
  {
    period: '2023 – 2025',
    title: 'Frontend Developer',
    company: 'Workiom (Workiom Inc.)',
    summary:
      'Delivered new features for a data and task management system, integrating APIs with automation workflows and writing clean, structured frontend code.',
  },
  {
    period: 'Feb 2023 – May 2023',
    title: 'Full-Stack Developer',
    company: 'CodeLabs (Damascus University)',
    summary:
      'Built a code-sharing platform and developer community using Next.js, React, and WebContainers with a custom Monaco Editor experience.',
  },
  {
    period: 'Feb 2023 – May 2023',
    title: 'Frontend Developer',
    company: 'Tasleha App (Warshatec.co for Smart Solutions)',
    summary:
      'Created a clean, dynamic dashboard with Vue 3, including CRUD operations, filters, and performant data interactions.',
  },
  {
    period: 'Dec 2022 – Feb 2023',
    title: 'Frontend Developer',
    company: 'Tasharok NGOs Platform (Warshatec.co for Smart Solutions)',
    summary:
      'Built a scalable Vue 2 codebase and developed a high-performance report builder for NGO operations.',
  },
  {
    period: '2021 – 2022',
    title: 'Frontend Developer',
    company: 'Minarets ERP (Global Al-Motakamel)',
    summary:
      'Worked across accounting, archiving, core, and CRM modules while maintaining version control and building a reusable component library.',
  },
];

export const stack: { group: string; items: string[] }[] = [
  {
    group: 'frameworks',
    items: ['React.js', 'Next.js', 'Vue.js', 'Nuxt.js', 'Angular.js'],
  },
  {
    group: 'backend',
    items: ['PHP', 'Laravel', 'Node.js', 'Nest.js', 'Prisma'],
  },
  {
    group: 'architecture',
    items: ['Monorepos', 'RxJS', 'MySQL', 'GraphQL', 'Apollo'],
  },
  {
    group: 'tools',
    items: ['Git', 'Cypress.io', 'Docker', 'Python'],
  },
];

export const contact = {
  heading: "Let's build something worth shipping.",
  body: 'I am open to senior roles and select freelance work. The fastest way to reach me is email at zouhair.nasser.ite@gmail.com.',
};
