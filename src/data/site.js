// All site content that changes often lives here: contact details, businesses,
// client work, live apps, addons, projects and awards.
// Leave `url` null when a site isn't reachable; cards then show no link.

export const contact = {
  email: 'digitalalchemiststudios@gmail.com',
  phone: '(601) 387-2021',
  phoneHref: 'tel:+16013872021',
  smsHref: 'sms:+16013872021',
  site: 'https://www.alchemyst.digital',
  linkTree: 'https://www.flowcode.com/page/digitalalchemyst',
  resume: '/Steven-Watkins-Resume.pdf',
};

// Every item below has a `slug`: its own page is at /projects/<slug>, with the
// long text, videos and extra screenshots kept in details.js.
export const projectPath = (slug) => `/projects/${slug}/`;

// The UnTelevised family. The first entry is the lead card.
export const flagships = [
  {
    title: 'UnTelevised Media',
    slug: 'untelevised-media',
    tag: 'Flagship',
    img: '/shots/untelevised-media-home.webp',
    alt: 'UnTelevised Media home page with breaking alerts and the lead story',
    description:
      'An independent news platform I build and run end to end. Read reporting by topic, follow breaking alerts and fact checks, or browse music and lyrics.',
    how: 'Stories are edited in a Sanity newsroom CMS and published through Next.js. Contributors pitch, file and track earnings in their own portal, and Stripe handles memberships.',
    tech: ['Next.js 16', 'React 19', 'Sanity', 'Supabase', 'Clerk', 'Stripe'],
    url: 'https://untelevised.media',
    cta: 'Read UnTelevised Media',
  },
  {
    title: 'UnTelevised Live',
    slug: 'untelevised-live',
    tag: 'Live streaming',
    img: '/shots/untelevised-live-home.webp',
    alt: 'UnTelevised Live home page showing its off-air screen',
    description:
      'Live streams from YouTube, Twitch, TikTok, Facebook and more in one place, with live chat beside them. Anyone can submit a stream.',
    how: 'When a broadcast is on, moderators feature one stream or build a wall of several at once. Between broadcasts the player shows an off-air screen.',
    tech: ['Next.js 16', 'TypeScript', 'HLS.js', 'WebSocket', 'Cloudflare'],
    url: 'https://untelevised.live',
    cta: 'Open UnTelevised Live',
  },
  {
    title: 'Resistance Radio',
    slug: 'resistance-radio',
    tag: 'Internet radio',
    img: '/shots/resistance-radio-home.webp',
    alt: 'Resistance Radio home page with the live player and recently played tracks',
    description:
      'A music station in the browser. Press play to listen, see what is on now and what just played, and check the show schedule.',
    how: 'AzuraCast runs the station and its playlists. The custom player refreshes track details every 15 seconds and reconnects if the stream drops.',
    tech: ['Next.js 15', 'TypeScript', 'AzuraCast', 'Web Audio API'],
    url: 'https://radio.untelevised.live',
    cta: 'Listen to the radio',
  },
  {
    title: 'Hurriya Publications',
    slug: 'hurriya-publications',
    tag: 'Book imprint, built into UnTelevised Media',
    img: '/shots/hurriya-publications-bookstore.webp',
    alt: 'Hurriya Publications bookstore page with its featured book',
    description:
      'The UnTelevised Media imprint and its bookstore. Browse by genre, save a wishlist, leave reviews and buy books or tip the author.',
    how: 'Titles are managed in the same CMS as the news site. Stripe takes payment and collects a shipping address for print orders, and digital editions go to a download vault.',
    tech: ['Next.js 16', 'Sanity', 'Supabase', 'Stripe'],
    url: 'https://untelevised.media/bookstore',
    cta: 'Visit the bookstore',
  },
  {
    title: 'Tyler',
    slug: 'tyler',
    tag: 'AI newsroom agent',
    img: '/shots/tyler-author.webp',
    alt: "Tyler Durden's author page, labelled as an AI editorial and research agent",
    description:
      'The AI political analyst on the UnTelevised Media team. Tyler watches beats, digs into stories, checks facts and writes under its own clearly labelled byline.',
    how: 'Tyler runs as an autonomous agent with a skill for each newsroom job. Finished pieces go into the CMS as drafts, and a human editor approves them before they publish.',
    tech: ['OpenClaw', 'AI agents', 'Qdrant', 'Sanity'],
    url: 'https://untelevised.media/author/tyler-durden/',
    cta: 'Read Tyler’s work',
  },
];

