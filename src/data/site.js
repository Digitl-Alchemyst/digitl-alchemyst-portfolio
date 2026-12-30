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

// The UnTelevised family. The first entry is the lead card.
export const flagships = [
  {
    title: 'UnTelevised Media',
    tag: 'Flagship',
    img: '/work/untelevised-media-home.webp',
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
    tag: 'Live streaming',
    img: '/work/untelevised-live-home.webp',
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
    tag: 'Internet radio',
    img: '/work/resistance-radio-home.webp',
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
    tag: 'Book imprint, built into UnTelevised Media',
    img: '/work/hurriya-publications-home.webp',
    alt: 'Hurriya Publications bookstore page with its featured book',
    description:
      'The UnTelevised Media imprint and its bookstore. Browse by genre, save a wishlist, leave reviews and buy books or tip the author.',
    how: 'Titles are managed in the same CMS as the news site. Stripe takes payment and collects a shipping address for print orders, and digital editions go to a download vault.',
    tech: ['Next.js 16', 'Sanity', 'Supabase', 'Stripe'],
    url: 'https://untelevised.media/bookstore',
    cta: 'Visit the bookstore',
  },
];

export const primaryBusinesses = [
  {
    title: 'Decima Tech Solutions',
    tag: 'Low voltage & IT infrastructure',
    img: '/work/decima.webp',
    description:
      'Networking, security systems and audio-visual installs for businesses and homes across the Southeast. I designed the brand and built the site, including services, a project gallery, a blog and estimate requests.',
    tech: ['Next.js', 'TypeScript', 'Sanity', 'Tailwind CSS'],
    url: 'https://www.decimatech.com',
    cta: 'Visit Decima Tech',
  },
  {
    title: 'Steven Watkins Photography',
    tag: 'Landscape photography & photojournalism',
    img: '/work/swphoto.webp',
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
    tag: 'AI automation & consulting',
    img: '/work/axynite.webp',
    description:
      'Marketing and booking platform for an AI automation consultancy, with case studies, a blog and a consultation flow.',
    tech: ['Next.js 16', 'Sanity', 'Clerk', 'Stripe'],
    url: 'https://ai-alchemy.vercel.app',
    cta: 'Visit Axynite',
  },
];

export const clientWork = [
  {
    title: 'The Ex-Bankers Toolkit',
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
    tag: 'E-commerce',
    img: '/work/resellflips-home.webp',
    description:
      'Storefront and content site for liquidation and returns boxes aimed at resellers, with scheduled content publishing.',
    tech: ['React', 'Vite', 'Supabase'],
    note: 'This client project is no longer active. The site is up as a demo only.',
    url: 'https://resellflips-demo.vercel.app',
    cta: 'View the demo',
  },
  {
    title: 'Daily Cup of AI',
    tag: 'Publishing',
    img: '/work/daily-cup-of-ai-newsletter.webp',
    alt: 'Newsletter page of Daily Cup of AI',
    description:
      'AI news blog and newsletter with category pages and a custom editorial CMS.',
    tech: ['Next.js', 'TypeScript', 'Sanity'],
    note: 'This client project is no longer active. The site is up as a demo only.',
    url: 'https://daily-cup-of-ai-demo.vercel.app/newsletter/',
    cta: 'View the demo',
  },
];

export const liveApps = [
  {
    title: 'AccessVault',
    tag: 'Security',
    img: '/work/accessvault.webp',
    description:
      'Password and account manager for businesses, built on post-quantum encryption (ML-KEM and ML-DSA) and a zero-knowledge design.',
    tech: ['React 19', 'Supabase', 'Vite', 'Playwright'],
    url: 'https://accessvault.app',
    cta: 'Try AccessVault',
  },
  {
    title: 'DocuBot',
    tag: 'AI documents',
    award: '2nd place, PapaReact SaaS Challenge',
    img: '/work/docubot.webp',
    description:
      'Upload a PDF and ask it questions. Answers come from your own document using retrieval with re-ranking.',
    tech: ['Next.js', 'LangChain', 'Pinecone', 'Firebase', 'Stripe'],
    url: 'https://www.docubot.app',
    cta: 'Chat with a PDF',
  },
  {
    title: 'ContentPilot',
    tag: 'AI content',
    award: '1st place, PapaReact AI Agent Challenge',
    img: '/work/contentpilot.webp',
    description:
      'An AI agent that turns a video into blog posts, social posts, titles, transcripts and thumbnails.',
    tech: ['Next.js', 'Convex', 'Clerk', 'AI SDK'],
    url: 'https://www.content-pilot.ai',
    cta: 'Try ContentPilot',
  },
  {
    title: 'Catch Lunch',
    tag: 'Android app',
    award: '28th of 2,600+, notJustHackathon',
    img: '/work/catchlunch.webp',
    description:
      'Group lunch without the email chain: vote on a restaurant, split the bill and share rides.',
    tech: ['React Native', 'Expo', 'Supabase'],
    url: 'https://www.catch-lunch.com',
    cta: 'Get the app',
  },
  {
    title: 'Bot Forge',
    tag: 'AI chatbots',
    img: '/work/botforge.webp',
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
    tag: 'Coming March 13, 2027',
    description:
      'A family history app for exploring your tree as landscape, portrait, fan and descendant charts, with a what-if view that passes surnames down the maternal line.',
    tech: ['Next.js', 'React', 'Supabase'],
    url: 'https://roots-tree.vercel.app',
  },
  {
    title: 'QuickMenu',
    tag: 'Coming soon',
    img: '/work/quickmenu.webp',
    description:
      'Restaurant menus that owners create online and customers open by scanning a QR code.',
    tech: ['Next.js', 'Supabase'],
    url: 'https://quick-menu.vercel.app',
    cta: 'Take an early look',
  },
  {
    title: 'Sync Station',
    tag: 'Coming soon',
    description:
      'Capture, share and set up development environments. A desktop app scans the tools and settings on one machine so they can be matched on another.',
    tech: ['Next.js', 'Electron', 'Supabase'],
    url: null,
  },
];

