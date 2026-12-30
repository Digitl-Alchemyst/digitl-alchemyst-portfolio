// Single source for the experience page and the printable resume.
// `slug` links an entry to its page at /projects/<slug>. Leave `companyLink`
// empty when a site is offline.

// Companies, clients and organizations, newest first.
const companies = [
  {
    position: 'Solution Architect / Sr. Next.js Developer / DevOps Engineer',
    company: 'UnTelevised Media',
    companyLink: 'https://untelevised.media',
    slug: 'untelevised-media',
    time: 'January 2019 - March 2024, March 2026 - Present',
    location: 'Denver, CO',
    summary:
      'Independent news outlet covering politics, natural disasters, the environment and breaking news.',
    duties: [
      'Took the site through three full platforms, WordPress to a custom MERN stack to Next.js and Sanity, without interrupting daily publishing',
      'Designed a 48-type Sanity schema covering articles, live events, sources, corrections and legal claims',
      'Built a 20+ page contributor and editor portal with role-based access, article authoring, pitch review and secure tips',
      'Built a custom rich text editor with 12+ embed types and a tested two-way converter to Sanity Portable Text',
      'Wrote one GROQ query that feeds live headlines to both the website ticker and the broadcast overlay',
      'Built NGINX live-streaming infrastructure for field-to-studio broadcasts',
      'Connected Algolia search, Coral comments, Clerk accounts, memberships and Supabase analytics, and deploy it all through GitHub Actions and Docker',
      'Reported from the field as a photo and video journalist, writer and editor, with regular freelance work for Ruptly and AJ+',
    ],
  },
  {
    position: 'DevOps Architect / Core Contributor',
    company: 'bolt.diy',
    companyLink: 'https://bolt.diy/',
    time: 'November 2024 - Present',
    location: 'Remote',
    summary:
      'The open source version of bolt.new, an AI-powered full-stack development platform that runs in the browser.',
    duties: [
      'Serve as a core maintainer, managing pull requests, code reviews and repository upkeep',
      'Led features including terminal integration for LLM command output, Git clone and automatic package detection',
      'Maintain the Docker-based DevOps pipelines that keep development environments consistent across contributors',
      'Act as Scrum Master for a global team of open source contributors',
      'Improved the documentation, issue tracking and pull request templates that new contributors start from',
    ],
  },
  {
    position:
      'Chief Technology Officer / Sr. Automation Engineer / Stakeholder',
    company: 'Information Affiliates',
    companyLink: '',
    slug: 'ex-bankers-toolkit',
    projectName: 'Ex-Bankers Toolkit',
    time: 'October 2024 - February 2025',
    location: 'Remote',
    summary:
      'Blog and newsletter publisher behind The Ex-Bankers Toolkit and Daily Cup of AI.',
    duties: [
      'Built an n8n automation system, with custom nodes, for content, client outreach and business operations',
      'Connected n8n to Sanity so content and financial tools update automatically',
      'Built client discovery workflows with AI lead qualification and automated outreach',
      'Led development of the mortgage, refinance and investment calculators',
    ],
  },
  {
    position: 'Chief Technology Officer / Scrum Master / Founder',
    company: 'RFD',
    companyLink: '',
    time: 'September 2024 - Present',
    location: 'Remote',
    summary: 'A confidential enterprise project under NDA.',
    duties: [
      'Lead technical vision and delivery with 6 senior developers across 5 countries, 4 native languages and a 13-hour time zone spread',
      'Set up asynchronous communication and agile routines that work across those time zones',
      'Drive architecture decisions and mentor team members',
      'Work with the CEO on corporate structure and governance',
    ],
  },
  {
    position: 'Next.js Specialist / Front-End Developer (UI/UX)',
    company: "Men's Wearhouse",
    companyLink: 'https://www.menswearhouse.com/',
    time: 'January 2024 - May 2024',
    location: 'Remote',
    summary: 'Short-term project to modernize the e-commerce platform.',
    duties: [
      'Led the front-end UI refresh while keeping the brand consistent',
      'Migrated the front end from React to Next.js, using server-side rendering and caching to speed up product and category pages',
      'Worked with the back-end team to fit the new front end to existing systems and databases',
      'Set up performance monitoring that measured a 92% reduction in average page load time and a 90% increase in Core Web Vitals scores',
    ],
  },
  {
    position: 'Web Developer / Digital Marketing Specialist',
    company: 'Decima Tech Solutions',
    companyLink: 'https://www.decimatech.com/',
    slug: 'decima-tech',
    time: 'May 2015 - Present',
    location: 'New Orleans, LA / Denver, CO',
    summary:
      'Low voltage contractor for custom residential and commercial installs.',
    duties: [
      'Designed and built the company website, then rebuilt it so every section is managed from Sanity',
      'Created the brand identity and logo, plus ads, photos and video from job sites',
      'Ran SEO, social media and online advertising to improve search rankings and bring in leads',
      'Built an n8n pipeline that researches, drafts and illustrates blog posts and saves them to Sanity',
    ],
  },
  {
    position: 'Sr. Web Developer / Digital Media Strategist / Journalist',
    company: 'A.R. Media Group',
    companyLink: '',
    time: 'November 2013 - March 2019',
    location: 'Washington, D.C.',
    summary:
      'Independent media group covering American politics, green energy, corporate corruption and the environment.',
    duties: [
      'Built and managed websites for the group and its partner organizations',
      'Created brand identities, logos, motion graphics and social media strategy for 23 media outlets and organizations',
      'Designed a content distribution platform so member outlets could share and publish work together',
      'Produced time-sensitive promotional and educational videos',
      'Reported from the field, and wrote, edited and fact-checked stories for over 20 independent outlets',
    ],
  },
  {
    position:
      '3D Environment Artist / Game Developer / Motion Graphic Animator',
    company: 'Digital Alchemyst Studios',
    companyLink: '',
    time: 'June 2016 - May 2019',
    location: 'Jackson, MS',
    summary: 'Studio making 3D assets for video games and films.',
    duties: [
      'Developed an auto-terrain texturing system in Unreal Engine 4',
      'Designed a Substance Designer graph that turns photos into PBR texture maps',
      'Crafted large 3D environments and assets for open worlds from concept art and reference photography',
      'Programmed gameplay with Unreal Blueprints and C#, and worked on level design, graphics and motion graphics',
    ],
  },
  {
    position: 'WordPress & Shopify Developer / Social Media Manager',
    company: 'Hemp Sector',
    companyLink: '',
    time: 'February 2013 - August 2018',
    location: 'Remote',
    summary: 'Group educating the public on hemp, its benefits and its uses.',
    duties: [
      'Designed, built and maintained the multi-page WordPress website',
      'Ran a Shopify store whose proceeds supported the educational outreach',
      'Planned and produced social media content, including product photography',
      'Researched hemp news, legislation and technology, and verified everything published',
    ],
  },
];

