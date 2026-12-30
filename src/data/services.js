import {
  HiArrowPath,
  HiBolt,
  HiBugAnt,
  HiBuildingOffice2,
  HiBuildingStorefront,
  HiCamera,
  HiChatBubbleLeftRight,
  HiCircleStack,
  HiCloudArrowUp,
  HiCodeBracket,
  HiCreditCard,
  HiDevicePhoneMobile,
  HiDocumentMagnifyingGlass,
  HiFilm,
  HiLockClosed,
  HiMagnifyingGlass,
  HiMap,
  HiPencilSquare,
  HiPuzzlePiece,
  HiShieldCheck,
  HiSignal,
  HiSwatch,
  HiUserGroup,
} from 'react-icons/hi2';

// Work shown as proof on the service cards.
const work = {
  accessVault: { title: 'AccessVault', url: 'https://accessvault.app' },
  atlas: {
    title: 'Azeroth Atlas',
    url: 'https://www.curseforge.com/wow/addons/azeroth-atlas',
  },
  axynite: { title: 'Axynite Solutions', url: 'https://ai-alchemy.vercel.app' },
  bookstore: {
    title: 'Hurriya Publications',
    url: 'https://untelevised.media/bookstore',
  },
  botForge: { title: 'Bot Forge', url: 'https://bot-forge-psi.vercel.app' },
  catchLunch: { title: 'Catch Lunch', url: 'https://www.catch-lunch.com' },
  contentPilot: {
    title: 'ContentPilot',
    url: 'https://www.content-pilot.ai',
  },
  decima: { title: 'Decima Tech', url: 'https://www.decimatech.com' },
  docuBot: { title: 'DocuBot', url: 'https://www.docubot.app' },
  experience: { title: 'My experience', url: '/experience' },
  lfg: {
    title: 'Looking for Group Forever',
    url: 'https://www.curseforge.com/wow/addons/looking-for-group-forever',
  },
  live: { title: 'UnTelevised Live', url: 'https://untelevised.live' },
  media: { title: 'UnTelevised Media', url: 'https://untelevised.media' },
  photography: {
    title: 'SW Photography',
    url: 'https://www.stevenwatkinsphotography.com',
  },
  radio: { title: 'Resistance Radio', url: 'https://radio.untelevised.live' },
  resellFlips: {
    title: 'ResellFlips demo',
    url: 'https://resellflips-demo.vercel.app',
  },
};

// Shown first, as the wide card.
export const leadService = {
  icon: HiMap,
  title: 'Solution architecture',
  description:
    'Bring me the business problem and I will work out what to build. I map the screens, data, services and costs before the code starts, so the first version can grow instead of being thrown away.',
  points: [
    'Choosing the right stack, and what to buy instead of build',
    'Data models, integrations and user permissions',
    'A build plan split into pieces you can launch',
    'Technical lead for your team, from planning to code review',
  ],
  tech: ['Next.js', 'Supabase', 'Convex', 'Sanity', 'Cloudflare', 'AWS'],
  proof: [work.media, work.accessVault, work.experience],
};