// Sites built for organizations in the UnTelevised network.
export const networkClients = [
  {
    title: 'San Patricios',
    slug: 'san-patricios',
    tag: 'Community organization',
    img: '/shots/san-patricios-home.webp',
    description:
      'Public site and private member platform for a community organization: its history and programs, donations by cause, and an application to join.',
    tech: ['Next.js 16', 'React 19', 'Convex', 'Stripe'],
    url: 'https://sanpatricios.org',
    cta: 'Visit San Patricios',
  },
  {
    title: 'Global Intifada',
    slug: 'global-intifada',
    tag: 'Campaign tracker',
    img: '/shots/global-intifada-categories.webp',
    description:
      'A tracker for Palestine solidarity campaigns: flotillas, marches, encampments, email and phone actions, and vetted places to donate.',
    tech: ['Next.js 15', 'TypeScript', 'Sanity', 'Sentry'],
    url: 'https://www.globalintifada.org',
    cta: 'Visit Global Intifada',
  },
];

export const primaryBusinesses = [
  {
    title: 'Decima Tech Solutions',
    slug: 'decima-tech',
    tag: 'Low voltage & IT infrastructure',
    img: '/shots/decima-tech-home.webp',
    description:
      'Networking, security systems and audio-visual installs for businesses and homes across the Southeast. I designed the brand and built the site, including services, a project gallery, a blog and estimate requests.',
    tech: ['Next.js', 'TypeScript', 'Sanity', 'Tailwind CSS'],
    url: 'https://www.decimatech.com',
    cta: 'Visit Decima Tech',
  },
  {
    title: 'Steven Watkins Photography',
    slug: 'sw-photography',
    tag: 'Landscape photography & photojournalism',
    img: '/shots/sw-photography-home.webp',
    description:
      'My photography business: galleries, a blog and an online shop on one custom site, managed from its own CMS.',
    tech: ['Next.js 15', 'TypeScript', 'Sanity', 'Clerk'],
    url: 'https://www.stevenwatkinsphotography.com',
    cta: 'Visit SW Photography',
  },
];

export const otherBusinesses = [
  {
    title: 'Axynite Solutions',
    slug: 'axynite',
    tag: 'AI automation & consulting',
    img: '/shots/axynite-home.webp',
    description:
      'Marketing and booking platform for an AI automation consultancy, with case studies, a blog and a consultation flow.',
    tech: ['Next.js 16', 'Sanity', 'Clerk', 'Stripe'],
    url: 'https://ai-alchemy.vercel.app',
    cta: 'Visit Axynite',
  },
];