// My own products, newest first.
const products = [
  {
    position: 'Founder / Solutions Architect / Security Engineer',
    company: 'AccessVault',
    companyLink: 'https://accessvault.app/',
    slug: 'accessvault',
    time: 'March 2025 - Present',
    location: 'Remote',
    summary:
      'Post-quantum, zero-knowledge password and account manager for businesses.',
    duties: [
      'Designed a zero-knowledge system where the server never sees unencrypted credentials or private keys, using ML-KEM-1024 and ML-DSA-87',
      'Added hardware and biometric device sign-in with WebAuthn, and approval of new devices from a master device',
      'Built the React 19, TypeScript and Vite front end with encrypted local storage, backed by Supabase',
      'Built separate credential spaces for each business, with permission controls and full audit logging',
      'Integrated Stripe subscriptions with custom tiers',
      'Set up GitHub Actions with security scanning and Playwright and Vitest suites on every pull request',
    ],
  },
  {
    position: 'Full-Stack Developer / AI Integration Engineer',
    company: 'ContentPilot',
    companyLink: 'https://www.content-pilot.ai/',
    slug: 'contentpilot',
    time: 'March 2025 - Present',
    location: 'Remote',
    summary:
      'AI platform that turns YouTube videos into blog posts, metadata, scripts and thumbnails.',
    duties: [
      'Won 1st place in the PapaReact 3-Day AI Agent SaaS Challenge: over 6,000 entered and fewer than 250 finished',
      'Built an AI agent that can switch between Claude, GPT and Gemini, with a tool for each kind of content',
      'Built the YouTube pipeline that pulls, transcribes and analyzes each video',
      'Used Convex for real-time data, Clerk for accounts and Schematic for usage limits and billing',
      'Recognized as the top community contributor for helping other developers during the challenge',
    ],
  },
  {
    position: 'Full-Stack Developer / AI Integration Engineer',
    company: 'Bot Forge',
    companyLink: 'https://bot-forge-psi.vercel.app/',
    slug: 'bot-forge',
    time: 'February 2025 - Present',
    location: 'Remote',
    summary:
      "SaaS platform for AI chatbots trained on a business's own knowledge base.",
    duties: [
      'Took the platform from concept to deployment in 3 months as its only developer',
      'Built a widget that adds a chatbot to any website with one line of code',
      'Designed the PostgreSQL and GraphQL data layer, with role-based access through Clerk',
      'Integrated OpenAI and Claude, Stripe subscription tiers and a real-time usage dashboard',
    ],
  },
  {
    position: 'React Native Developer',
    company: 'Catch Lunch',
    companyLink: 'https://www.catch-lunch.com/',
    slug: 'catch-lunch',
    time: 'December 2024',
    location: 'Remote',
    summary:
      'Android app for group dining: restaurant voting, bill splitting and shared rides.',
    duties: [
      'Built it alone in a month-long hackathon with no earlier mobile experience, one of 98 final entries from over 2,600 participants',
      'Used Supabase real-time features for live group votes, bill totals and ride coordination',
      'Handled the whole product: architecture, design and delivery',
    ],
  },
  {
    position: 'Full-Stack Developer / AI Integration Engineer',
    company: 'DocuBot',
    companyLink: 'https://www.docubot.app/',
    slug: 'docubot',
    time: 'July 2024 - Present',
    location: 'Remote',
    summary: 'AI chat for asking questions of your own documents.',
    duties: [
      'Won 2nd place in the PapaReact 3-Day Full Stack SaaS Challenge against 4,000 contestants',
      'Built document search with Pinecone and LangChain so answers come from the uploaded file',
      'Added rate limiting, Firebase storage, Stripe subscriptions and formatted, syntax-highlighted answers',
      'Recognized as the most helpful participant for helping fellow developers fix bugs',
    ],
  },
  {
    position: 'Next.js Developer / API Developer',
    company: 'Sustain the Scoop',
    companyLink: 'https://scoop-sustain.vercel.app/',
    slug: 'scoop-sustain',
    time: 'June 2024 - Present',
    location: 'Remote',
    summary:
      'Funding platform for creators, focused on suppressed and censored journalists.',
    duties: [
      'Built the platform with Next.js 15, TypeScript and MongoDB',
      'Built creator profiles, and a dashboard for revenue, supporters and fundraising progress',
      'Added tips, subscriptions and merchandise sales',
      'Stored images and documents in AWS S3',
    ],
  },
];