export const serviceGroups = [
  {
    id: 'build',
    name: 'Apps & websites',
    heading: ['Apps &', 'websites'],
    services: [
      {
        icon: HiCodeBracket,
        title: 'Full-stack web apps',
        description:
          'Complete Next.js and React apps: the interface, the server behind it, and dashboards for the people who run it.',
        tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
        proof: [work.media, work.accessVault],
      },
      {
        icon: HiCreditCard,
        title: 'SaaS, accounts & payments',
        description:
          'Turn an idea into a product people can pay for, with sign-in, roles, subscription plans and usage limits.',
        tech: ['Clerk', 'Auth.js', 'Stripe'],
        proof: [work.botForge, work.docuBot],
      },
      {
        icon: HiBuildingStorefront,
        title: 'Online stores & booking',
        description:
          'Product pages, carts, checkout and orders, or a booking flow for a service business.',
        tech: ['Stripe', 'Sanity', 'Supabase'],
        proof: [work.bookstore, work.axynite, work.resellFlips],
      },
      {
        icon: HiDevicePhoneMobile,
        title: 'Mobile & desktop apps',
        description:
          'Phone apps with live updates between users, and desktop apps for jobs a browser can’t do.',
        tech: ['React Native', 'Expo', 'Electron'],
        proof: [work.catchLunch],
      },
      {
        icon: HiArrowPath,
        title: 'Rebuilds & migrations',
        description:
          'Move an aging site to a modern stack. I took UnTelevised Media from WordPress to a custom Next.js platform.',
        tech: ['WordPress', 'React', 'Next.js'],
        proof: [work.media],
      },
      {
        icon: HiPuzzlePiece,
        title: 'Game addons & tools',
        description:
          'World of Warcraft addons with maps, group finders and custom interfaces, packaged and published.',
        tech: ['Lua', 'Python'],
        proof: [work.atlas, work.lfg],
      },
    ],
  },
  {
    id: 'ai',
    name: 'AI & automation',
    heading: ['AI &', 'automation'],
    services: [
      {
        icon: HiChatBubbleLeftRight,
        title: 'AI agents & chatbots',
        description:
          'Agents that use tools to finish a job, and chatbots that answer from your own content on your own site.',
        tech: ['Claude', 'OpenAI', 'Vercel AI SDK'],
        proof: [work.contentPilot, work.botForge],
      },
      {
        icon: HiDocumentMagnifyingGlass,
        title: 'Answers from your documents',
        description:
          'Ask questions of your PDFs and files in plain language and get answers drawn from what they say.',
        tech: ['LangChain', 'Pinecone', 'RAG pipelines'],
        proof: [work.docuBot],
      },
      {
        icon: HiBolt,
        title: 'Workflow automation',
        description:
          'Connect the tools you already use and hand off the repeat work: lead follow-up, outreach, publishing and data entry.',
        tech: ['n8n', 'REST APIs', 'AI agents'],
        proof: [work.experience],
      },
    ],
  },
  {
    id: 'backend',
    name: 'CMS, backend & hosting',
    heading: ['CMS, backend &', 'hosting'],
    services: [
      {
        icon: HiPencilSquare,
        title: 'Content management',
        description:
          'An editor shaped around your business, so you can change pages, posts and galleries without calling a developer.',
        tech: ['Sanity CMS', 'GROQ', 'WordPress'],
        proof: [work.decima, work.photography],
      },
      {
        icon: HiCircleStack,
        title: 'Databases & APIs',
        description:
          'Data that stays organized as you grow, real-time updates, and connections to the other services you rely on.',
        tech: ['PostgreSQL', 'Supabase', 'Convex', 'Firebase', 'GraphQL'],
        proof: [work.catchLunch, work.accessVault],
      },
      {
        icon: HiLockClosed,
        title: 'Security & encryption',
        description:
          'Access controls, audit logs and zero-knowledge encryption for apps that hold sensitive information.',
        tech: ['Zero-knowledge encryption', 'Post-quantum cryptography', 'JWT'],
        proof: [work.accessVault],
      },
      {
        icon: HiCloudArrowUp,
        title: 'Hosting & DevOps',
        description:
          'Domains, servers and automatic deployments set up properly, plus tuning when a site is slow.',
        tech: ['Vercel', 'Cloudflare', 'Docker', 'NGINX', 'GitHub Actions'],
        proof: [work.live, work.experience],
      },
      {
        icon: HiSignal,
        title: 'Live streaming & radio',
        description:
          'Your own broadcast setup: stream servers, players, live chat and multi-stream walls on your site.',
        tech: ['RTMP / HLS', 'HLS.js', 'NGINX'],
        proof: [work.live, work.radio],
      },
      {
        icon: HiShieldCheck,
        title: 'Testing & monitoring',
        description:
          'Automated tests for the parts that can’t break, and error tracking that reports problems as they happen.',
        tech: ['Playwright', 'Vitest', 'Jest', 'Sentry'],
        proof: [work.accessVault],
      },
    ],
  },
  {
    id: 'security',
    name: 'Security testing',
    heading: ['Security', 'testing'],
    intro:
      'All testing is authorized. We agree on the scope, dates and rules in writing before anything starts, and you get a report with fixes in order of priority.',
    services: [
      {
        icon: HiBugAnt,
        title: 'Penetration testing',
        description:
          'I test your network and web apps the way an attacker would, then show you what I got into and how to close it.',
        tech: ['Networks', 'Web apps', 'APIs'],
      },
      {
        icon: HiShieldCheck,
        title: 'Security audits & hardening',
        description:
          'A review of your servers, accounts, access rules and code, followed by the work to tighten what is loose.',
        tech: ['Servers', 'Cloud accounts', 'Access rules', 'Code review'],
        proof: [work.accessVault],
      },
      {
        icon: HiBuildingOffice2,
        title: 'Physical penetration testing',
        description:
          'A building security assessment and hands-on access tests that check whether doors, locks, badges and front desks stop a stranger.',
        tech: ['Building assessments', 'Access testing'],
      },
      {
        icon: HiUserGroup,
        title: 'Social engineering assessments',
        description:
          'Practice phishing emails and pretext calls that show how staff respond, with training that builds better habits and blames no one.',
        tech: ['Phishing simulations', 'Pretexting tests', 'Staff training'],
      },
    ],
  },
  {
    id: 'brand',
    name: 'Creative & marketing',
    heading: ['Creative &', 'marketing'],
    services: [
      {
        icon: HiSwatch,
        title: 'Graphic design & branding',
        description:
          'Logos, graphics and interface design that make the business and its site look like one thing.',
        tech: ['Figma', 'Photoshop', 'Affinity Photo'],
        portfolio: '/services/creative#design',
      },
      {
        icon: HiFilm,
        title: 'Video editing & motion',
        description:
          'Promos, product demos, tutorials and 3D previews, edited for your site, ads and social pages.',
        tech: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
        portfolio: '/services/creative#video',
      },
      {
        icon: HiCamera,
        title: 'Photography',
        description:
          'Original photos of your work, place and people, edited and sized for wherever you use them.',
        tech: ['Lightroom', 'Photoshop'],
        portfolio: '/services/creative#photography',
      },
      {
        icon: HiMagnifyingGlass,
        title: 'Copywriting & SEO',
        description:
          'Clear page copy and the technical setup that helps search engines read, understand and list it.',
        tech: ['Next.js metadata', 'Sanity CMS'],
        proof: [work.decima, work.media],
      },
    ],
  },
];