export const clientWork = [
  {
    title: 'All Run',
    slug: 'all-run',
    tag: 'Website & mobile app',
    img: '/shots/all-run-home.webp',
    alt: 'All Run on four phones: home, events, a team goal and a run, with sample data',
    description:
      'A team app for cross country runners and coaches: log runs, plan practices and meets, chase team goals and climb the leaderboard.',
    tech: ['React Native', 'Expo', 'Supabase', 'Strava'],
    note: 'This client project is no longer active.',
    url: null,
  },
  {
    title: 'The Ex-Bankers Toolkit',
    slug: 'ex-bankers-toolkit',
    tag: 'Finance',
    moreShots: [
      {
        src: '/work/exbanker-refinance-calculator.webp',
        alt: 'Refinance calculator with sample numbers',
      },
      {
        src: '/work/exbanker-dti-calculator.webp',
        alt: 'Debt-to-income calculator with sample numbers',
      },
    ],
    description:
      'Purchase, refinance and debt-to-income calculators plus a personal finance blog, written by a former mortgage banker.',
    tech: ['Next.js', 'TypeScript', 'Sanity'],
    note: 'This client project is no longer active. The site is up as a demo only.',
    url: 'https://ex-banker.vercel.app/calculators/purchase/',
    cta: 'View the demo',
  },
  {
    title: 'ResellFlips',
    slug: 'resellflips',
    tag: 'E-commerce',
    img: '/shots/resellflips-home.webp',
    description:
      'Storefront and content site for liquidation and returns boxes aimed at resellers, with scheduled content publishing.',
    tech: ['React', 'Vite', 'Supabase'],
    note: 'This client project is no longer active. The site is up as a demo only.',
    url: 'https://resellflips-demo.vercel.app',
    cta: 'View the demo',
  },
  {
    title: 'Daily Cup of AI',
    slug: 'daily-cup-of-ai',
    tag: 'Publishing',
    img: '/shots/daily-cup-of-ai-newsletter.webp',
    alt: 'Newsletter page of Daily Cup of AI',
    description:
      'AI news blog and newsletter with category pages and a custom editorial CMS.',
    tech: ['Next.js', 'TypeScript', 'Sanity'],
    note: 'This client project is no longer active. The site is up as a demo only.',
    url: 'https://daily-cup-of-ai-demo.vercel.app/newsletter/',
    cta: 'View the demo',
  },
  {
    title: 'InspireGem',
    slug: 'inspiregem',
    tag: 'Payments & backend',
    img: '/shots/inspiregem-home.webp',
    description:
      'An AI writing tool with free and paid plans. I set up the payments and backend services for the client.',
    tech: ['Next.js', 'Stripe', 'Firebase', 'Google Gemini'],
    url: 'https://inspiregem.vercel.app',
    cta: 'Visit InspireGem',
  },
];

// Client work for game, hobby and comic shops. The screenshots show the stores
// as they are today, which may not be how I left them.
const storeNote =
  'The screenshot shows the store today. It may have changed since my work.';

export const gameStores = [
  {
    title: 'Trinity Hobby',
    slug: 'trinity-hobby',
    tag: 'Hobby shop in Canada',
    img: '/shots/trinity-hobby-home.webp',
    description:
      'Redesigned the Shopify store so it is easier to shop, tested changes with A/B tests and made it work well on phones.',
    tech: ['Shopify', 'UI/UX design', 'A/B testing'],
    note: storeNote,
    url: 'https://trinityhobby.com',
    cta: 'Visit Trinity Hobby',
  },
  {
    title: 'Third Eye Comics',
    slug: 'third-eye-comics',
    tag: 'Comics, games & toys',
    img: '/shots/third-eye-comics-home.webp',
    description:
      'Designed and launched a custom WordPress site with a WooCommerce store, and advised on getting more sales from it.',
    tech: ['WordPress', 'WooCommerce', 'SEO'],
    note: storeNote,
    url: 'https://thirdeyecomics.com',
    cta: 'Visit Third Eye Comics',
  },
  {
    title: 'Star City Games',
    slug: 'star-city-games',
    tag: 'Trading card games',
    img: '/shots/star-city-games-home.webp',
    description:
      'Led the move from Shopify to BigCommerce, customized the theme and ran targeted marketing campaigns.',
    tech: ['BigCommerce', 'Shopify', 'Digital marketing'],
    note: storeNote,
    url: 'https://starcitygames.com',
    cta: 'Visit Star City Games',
  },
  {
    title: 'Gamers Guild AZ',
    slug: 'gamers-guild-az',
    tag: 'Board games, miniatures & cards',
    img: '/shots/gamers-guild-az-home.webp',
    description:
      'Developed and tuned the Shopify store, with a customized theme, better search rankings and automated email campaigns.',
    tech: ['Shopify', 'SEO', 'Email marketing'],
    note: storeNote,
    url: 'https://www.gamersguildusa.com',
    cta: 'Visit Gamers Guild',
  },
  {
    title: 'El-Rey Comics',
    slug: 'el-rey-comics',
    tag: 'Comic shop',
    description:
      'Built and maintained the Shopify store, managed its product listings and planned the content that brought people in.',
    tech: ['Shopify', 'Content marketing', 'SEO'],
    note: 'The store has since moved to a new site.',
    url: null,
  },
  {
    title: 'Fable Hobby',
    slug: 'fable-hobby',
    tag: 'Hobby & card shop',
    description:
      'Designed and launched a responsive Shopify store, connected its inventory and grew its community on social media.',
    tech: ['Shopify', 'Inventory management', 'Social media'],
    note: 'The store is offline right now.',
    url: null,
  },
];