// Online stores, newest first. The last three have no dates on record.
const stores = [
  {
    position: 'Shopify Developer & SEO Specialist',
    company: 'Gamers Guild AZ',
    companyLink: 'https://gamersguildaz.com/',
    slug: 'gamers-guild-az',
    time: 'August 2023 - January 2024',
    location: 'Remote',
    duties: [
      'Developed and optimized the Shopify store, raising sales by 25%',
      'Improved SEO, increasing organic traffic by 40%',
      'Customized the theme to match the brand and load faster',
      'Automated email campaigns that raised customer retention by 15%',
    ],
  },
  {
    position: 'Shopify Developer & UI/UX Designer',
    company: 'Trinity Hobby',
    companyLink: 'https://trinityhobby.com/',
    slug: 'trinity-hobby',
    time: 'April 2022 - February 2023',
    location: 'Remote',
    duties: [
      'Redesigned the Shopify store, raising customer satisfaction by 30%',
      'Connected third-party apps to streamline operations',
      'Ran A/B tests to improve conversion rates',
      'Made the store fully responsive, increasing mobile traffic by 25%',
    ],
  },
  {
    position: 'Shopify Developer & Content Manager',
    company: 'El-Rey Comics',
    companyLink: '',
    slug: 'el-rey-comics',
    time: 'Winter 2021',
    location: 'Remote',
    duties: [
      'Built and maintained the Shopify store',
      'Managed product listings, increasing online sales by 20%',
      'Planned content marketing and SEO to bring in traffic',
    ],
  },
  {
    position: 'WordPress Developer & E-Commerce Consultant',
    company: 'Third Eye Comics',
    companyLink: 'https://thirdeyecomics.com/',
    slug: 'third-eye-comics',
    time: 'Summer 2021',
    location: 'Remote',
    duties: [
      'Designed and launched a custom WordPress site with WooCommerce',
      'Improved SEO, increasing site traffic by 35%',
      'Built a content system that simplified product updates and promotions',
    ],
  },
  {
    position: 'Developer & Owner',
    company: 'Steven Watkins Photography',
    companyLink: 'https://www.stevenwatkinsphotography.com/',
    slug: 'sw-photography',
    time: '2017 - 2022, 2023 - 2025',
    location: 'Remote',
    duties: [
      'Moved the portfolio off Wix and added a store where prints are made on demand and shipped by the supplier',
      'Improved SEO and content, increasing site traffic by 30%',
      'Rebuilt it from 2023 in Next.js and TypeScript, with galleries and a blog managed in Sanity',
      'Added a full shop for prints, presets, LUTs and digital bundles, with order and download tracking',
    ],
  },
  {
    position: 'BigCommerce Developer & Digital Marketing Specialist',
    company: 'Star City Games',
    companyLink: 'https://starcitygames.com/',
    slug: 'star-city-games',
    location: 'Remote',
    duties: [
      'Led the move from Shopify to BigCommerce, improving site efficiency by 20%',
      'Ran targeted marketing campaigns that improved conversion rates by 18%',
      'Customized the BigCommerce theme to match the brand',
    ],
  },
  {
    position: 'E-Commerce Developer & Social Media Strategist',
    company: 'Fable Hobby',
    companyLink: '',
    slug: 'fable-hobby',
    location: 'Remote',
    duties: [
      'Designed and launched a responsive Shopify store, increasing mobile sales by 35%',
      'Ran social media that grew community engagement by 50%',
      'Connected inventory management to streamline order fulfillment',
      'Improved site speed and SEO, with a 30% rise in search rankings',
    ],
  },
  {
    position: 'Next.js Developer & API Integration Specialist',
    company: 'Alchemy Collectibles',
    companyLink: '',
    location: 'Remote',
    duties: [
      'Built a Next.js storefront on the Wix e-commerce APIs',
      'Wrote the integration for inventory, orders and payments',
      'Monitored performance and fixed problems as they came up',
    ],
  },
];

