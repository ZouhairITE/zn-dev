/**
 * All site content lives here. Edit this file to make the portfolio yours —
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
  email: 'hello@zouhairnasser.dev',
  location: 'Available remotely',
  url: 'https://zouhairnasser.dev',
  description:
    'Zouhair Nasser is a web developer with 6 years of experience building fast, accessible web applications.',
  socials: [
    { label: 'GitHub', url: 'https://github.com/zouhairnasser' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/zouhairnasser' },
    { label: 'X', url: 'https://x.com/zouhairnasser' },
  ],
};

export const hero = {
  typed: 'web developer · 6 years, open to work',
  statement:
    'I build fast, accessible web applications, and I sweat the details most people scroll past.',
  primaryCta: { label: 'View work', href: '#work' },
  secondaryCta: { label: 'Get in touch', href: '#contact' },
};

export const marquee = 'Open to senior roles and select freelance';

export const about = {
  paragraphs: [
    "I'm Zouhair, a web developer with six years of experience shipping products end to end: first wireframe to last Lighthouse audit. I care about the whole surface of a project, the architecture nobody sees and the two-pixel misalignment everybody feels.",
    'My work sits at the intersection of engineering and design. I write TypeScript that a stranger can pick up, and interfaces that load before doubt does. Performance budgets, accessibility, and honest copy are features, not afterthoughts.',
  ],
  stats: [
    { value: '6', label: 'years shipping for the web' },
    { value: '30+', label: 'projects delivered end to end' },
    { value: '98', label: 'median Lighthouse score' },
  ],
};

export const projects: Project[] = [
  {
    name: 'Meridian Commerce',
    role: 'Lead frontend developer',
    stack: ['Next.js', 'TypeScript', 'Stripe', 'Tailwind'],
    outcome:
      'Rebuilt the storefront and checkout for a regional retailer. Conversion up 23%, LCP cut from 4.1s to 1.4s.',
    url: '#',
  },
  {
    name: 'Fieldnote',
    role: 'Full-stack developer',
    stack: ['Astro', 'React', 'Postgres', 'Cloudflare'],
    outcome:
      'A research tool for field scientists that syncs offline observations to the cloud. 4,000 active users on edge infrastructure.',
    url: '#',
  },
  {
    name: 'Ledgerline',
    role: 'Frontend developer',
    stack: ['React', 'D3.js', 'WebSockets', 'Vite'],
    outcome:
      'Real-time financial dashboards rendering 50k data points without dropping a frame, for a fintech processing millions daily.',
    url: '#',
  },
  {
    name: 'Atelier OS',
    role: 'Design engineer',
    stack: ['Vue', 'Node.js', 'Figma API', 'Docker'],
    outcome:
      'Internal design-ops platform for a 40-person studio. Asset pipeline automation that saved roughly 12 hours a week.',
    url: '#',
  },
];

export const experience: Experience[] = [
  {
    period: '2023-now',
    title: 'Senior Web Developer',
    company: 'Northwind Digital',
    summary:
      'Leading frontend architecture across client projects. Set the performance budget, mentor two developers, and own the component library.',
  },
  {
    period: '2021-2023',
    title: 'Web Developer',
    company: 'Studio Meridian',
    summary:
      'Built e-commerce and marketing sites end to end. Introduced static rendering and CI checks that cut deploy regressions to near zero.',
  },
  {
    period: '2019-2021',
    title: 'Junior Web Developer',
    company: 'Freelance',
    summary:
      'Shipped sites for local businesses and startups. Learned the full stack the honest way: by being the only person on the call.',
  },
];

export const stack: { group: string; items: string[] }[] = [
  { group: 'core', items: ['TypeScript', 'React', 'Astro', 'Next.js', 'Vue'] },
  { group: 'styling', items: ['Tailwind CSS', 'CSS architecture', 'Design tokens'] },
  { group: 'backend', items: ['Node.js', 'Postgres', 'REST', 'Edge functions'] },
  { group: 'craft', items: ['Performance', 'Accessibility', 'Testing', 'CI/CD'] },
];

export const contact = {
  heading: "Let's build something worth shipping.",
  body: "I'm open to senior roles and select freelance work. The fastest way to reach me is email. I answer within a day.",
};