export const liveApps = [
  {
    title: 'AccessVault',
    slug: 'accessvault',
    tag: 'Security',
    img: '/shots/accessvault-home.webp',
    description:
      'Password and account manager for businesses, built on post-quantum encryption (ML-KEM and ML-DSA) and a zero-knowledge design.',
    tech: ['React 19', 'Supabase', 'Vite', 'Playwright'],
    url: 'https://accessvault.app',
    cta: 'Try AccessVault',
  },
  {
    title: 'DocuBot',
    slug: 'docubot',
    tag: 'AI documents',
    award: '2nd place, PapaReact SaaS Challenge',
    img: '/shots/docubot-home.webp',
    description:
      'Upload a PDF and ask it questions. Answers come from your own document using retrieval with re-ranking.',
    tech: ['Next.js', 'LangChain', 'Pinecone', 'Firebase', 'Stripe'],
    url: 'https://www.docubot.app',
    cta: 'Chat with a PDF',
  },
  {
    title: 'ContentPilot',
    slug: 'contentpilot',
    tag: 'AI content',
    award: '1st place, PapaReact AI Agent Challenge',
    img: '/shots/contentpilot-home.webp',
    description:
      'An AI agent that turns a video into blog posts, social posts, titles, transcripts and thumbnails.',
    tech: ['Next.js', 'Convex', 'Clerk', 'AI SDK'],
    url: 'https://www.content-pilot.ai',
    cta: 'Try ContentPilot',
  },
  {
    title: 'Catch Lunch',
    slug: 'catch-lunch',
    tag: 'Android app',
    award: '28th of 2,600+, notJustHackathon',
    img: '/shots/catch-lunch-home.webp',
    description:
      'Group lunch without the email chain: vote on a restaurant, split the bill and share rides.',
    tech: ['React Native', 'Expo', 'Supabase'],
    url: 'https://www.catch-lunch.com',
    cta: 'Get the app',
  },
  {
    title: 'Bot Forge',
    slug: 'bot-forge',
    tag: 'AI chatbots',
    img: '/shots/bot-forge-home.webp',
    description:
      'Build a chatbot from your own knowledge base and embed it on any website with a single line of code. In beta.',
    tech: ['Next.js', 'OpenAI', 'Clerk', 'Stripe'],
    url: 'https://bot-forge-psi.vercel.app',
    cta: 'Join the beta',
  },
];

export const upcomingApps = [
  {
    title: 'Roots',
    slug: 'roots',
    img: '/shots/roots-home.webp',
    tag: 'Coming March 13, 2027',
    description:
      'A family history app for exploring your tree as landscape, portrait, fan and descendant charts, with a what-if view that passes surnames down the maternal line.',
    tech: ['Next.js', 'React', 'Supabase'],
    url: 'https://roots-tree.vercel.app',
  },
  {
    title: 'QuickMenu',
    slug: 'quickmenu',
    tag: 'Coming soon',
    img: '/shots/quickmenu-home.webp',
    description:
      'Restaurant menus that owners create online and customers open by scanning a QR code.',
    tech: ['Next.js', 'Supabase'],
    url: 'https://quickmenu-app.vercel.app',
    cta: 'Take an early look',
  },
  {
    title: 'Sync Station',
    slug: 'sync-station',
    tag: 'Coming soon',
    img: '/shots/sync-station-home.webp',
    description:
      'Capture, share and set up development environments. A desktop app scans the tools and settings on one machine so they can be matched on another.',
    tech: ['Next.js', 'Electron', 'Supabase'],
    url: null,
  },
];