export const experience = [
  { id: 'companies', title: 'Experience', jobs: companies },
  { id: 'products', title: 'Products', jobs: products },
  { id: 'stores', title: 'Online Stores', jobs: stores },
];

// Work from the resumes that has no page of its own on this site.
export const extraWork = [
  {
    title: 'UfP Exchange',
    description:
      'Civic advocacy and campaign platform with a 28-type Sanity schema, 2025',
  },
  {
    title: "McDonald's UI/UX rework",
    description:
      'Front-end rework and store locator improvements, made for a bid',
  },
  { title: 'NimbusAI', description: 'AI weather analysis platform' },
];

export const education = [
  {
    type: 'Online Courses',
    time: '2023 - 2025',
    location: 'Internet',
    info: [
      'Full Stack Zero to Hero',
      'Full Stack Zero to Hero 2.0',
      'Hugging Face AI Agents Course',
      'Next JS & Open AI / GPT: Next-generation Next JS & AI apps',
      'Vector Databases for Embeddings with Pinecone',
      'Web Dev Simplified',
      'Next.js Bootcamp',
      'Tech Accelerator from Coding Phase',
    ],
  },
  {
    type: 'Full Sail University',
    time: '2018 - 2020',
    location: 'Winter Park, FL',
    info: [
      'Game Development Bachelors',
      'Application Development Fundamentals',
    ],
  },
  {
    type: 'Hinds Community College',
    time: '2007 - 2009',
    location: 'Pearl, MS',
    info: [
      'Dual majors in Sociology and Welding',
      "Dean's Scholar and President's List",
      'Member of Alpha Kappa Alpha Beta',
    ],
  },
];