export const addons = [
  {
    title: 'Azeroth Atlas',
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
    tag: 'Group finder',
    description:
      'A filterable group browser: search by role, level and text, then invite or request to join from the list. Works with the minimap and Titan Panel.',
    tech: ['Lua'],
    url: 'https://www.curseforge.com/wow/addons/looking-for-group-forever',
    github: 'https://github.com/Digitl-Alchemyst/lfg-forever',
    cta: 'Get it on CurseForge',
  },
];

const gh = (repo) => `https://github.com/Digitl-Alchemyst/${repo}`;
const yt = (id) => `https://www.youtube.com/watch?v=${id}`;

// Demos and learning projects. A missing `demo` means the old demo is offline.
export const projects = [
  {
    title: 'Vagablog',
    description: 'Travel blog written by an AI',
    img: '/projects/vagablog.webp',
    demo: 'https://vagablog.vercel.app',
  },
  {
    title: 'Checkmate',
    description: 'AI-powered to-do list and planner',
    img: '/projects/checkmate.webp',
    demo: 'https://checkmate-ai.vercel.app',
    yt: yt('L9NYGsUa5Gc'),
  },
  {
    title: 'Scoop Sustain',
    description: 'Crowdfunding for creators',
    img: '/projects/scoopsustain.webp',
    demo: 'https://scoop-sustain.vercel.app',
  },
  {
    title: 'Wander Lodge',
    description: 'Vacation rental marketplace',
    img: '/projects/wanderlodge.webp',
    demo: 'https://wander-lodge.vercel.app',
    yt: yt('Ir8OFrlm4dc'),
  },
  {
    title: 'Regal Stream',
    description: 'AI movie recommendations',
    img: '/projects/regalstream.webp',
    demo: 'https://regal-stream.vercel.app',
    github: gh('regal-stream'),
  },
  {
    title: 'Travel Pass',
    description: 'Travel booking search',
    img: '/projects/travelpass.webp',
    demo: 'https://travel-pass-beige.vercel.app',
    github: gh('travel-pass'),
    yt: yt('ZtPs9kD9ExY'),
  },
  {
    title: 'Dashy',
    description: 'Admin dashboard with charts and calendars',
    img: '/projects/dashy.webp',
    demo: 'https://dashy-mauve-seven.vercel.app',
    github: gh('Dashy'),
  },
  {
    title: 'Google Shopping',
    description: 'Shopping search clone',
    img: '/projects/googleshop.webp',
    demo: 'https://google-shopping.vercel.app',
    github: gh('google-shopping'),
    yt: yt('L9NYGsUa5Gc&t=51s'),
  },
  {
    title: "Men's Wearhouse",
    description: 'Storefront clone',
    img: '/projects/menswearhouse1.webp',
    demo: 'https://mens-wearhouse.vercel.app',
    github: gh('mens-wearhouse'),
  },
  {
    title: 'Gypsy v1',
    description: 'ChatGPT clone, my first JavaScript project',
    img: '/projects/gypsyv1.webp',
    demo: 'https://gypsy-client.vercel.app',
    github: gh('Gypsy-v1.1'),
  },
  {
    title: 'Cloud Stash',
    description: 'Cloud file storage',
    img: '/projects/cloudstash.webp',
    github: gh('cloud-stash'),
  },
  {
    title: 'Gypsy',
    description: 'ChatGPT clone, rebuilt in Next.js',
    img: '/projects/gypsy.webp',
    github: gh('gypsy'),
  },
  {
    title: 'Town Square',
    description: 'Social network clone',
    img: '/projects/townsquare.webp',
    github: gh('town-square'),
  },
  {
    title: 'Project Indigo',
    description: 'MERN admin dashboard',
    img: '/projects/indigo.webp',
    github: gh('Project-Indigo'),
  },
  {
    title: 'Dynamo',
    description: 'React admin dashboard',
    img: '/projects/dynamo.webp',
    github: gh('Dynamo'),
    yt: yt('nbFMtd9wqmQ'),
  },
  {
    title: 'API PretEnd Point',
    description: 'Mock API server for front-end work',
    img: '/projects/apipretend.webp',
    github: gh('API-PretEnd-Point'),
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