export const addons = [
  {
    title: 'Azeroth Atlas',
    slug: 'azeroth-atlas',
    tag: 'Map & questing',
    img: '/addons/azeroth-atlas.webp',
    logo: '/addons/azeroth-atlas-logo.webp',
    description:
      'One map, minimap, quest tracker and dungeon journal for WoW Forever, with route guidance, gathering nodes and 15 map themes.',
    tech: ['Lua', 'Python tooling'],
    url: 'https://www.curseforge.com/wow/addons/azeroth-atlas',
    github: 'https://github.com/Digitl-Alchemyst/azeroth-atlas',
    cta: 'Get it on CurseForge',
  },
  {
    title: 'Looking for Group Forever',
    slug: 'lfg-forever',
    tag: 'Group finder',
    description:
      'A filterable group browser: search by role, level and text, then invite or request to join from the list. Works with the minimap and Titan Panel.',
    tech: ['Lua'],
    url: 'https://www.curseforge.com/wow/addons/looking-for-group-forever',
    github: 'https://github.com/Digitl-Alchemyst/lfg-forever',
    cta: 'Get it on CurseForge',
  },
  {
    title: 'Habla Ingles Forever',
    slug: 'habla-ingles-forever',
    tag: 'Chat translator',
    description:
      'Shows Spanish chat in English under the original line, and sends what you type in Spanish when you switch it on.',
    tech: ['Lua', 'Python tooling'],
    note: 'Coming soon to CurseForge.',
    url: null,
  },
];

const gh = (repo) => `https://github.com/Digitl-Alchemyst/${repo}`;
const yt = (id) => `https://www.youtube.com/watch?v=${id}`;

// Demos and learning projects. A missing `demo` means the old demo is offline.
export const projects = [
  {
    title: 'Vagablog',
    slug: 'vagablog',
    description: 'Travel blog written by an AI',
    img: '/shots/vagablog-home.webp',
    demo: 'https://vagablog.vercel.app',
  },
  {
    title: 'Checkmate',
    slug: 'checkmate',
    description: 'AI-powered to-do list and planner',
    img: '/shots/checkmate-home.webp',
    demo: 'https://checkmate-ai.vercel.app',
  },
  {
    title: 'Scoop Sustain',
    slug: 'scoop-sustain',
    description: 'Crowdfunding for creators',
    img: '/projects/scoopsustain.webp',
  },
  {
    title: 'Wander Lodge',
    slug: 'wander-lodge',
    description: 'Vacation rental marketplace',
    img: '/shots/wander-lodge-home.webp',
    demo: 'https://wander-lodge.vercel.app',
    yt: yt('Ir8OFrlm4dc'),
  },
  {
    title: 'Regal Stream',
    slug: 'regal-stream',
    description: 'AI movie recommendations',
    img: '/shots/regal-stream-rows.webp',
    demo: 'https://regal-stream.vercel.app',
    github: gh('regal-stream'),
  },
  {
    title: 'Travel Pass',
    slug: 'travel-pass',
    description: 'Travel booking search',
    img: '/shots/travel-pass-home.webp',
    demo: 'https://travel-pass-beige.vercel.app',
    github: gh('travel-pass'),
    yt: yt('ZtPs9kD9ExY'),
  },
  {
    title: 'Dashy',
    slug: 'dashy',
    description: 'Admin dashboard with charts and calendars',
    img: '/shots/dashy-home.webp',
    demo: 'https://dashy-mauve-seven.vercel.app',
    github: gh('Dashy'),
  },
  {
    title: 'Google Shopping',
    slug: 'google-shopping',
    description: 'Shopping search clone',
    img: '/shots/google-shopping-home.webp',
    demo: 'https://google-shopping.vercel.app',
    github: gh('google-shopping'),
    yt: yt('L9NYGsUa5Gc'),
  },
  {
    title: "Men's Wearhouse",
    slug: 'mens-wearhouse',
    description: 'Storefront clone',
    img: '/shots/mens-wearhouse-home.webp',
    demo: 'https://mens-wearhouse.vercel.app',
    github: gh('mens-wearhouse'),
  },
  {
    title: 'Gypsy v1',
    slug: 'gypsy-v1',
    description: 'ChatGPT clone, my first JavaScript project',
    img: '/shots/gypsy-v1-home.webp',
    demo: 'https://gypsy-client.vercel.app',
    github: gh('Gypsy-v1.1'),
  },
  {
    title: 'Cloud Stash',
    slug: 'cloud-stash',
    description: 'Cloud file storage',
    img: '/projects/cloudstash.webp',
    github: gh('cloud-stash'),
  },
  {
    title: 'Gypsy',
    slug: 'gypsy',
    description: 'ChatGPT clone, rebuilt in Next.js',
    img: '/projects/gypsy.webp',
    github: gh('gypsy'),
  },
  {
    title: 'Town Square',
    slug: 'town-square',
    description: 'Social network clone',
    img: '/projects/townsquare.webp',
    github: gh('town-square'),
  },
  {
    title: 'Project Indigo',
    slug: 'project-indigo',
    description: 'MERN admin dashboard',
    img: '/projects/indigo.webp',
    github: gh('Project-Indigo'),
  },
  {
    title: 'Dynamo',
    slug: 'dynamo',
    description: 'React admin dashboard',
    img: '/shots/dynamo-home.webp',
    demo: 'https://dynamo-nine.vercel.app',
    github: gh('Dynamo'),
    yt: yt('nbFMtd9wqmQ'),
  },
  {
    title: 'API PretEnd Point',
    slug: 'api-pretend-point',
    description: 'Mock API server for front-end work',
    img: '/projects/apipretend.webp',
    github: gh('API-PretEnd-Point'),
  },
];

const zip = (repo, branch) => `${gh(repo)}/archive/refs/heads/${branch}.zip`;

// Free starters. `download` is GitHub's zip of the default branch; `demo` is
// the front page, for the ones that are hosted.
export const boilerplates = [
  {
    title: 'Next-Alchemy 15',
    slug: 'next-alchemy-15',
    tag: 'Next.js 15 starter',
    img: '/shots/next-alchemy-15-home.webp',
    description:
      'My newest starter: Next.js 15, React 19, shadcn/ui, a Sanity studio, custom Tailwind effects, testing and error tracking.',
    tech: ['Next.js 15', 'React 19', 'TypeScript', 'Sanity', 'Sentry'],
    github: gh('next-alchemy-15.0'),
    download: zip('next-alchemy-15.0', 'main'),
  },
  {
    title: 'Next-Alchemy 14.2',
    slug: 'next-alchemy-14-2',
    tag: 'Next.js 14 starter',
    img: '/shots/next-alchemy-14-2-home.webp',
    description:
      'The starter behind Bot Forge and ContentPilot, with shadcn/ui, dark mode, tests, and commit checks ready to go.',
    tech: ['Next.js 14', 'TypeScript', 'shadcn/ui', 'Jest'],
    demo: 'https://next-alchemy-14-2.vercel.app',
    github: gh('next-alchemy-14.2'),
    download: zip('next-alchemy-14.2', 'master'),
  },
  {
    title: 'Automation Stack',
    slug: 'automation-stack',
    tag: 'Self-hosted AI automation',
    img: '/shots/automation-stack-home.webp',
    alt: 'Private Cloud Automation Stack video cover with the n8n, Flowise, Qdrant, Prometheus and Grafana logos',
    description:
      'Run your own AI automation server: n8n, Flowise and Qdrant with monitoring and automatic HTTPS, started with one Docker command.',
    tech: ['Docker', 'n8n', 'Flowise', 'Qdrant', 'Grafana'],
    github: gh('Automation-Stack'),
    download: zip('Automation-Stack', 'main'),
    yt: yt('MaWEt5zYx2c&t=637s'),
    ytLabel: 'Tutorial',
  },
  {
    title: 'Next-Alchemy 14.1',
    slug: 'next-alchemy-14-1',
    tag: 'Next.js 14 starter',
    img: '/shots/next-alchemy-14-1-home.webp',
    description:
      'A lighter Next.js 14 base with TypeScript, Tailwind CSS, linting and formatting set up.',
    tech: ['Next.js 14', 'TypeScript', 'Tailwind CSS'],
    github: gh('next-alchemy-14.1'),
    download: zip('next-alchemy-14.1', 'main'),
  },
  {
    title: 'Next 13.5 Alchemy Base',
    slug: 'next-alchemy-13-5',
    tag: 'Next.js 13 starter',
    img: '/shots/next-alchemy-13-5-home.webp',
    description:
      'A Next.js 13.5 App Router base with Jest, React Testing Library, Husky and lint-staged.',
    tech: ['Next.js 13.5', 'TypeScript', 'Jest', 'Husky'],
    github: gh('next-13.5-alchemy-base'),
    download: zip('next-13.5-alchemy-base', 'master'),
  },
  {
    title: 'Next 13.4 Alchemy Boilerplate',
    slug: 'next-alchemy-13-4',
    tag: 'Next.js 13 starter',
    img: '/shots/next-alchemy-13-4-home.webp',
    description:
      'Where the series began: a Next.js 13.4 starter with a header, search bar and tests.',
    tech: ['Next.js 13.4', 'TypeScript', 'Jest', 'Tailwind CSS'],
    github: gh('next-13.4-alchemy-boilerplate'),
    download: zip('next-13.4-alchemy-boilerplate', 'master'),
  },
];

export const services = [
  {
    title: 'Business websites',
    description:
      'Fast, search-friendly sites with a CMS you can update yourself.',
  },
  {
    title: 'Web & mobile apps',
    description:
      'From idea to launch: accounts, payments, dashboards and real-time features.',
  },
  {
    title: 'AI & automation',
    description:
      'Chatbots trained on your content, AI agents, and workflows that remove busywork.',
  },
  {
    title: 'Brand & media',
    description:
      'Logos, graphics, photography and video that match the site they live on.',
  },
];

export const awards = [
  {
    place: '1st place',
    winner: '🥇 1st Place Winner',
    title: '3-Day AI Agent SaaS Challenge',
    host: 'PapaReact',
    sponsors: ['Clerk', 'Schematic', 'University of Code'],
    date: 'March 2025',
    detail:
      'Won with ContentPilot. Over 6,000 people entered and fewer than 250 finished.',
    prize: 'MacBook Pro M4, PAPA Diamond Lifetime Membership, Clerk swag pack',
    url: 'https://www.content-pilot.ai',
  },
  {
    place: '2nd place',
    winner: '🥈 2nd Place Winner',
    title: '3-Day Full Stack SaaS Challenge',
    host: 'PapaReact',
    sponsors: ['Clerk', 'University of Code'],
    date: 'August 2024',
    detail: 'Won with DocuBot, against 4,000 contestants.',
    prize:
      'Keychron K2 keyboard, PAPA Platinum Lifetime Membership, Clerk swag pack',
    url: 'https://www.docubot.app',
  },
  {
    place: '28th of 2,600+',
    title: 'notJustHackathon',
    host: 'notJustDev',
    sponsors: ['notJustDev'],
    date: 'December 2024',
    detail: 'Built Catch Lunch, my first mobile app, in a month.',
    url: 'https://www.catch-lunch.com',
  },
];

export const achievements = [
  'Recognized as the most helpful participant in both PapaReact challenges',
  'Core contributor to bolt.diy, the open-source AI app builder',
  'Two World of Warcraft addons published on CurseForge',
  "Dean's Scholar and President's List, Hinds Community College",
];
