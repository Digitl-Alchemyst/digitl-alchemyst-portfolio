// The long version of every project, shown on its own page at /projects/<slug>.
// Keys match the `slug` of an item in site.js.
//   overview  paragraphs            features  what it does
//   built     what I did / how      status    one line about where it stands
//   shots     [file in /public/shots, caption] for wide screenshots
//   phones    the same, for tall phone screenshots
//   videos    { id, title, start, external } - `external` opens YouTube, for
//             videos that don't allow playing on other sites
//   links     extra { label, url }  hero      main image, if not the card's

const details = {
  'untelevised-media': {
    status: 'Live. I founded it, build it and run it.',
    overview: [
      'UnTelevised Media is an independent news outlet covering conflict, accountability, human rights, technology, music and culture. I have rebuilt it three times: first in WordPress, then as a MERN blog, and now as a Next.js platform with its own newsroom.',
      'It is the center of a small network. UnTelevised Live carries broadcasts, Resistance Radio plays music, Hurriya Publications sells books, and an AI agent named Tyler works in the newsroom.',
    ],
    features: [
      'Breaking alerts that run across the top of the site',
      'Fact checks with a verdict on every claim',
      'News archive by year, topic pages and an editorial team directory',
      'Music section with songs and lyrics',
      'Contributor portal for pitches, drafts, publishing and earnings',
      'Memberships, accounts, comments and saved stories',
      'Light and dark themes',
    ],
    built: [
      'Designed the content model and a custom Sanity newsroom for editors',
      'Built a news ticker that pulls headlines straight from the CMS and is shared by the site header and live broadcasts',
      'Set up custom NGINX streaming for field-to-studio broadcasts',
      'Connected Stripe, Clerk and Supabase for payments, accounts and reader data',
    ],
    videos: [
      {
        id: 'o8jd6j5h5ZE',
        title:
          'Inside the Sanity newsroom that runs an earlier version of the site',
      },
    ],
    shots: [
      ['untelevised-media-breaking', 'Breaking news'],
      ['untelevised-media-factchecks', 'Fact checks with verdicts'],
      ['untelevised-media-archive', 'News archive by year'],
      ['untelevised-media-lyrics', 'Music and lyrics'],
    ],
    phones: [['untelevised-media-phone', 'Home page on a phone']],
  },
  'untelevised-live': {
    status: 'Live. The player shows an off-air screen between broadcasts.',
    overview: [
      'Live coverage of one event is usually scattered over five different platforms. UnTelevised Live brings those streams into one page with one chat, so viewers stop hunting for links.',
      'Moderators can put a single stream front and center or build a wall of several at once, and change the layout while people are watching.',
    ],
    features: [
      'Streams from YouTube, Twitch, TikTok, Facebook, Rumble and more',
      'Primary mode for one stream, wall mode for many',
      'Live chat with moderation, filters, warnings and appeals',
      'Public form for submitting a stream, with admin review',
      'Weekly schedule, archive and creator directory',
      'Admin dashboard for streams, users, roles and layouts',
    ],
    built: [
      'Static Next.js front end served from Cloudflare’s global network',
      'Serverless API on Cloudflare Functions, with R2 for files and KV for sessions',
      'Adaptive video with HLS.js and DASH.js',
      'Real-time chat over WebSockets',
    ],
    shots: [
      ['untelevised-live-schedule', 'Weekly broadcast schedule'],
      ['untelevised-live-submit', 'Submit a stream from any major platform'],
    ],
    phones: [['untelevised-live-phone', 'Player and chat on a phone']],
  },
  'resistance-radio': {
    status: 'Live and on the air.',
    overview: [
      'Resistance Radio is the network’s music station. Open the page, press play and you are listening. No app, no account.',
      'The look is a pirate broadcast terminal: neon type, scan lines and a signal readout, all wrapped around a player that has to keep working for hours.',
    ],
    features: [
      'Live player with the current track and recently played songs',
      'Track details refresh every 15 seconds',
      'Reconnects by itself if the stream drops',
      'Show schedule in the listener’s own time zone',
      'Audio visualizer driven by the live signal',
    ],
    built: [
      'Custom player on the Web Audio API',
      'AzuraCast behind the scenes for the station and playlists',
      'Original interface design and animation',
    ],
    shots: [['resistance-radio-schedule', 'Show schedule in local time']],
    phones: [['resistance-radio-phone', 'The player on a phone']],
  },
  'hurriya-publications': {
    status: 'Live inside UnTelevised Media.',
    overview: [
      'Hurriya Publications is the book imprint of UnTelevised Media. Its store lives inside the news site but has its own name, look and navigation.',
      'Readers can buy a print or digital edition, tip the author, and find everything they own in one download vault.',
    ],
    features: [
      'Browse by genre, with a featured title',
      'Print and digital editions',
      'Wishlist, reviews, orders and returns',
      'Download vault for digital books',
      'Tip the author directly',
      'Email list for new releases',
    ],
    built: [
      'Books managed in the same Sanity CMS as the newsroom',
      'Stripe checkout that collects a shipping address only for print',
      'A separate visual identity on shared code, so there is one site to maintain',
    ],
    shots: [['hurriya-publications-books', 'Genre filters and the book list']],
    phones: [['hurriya-publications-phone', 'The bookstore on a phone']],
  },
  tyler: {
    status: 'Working in the newsroom, with a public author page.',
    overview: [
      'Tyler is an AI agent with a job. It works as a political analyst for UnTelevised Media: following beats, researching stories, checking claims and writing drafts under its own byline.',
      'Readers always know who wrote what. Tyler’s author page is labelled as an AI agent and carries a transparency policy, and a person signs off before anything is published.',
    ],
    features: [
      'Monitors beats and puts together news briefs',
      'Investigates and analyzes stories, then writes them up',
      'Fact checks its own work and articles by human writers',
      'Finds images and drafts public records requests',
      'Prepares posts for X, Telegram, Facebook and Instagram',
      'Assists the human reporters with research',
    ],
    built: [
      'An agent on OpenClaw with a separate skill for each newsroom job',
      'Long-term memory in a Qdrant vector database',
      'A direct line into the Sanity CMS, where its work arrives as drafts',
      'Editor approval as a required step, not an option',
    ],
  },
  'decima-tech': {
    status: 'Live. I handle the brand, website and media.',
    overview: [
      'Decima Tech installs networks, security systems and audio-visual equipment for businesses and homes across the Southeast. I designed the logo and brand, then built the site that brings in the work.',
      'Real job photos and video do most of the selling, so the site is built around services and finished projects, with an estimate request never far away.',
    ],
    features: [
      'Service pages for networking, security, AV and more',
      'Gallery of completed projects',
      'Blog organized by topic',
      'Free estimate requests and a newsletter',
      'Chat assistant on every page',
    ],
    built: [
      'Brand identity and logo',
      'Next.js site with a Sanity CMS',
      'Search optimization and digital marketing',
      'On-site photography, video and ads',
    ],
    shots: [
      ['decima-tech-services', 'Services'],
      ['decima-tech-projects', 'Completed projects'],
      ['decima-tech-blog', 'Blog by topic'],
    ],
    phones: [['decima-tech-phone', 'Home page on a phone']],
  },
  'sw-photography': {
    status: 'Live. My own photography business.',
    overview: [
      'My home for landscape photography and photojournalism. It holds the galleries, a blog about gear and trips, and a shop for prints and presets.',
      'The black and white design keeps the interface quiet so the photographs carry the color.',
    ],
    features: [
      'Galleries for landscape, photojournalism, urban, astro, portrait and wildlife',
      'Blog with gear reviews, trips and tutorials',
      'Shop for prints, Lightroom presets and video LUTs',
      'Contact form',
    ],
    built: [
      'Next.js with a Sanity CMS for photos, posts and products',
      'Search metadata generated for every gallery and post',
      'Accounts with Clerk',
      'Image loading tuned for large photographs',
    ],
    shots: [
      ['sw-photography-gallery', 'Galleries by subject'],
      ['sw-photography-blog', 'Blog'],
      ['sw-photography-shop', 'Shop'],
    ],
    phones: [['sw-photography-phone', 'Galleries on a phone']],
  },
  axynite: {
    status: 'Live on its preview address.',
    overview: [
      'Axynite Solutions helps companies put AI and automation to work. The site explains the services, shows case studies and takes a paid consultation booking from start to finish.',
    ],
    features: [
      'Services, case studies and a blog',
      'Step-by-step booking: payment, project details, time slot, confirmation',
      'Search case studies by title, industry or technology',
      'Chat assistant on every page',
      'Light and dark themes',
    ],
    built: [
      'Brand and interface design',
      'Next.js with a Sanity CMS',
      'Stripe payments inside the booking flow',
      'Clerk accounts, spam protection and error tracking',
    ],
    shots: [
      ['axynite-services', 'Services'],
      ['axynite-casestudies', 'Case studies'],
    ],
    phones: [['axynite-phone', 'Home page on a phone']],
  },
  'san-patricios': {
    status: 'Live.',
    overview: [
      'San Patricios is a community of Irish, Mexican and Indigenous people and allies who carry forward the name of the Batallón de San Patricio. They run mutual aid, community defense and cultural education programs.',
      'The public site tells that story and gives people a way in. Behind the login, members have one private place to organize instead of a pile of group chats.',
    ],
    features: [
      'History, mission and program pages',
      'Donations to the general fund or a specific cause, once or monthly',
      'Membership application with human review',
      'Private member area with chat, events and operations',
      'Light and dark themes',
    ],
    built: [
      'Next.js 16 and React 19 with Convex for real-time data',
      'Google and email sign-in, single-use invitations and login limits',
      'Stripe for donations and Resend for email',
      'Visual design built from the flags and the 1840s history',
    ],
    shots: [
      ['san-patricios-history', 'The history of the battalion'],
      ['san-patricios-mission', 'Mission'],
      ['san-patricios-operations', 'Community programs'],
      ['san-patricios-donate', 'Donations by cause'],
      ['san-patricios-join', 'Membership application'],
    ],
    phones: [['san-patricios-phone', 'Home page on a phone']],
  },
  'global-intifada': {
    status: 'Live.',
    overview: [
      'Solidarity campaigns for Palestine are spread over hundreds of groups and channels. This site puts them in one tracker, so someone who wants to help can find an action in a minute or two.',
      'Everything is structured data in a CMS. One entry can feed a map, a directory, a counter and its own page.',
    ],
    features: [
      'Freedom flotilla missions with history and statistics',
      'Encampment tracker with a world map',
      'Marches and events: list, map and calendar, including repeating events',
      'Email and phone campaigns people can join from the page',
      'Vetted donation options, allies and journalists',
      'Public form for submitting new information',
    ],
    built: [
      'Next.js 15 with a Sanity studio for the editors',
      'Content models for campaigns, events, missions and organizations',
      'Search and filters across each directory',
      'Sentry for error tracking',
    ],
    hero: '/shots/global-intifada-home.webp',
    shots: [
      [
        'global-intifada-categories',
        'Campaign categories and featured campaigns',
      ],
      ['global-intifada-freedomflotilla', 'Freedom flotilla history'],
      ['global-intifada-marches', 'Marches and events'],
      ['global-intifada-cta', 'Email and phone campaigns'],
      ['global-intifada-donations', 'Vetted donation options'],
    ],
    phones: [['global-intifada-phone', 'Home page on a phone']],
  },
  'all-run': {
    status: 'This client project is no longer active.',
    overview: [
      'All Run is the app for cross country teams to track progress. Coaches see who is coming to practice and how the season is building, and runners see where they stand.',
      'Runs can be typed in by hand or brought over from Strava. Every one counts toward the team’s goals and the leaderboard.',
    ],
    features: [
      'Separate coach and student roles',
      'Teams that runners join with an invite code',
      'Practices and meets with attendance replies',
      'Team goals with individual progress',
      'Leaderboards by distance or pace: today, this week or all time',
      'Run log with distance, time and pace',
      'Strava connection',
    ],
    built: [
      'React Native and Expo, so one codebase covers iOS and Android',
      'Supabase for accounts, data and access rules',
      'Real-time updates, so changes appear without a refresh',
      'NativeWind for styling',
    ],
    phones: [
      ['all-run-dashboard', 'Home'],
      ['all-run-event', 'Event with attendance'],
      ['all-run-goal', 'Team goal'],
      ['all-run-leaderboard', 'Leaderboard'],
      ['all-run-run', 'Run details'],
      ['all-run-team', 'Team members'],
    ],
    shotsNote: 'The app is shown with sample data.',
  },
  'ex-bankers-toolkit': {
    status: 'No longer active. The site is up as a demo only.',
    hero: '/shots/ex-bankers-toolkit-home.webp',
    overview: [
      'A former mortgage banker wanted people to see what a lender would tell them, without the sales pitch. The toolkit does that with three calculators and a library of plain-language articles.',
      'Behind it I built an automation system in n8n that handled content, client discovery and outreach.',
    ],
    features: [
      'Purchase calculator with payment breakdown and amortization',
      'Refinance calculator with savings and break-even point',
      'Debt-to-income calculator with a safety rating',
      'Charts that update as you type',
      'Blog on loans, down payments and closing',
      'Downloadable guide',
    ],
    built: [
      'Next.js front end and calculator logic',
      'Sanity CMS connected to n8n for automated publishing',
      'Custom n8n nodes and workflows for lead research and follow-up',
    ],
    videos: [
      {
        id: '4Ah6GvIwVJA',
        title: 'The automated blog engine: n8n, AI writing and Sanity',
      },
    ],
    shots: [
      ['/work/exbanker-purchase-calculator', 'Purchase calculator'],
      ['/work/exbanker-refinance-calculator', 'Refinance calculator'],
      ['/work/exbanker-dti-calculator', 'Debt-to-income calculator'],
      ['ex-bankers-toolkit-blog', 'Blog by topic'],
    ],
  },
  resellflips: {
    status: 'No longer active. The site is up as a demo only.',
    overview: [
      'ResellFlips sold boxes of liquidation and returned goods to people who resell online. The store had to explain an unusual product, build trust and get buyers ready for the weekly drop.',
      'Free tools and articles brought in resellers before they were ready to buy.',
    ],
    features: [
      'Mystery box store with sizes and manifests',
      'Countdown to the next weekly drop',
      'Profit calculator, sell-through planner and shipping estimator',
      'Blog with scheduled publishing',
      'Accounts and checkout (turned off in the demo)',
    ],
    built: [
      'React and Vite front end with a Supabase back end',
      'Store, tools and content in one site',
      'Search-friendly pages for reseller topics',
    ],
    shots: [
      ['resellflips-products', 'Box sizes and prices'],
      ['resellflips-freeresellertools', 'Free reseller tools'],
      ['resellflips-blog', 'Blog'],
    ],
    phones: [['resellflips-phone', 'Home page on a phone']],
  },
  inspiregem: {
    status: 'Live. My part was the payments and backend services.',
    overview: [
      'InspireGem writes stories, articles and ideas with Google Gemini. People start on a free plan and upgrade when they need more.',
      'The client built the app. I came in to set up the payments and the backend services behind it.',
    ],
    features: [
      'Subscription checkout with Stripe',
      'Account upgraded automatically once a payment clears',
      'Free, Pro and Enterprise plans with monthly request limits',
      'Accounts and usage stored in Firebase',
    ],
    shots: [['inspiregem-about', 'What the product offers']],
    phones: [['inspiregem-phone', 'Home page on a phone']],
  },
  'daily-cup-of-ai': {
    status: 'No longer active. The site is up as a demo only.',
    overview: [
      'Daily Cup of AI covered artificial intelligence for business readers through a blog and an email newsletter, with consulting on the side.',
    ],
    features: [
      'Newsletter archive with every issue on the site',
      'Blog with five topic areas',
      'Consulting page with packages and pricing',
      'Team and author pages',
    ],
    built: [
      'Next.js front end with a custom Sanity editing setup',
      'Newsletter and blog managed in one place',
    ],
    shots: [
      ['daily-cup-of-ai-home', 'Home page'],
      ['daily-cup-of-ai-blog', 'Blog by topic'],
      ['daily-cup-of-ai-consulting', 'Consulting packages'],
    ],
    phones: [['daily-cup-of-ai-phone', 'Home page on a phone']],
  },
  'trinity-hobby': {
    status:
      'Client work, April 2022 to February 2023. The screenshot shows the store today, which may have changed since.',
    overview: [
      'Trinity Hobby is a Canadian hobby shop. I redesigned its Shopify store to be more intuitive.',
    ],
    built: [
      'Redesigned the store, raising customer satisfaction by 30%',
      'Made it fully responsive, increasing mobile traffic by 25%',
      'Ran A/B tests to improve conversion rates',
      'Connected third-party apps to streamline operations',
    ],
    builtTitle: 'What I did',
  },
  'third-eye-comics': {
    status:
      'Client work, summer 2021. The screenshot shows the store today, which may have changed since.',
    overview: [
      'Third Eye Comics sells comics, graphic novels, toys and games. I designed and launched its WordPress site and store.',
    ],
    built: [
      'Custom WordPress site with a WooCommerce store',
      'SEO work that increased site traffic by 35%',
      'A content system that simplified product updates and promotions',
      'Advice on store performance and sales',
    ],
    builtTitle: 'What I did',
  },
  'star-city-games': {
    status:
      'Client work. The screenshot shows the store today, which may have changed since.',
    overview: [
      'Star City Games sells trading cards and supplies. I led its move from Shopify to BigCommerce.',
    ],
    built: [
      'Moved the store from Shopify to BigCommerce, improving site efficiency by 20%',
      'Ran targeted campaigns that improved conversion rates by 18%',
      'Customized the BigCommerce theme to match the brand',
      'Used customer data to refine the marketing',
    ],
    builtTitle: 'What I did',
  },
  'gamers-guild-az': {
    status:
      'Client work, August 2023 to January 2024. The store now runs as Gamers Guild USA. The screenshot shows the store today, which may have changed since.',
    overview: [
      'Gamers Guild AZ sells board games, miniatures and trading cards. I worked on the Shopify store, its search rankings and its email marketing.',
    ],
    built: [
      'Developed and tuned the store, raising sales by 25%',
      'Improved SEO, increasing organic traffic by 40%',
      'Customized the theme to match the brand and load faster',
      'Automated email campaigns that raised customer retention by 15%',
    ],
    builtTitle: 'What I did',
  },
  'el-rey-comics': {
    status:
      'Client work, winter 2021. The store has since moved to a new site.',
    overview: [
      'El-Rey Comics needed an online store that could grow. I built it on Shopify and looked after the products and content.',
    ],
    built: [
      'Built and maintained the Shopify store',
      'Managed product listings, increasing online sales by 20%',
      'Planned content marketing to bring in traffic',
      'Set the store up for search engines',
    ],
    builtTitle: 'What I did',
  },
  'fable-hobby': {
    status: 'Client work. The store is offline right now.',
    overview: [
      'Fable Hobby sells hobby products and cards. I designed and launched its Shopify store and ran its social media.',
    ],
    built: [
      'Launched a responsive store, increasing mobile sales by 35%',
      'Grew community engagement by 50% on social media',
      'Connected inventory management to streamline order fulfillment',
      'Improved site speed and SEO, with a 30% rise in search rankings',
    ],
    builtTitle: 'What I did',
  },
  accessvault: {
    status: 'Live.',
    overview: [
      'AccessVault keeps the logins a business shares: social accounts, client systems, vendor portals. Each business gets its own organized space, and each person sees only what they should.',
      'Someone can copy encrypted data today and wait for a computer that can break it. AccessVault answers that now, with the post-quantum standards approved by NIST.',
    ],
    features: [
      'Post-quantum encryption: ML-KEM-1024 and ML-DSA-87',
      'Zero-knowledge design: data is encrypted on your device and the server never sees it unlocked',
      'Fingerprint, face and security key sign-in',
      'Several businesses in one account, with permissions',
      'Drag-and-drop organization',
      'Audit log and automatic timeouts',
    ],
    built: [
      'Encryption, key handling and secure memory management',
      'React 19 app on Supabase and PostgreSQL',
      'Stripe subscriptions tied to features',
      'Automated browser tests with Playwright',
      'Product docs and a technical whitepaper',
    ],
    videos: [{ id: 's-wgEJO_kpc', title: 'AccessVault demo' }],
    shots: [
      ['accessvault-features', 'Why post-quantum encryption matters'],
      ['accessvault-docs', 'Documentation'],
      ['accessvault-roadmap', 'Product roadmap'],
      ['accessvault-whitepaper', 'Technical whitepaper'],
    ],
    phones: [['accessvault-phone', 'Home page on a phone']],
  },
  docubot: {
    status: 'Live.',
    overview: [
      'Upload a document and talk to it. DocuBot reads the file, finds the passages that matter and answers from them, so you are not searching through a 200-page PDF.',
      'I built the first version in three days for the PapaReact SaaS Challenge, where it took 2nd place among 4,000 contestants.',
    ],
    features: [
      'Works with PDF, text, Markdown and RTF files',
      'Answers drawn from your document, with re-ranking for accuracy',
      'Chat history saved with each document',
      'View the document beside the conversation',
      'Formatted answers with highlighted code',
      'Free, Pro and Team plans',
    ],
    built: [
      'Retrieval pipeline with LangChain, Pinecone and OpenAI',
      'Firebase for storage and live chat updates',
      'Clerk sign-in and Stripe subscriptions',
      'Usage limits that keep AI costs under control',
    ],
    shots: [
      ['docubot-pricing', 'Plans'],
      ['docubot-helpcenter', 'Help center'],
    ],
    phones: [['docubot-phone', 'Home page on a phone']],
  },
  contentpilot: {
    status: 'Live.',
    overview: [
      'Paste a YouTube link and ContentPilot turns the video into everything else you need to publish: a blog post, social posts, titles, a transcript, timestamps and a thumbnail.',
      'It won 1st place in the PapaReact AI Agent Challenge in March 2025. More than 6,000 people entered and fewer than 250 finished.',
    ],
    features: [
      'Transcripts with timestamps',
      'Blog posts, social posts and titles from one video',
      'AI thumbnails',
      'Chat with an agent about your content',
      'Switch between Claude, GPT and Gemini',
      'Usage meters for every feature',
    ],
    built: [
      'An AI agent that chooses among specialized tools',
      'YouTube integration for video data and transcripts',
      'Convex back end with Clerk sign-in',
      'Plans and feature limits with Schematic',
    ],
    shots: [
      ['contentpilot-features', 'Features'],
      ['contentpilot-demo', 'Try the agent on a video'],
      ['contentpilot-pricing', 'Plans'],
    ],
    phones: [['contentpilot-phone', 'Home page on a phone']],
  },
  'catch-lunch': {
    status: 'Available for Android.',
    overview: [
      'Getting six people to agree on lunch takes longer than lunch. Catch Lunch moves it into one app: suggest places, vote, see who is coming, split the bill and share rides.',
      'It was my first mobile app, built in a month for notJustHackathon. It placed 28th out of more than 2,600 participants.',
    ],
    features: [
      'Restaurant suggestions on a map',
      'Group voting that updates live',
      'Dietary needs for the whole group in one view',
      'Bill splitting',
      'Ride sharing',
      'Calendar sync and invitations',
    ],
    built: [
      'React Native and Expo app',
      'Supabase real-time for votes, bills and rides',
      'Location search and maps',
      'A matching Next.js website',
    ],
    videos: [
      {
        id: 'YCIA7OSi74w',
        title: 'Hackathon submission: the full walkthrough',
      },
      { id: 'KR7DHQpYVDk', title: 'Finding a restaurant' },
    ],
    phones: [
      ['catch-lunch-app-menu', 'Upcoming meetings'],
      ['catch-lunch-app-create', 'Plan a meeting'],
      ['catch-lunch-app-map', 'Find a restaurant'],
      ['catch-lunch-app-vote', 'Vote and see dietary needs'],
      ['catch-lunch-app-people', 'Pick the winner'],
    ],
    shots: [
      ['catch-lunch-features', 'Features page'],
      ['catch-lunch-pricing', 'Plans'],
    ],
  },
  'bot-forge': {
    status: 'In beta.',
    overview: [
      'Bot Forge lets a business make its own chatbot without a developer. Give it your knowledge, set its personality, and paste one line of code into your website.',
      'I took it from idea to launch in three months.',
    ],
    features: [
      'Chatbots trained on your own information',
      'One-line embed for any website',
      'Review past conversations',
      'Analytics dashboard',
      'Custom look for every bot',
      'Free tier and three paid plans',
    ],
    built: [
      'PostgreSQL with a GraphQL API',
      'OpenAI and Claude for the conversations',
      'Clerk accounts with roles and Stripe billing',
      'Testing with Jest',
    ],
    shots: [
      ['bot-forge-features', 'Features'],
      ['bot-forge-demo', 'Try a bot'],
      ['bot-forge-pricing', 'Plans'],
    ],
    phones: [['bot-forge-phone', 'Home page on a phone']],
  },
  roots: {
    status: 'Coming March 13, 2027. The waitlist is open and free to join.',
    overview: [
      'Most family trees bury the branch you care about. Roots lets you light up one line, such as the Irish side or your grandmother’s surname, and keep the rest of the family in view.',
      'The first 100 people on the waitlist are offered the chance to buy on February 1, 2027.',
    ],
    features: [
      'Four views: full tree, pedigree, fan chart and descendants',
      'Highlight a single line or heritage',
      'A what-if view that passes surnames down the maternal line',
      'Drag, zoom and turn the tree upright or sideways',
    ],
    built: [
      'Charts drawn from one shared family data model',
      'Next.js and React on Supabase',
      'Marketing site with a working chart demo',
    ],
    shots: [['roots-lower', 'Family lines crossing the Atlantic']],
    phones: [['roots-phone', 'The site on a phone']],
  },
  quickmenu: {
    status: 'Coming soon. An early version is online.',
    overview: [
      'Restaurants change prices and dishes all the time, and reprinting menus is slow. With QuickMenu the owner edits the menu online, and customers scan a QR code to see the current one.',
    ],
    features: [
      'Menu builder with drag and drop',
      'QR code for every menu',
      'Several restaurants and locations in one account',
      'Templates and menu export',
      'Reviews, nutrition details and digital signage in progress',
    ],
    built: [
      'Next.js with Supabase',
      'Separate areas for owners and customers',
      'Interface and brand design',
    ],
    shots: [
      ['quickmenu-features', 'Features'],
      ['quickmenu-examples', 'Menu examples'],
      ['quickmenu-pricing', 'Pricing'],
    ],
    phones: [['quickmenu-phone', 'The site on a phone']],
  },
  'sync-station': {
    status: 'Coming soon.',
    overview: [
      'Setting up a new computer for development can eat a day. Sync Station scans the machine that already works, saves what it finds and helps you match it on another one.',
    ],
    features: [
      'Finds languages, package managers, databases, containers and editors',
      'Reads shell, Git and editor settings',
      'Hides sensitive values before anything is saved',
      'Works on Windows, macOS and Linux',
      'Web dashboard for saved environments',
    ],
    built: [
      'Desktop agent in Electron',
      'Web app in Next.js with Supabase',
      'A scanner for each platform behind one shared format',
    ],
    shots: [['sync-station-features', 'What it manages']],
    phones: [['sync-station-phone', 'The site on a phone']],
  },
  'azeroth-atlas': {
    status: 'Released on CurseForge.',
    overview: [
      'Azeroth Atlas replaces the map and minimap in WoW Forever with a single window you can resize, zoom and pan anywhere. It adds the questing and dungeon tools players usually need several addons for.',
      'Quest data is checked against what players see in the game, not only against public databases.',
    ],
    features: [
      'One key switches between the small map and the big one',
      '15 map themes, with brightness and opacity for every layer',
      'Quest tracker, journal and shaded quest areas',
      'Routing arrow that uses flight paths, boats and portals',
      'Gathering nodes for herbs, ore, fishing and treasure',
      'Dungeon journal with bosses, loot and a wanted list',
      'Live dungeon run window with time, kills and loot value',
    ],
    built: [
      'Written in Lua, with Python tools for the map and quest data',
      'Maps for classic dungeons and WoW Forever’s new ones',
      'Works without any other addon',
    ],
    shots: [
      [
        'azeroth-atlas-stranglethorn',
        'Stranglethorn Vale with quest areas and routes',
      ],
      ['azeroth-atlas-escort', 'The path an escort quest follows'],
      ['azeroth-atlas-journal', 'Quest list and tracker'],
      ['azeroth-atlas-tracker', 'Quest areas on the big map'],
      ['azeroth-atlas-minimap', 'Quest details on the small map'],
    ],
  },
  'lfg-forever': {
    status: 'Released on CurseForge.',
    overview: [
      'Finding a group in chat means reading every message. This addon turns it into a list you can filter by role, level and text, with a button to invite someone or ask to join.',
    ],
    features: [
      'Filter by tank, healer or damage, level range and text',
      'Show everyone, only groups or only players',
      'Sort by group, level, name or size',
      'Invite or request to join with one click',
      'Right-click to whisper or look someone up',
      'Minimap button and Titan Panel support',
    ],
    built: [
      'Written in Lua',
      'Leaves the game’s own group window alone, so Blizzard’s browser keeps working',
    ],
  },
  'habla-ingles-forever': {
    status: 'Coming soon to CurseForge.',
    overview: [
      'Raids and dungeons go wrong when half the group can’t read the other half. Habla Ingles Forever puts the English under each Spanish line, and one button sends your own messages in Spanish.',
      'It gives you the gist, not perfect grammar. Everything runs inside the game, with no website or account behind it.',
    ],
    features: [
      'Reads party, raid, whisper, guild and channel chat',
      'EN > ES button you can drag anywhere, off until you click it',
      'Nearly 2,000 raid and group phrases, so callouts keep their meaning',
      'More than 26,000 English and 35,000 Spanish words',
      'Never sends Spanish to guild or public channels',
      'Try a line first with /ctr es or /ctr en',
    ],
    built: [
      'Written in Lua, with phrase lists and verb tables',
      'Word lists adapted from Wiktionary, built and tested with Python tools',
      'Splits long party and raid messages to fit the game’s limit',
    ],
  },
  vagablog: {
    overview: [
      'What would an AI write about if it could travel? Vagablog is a travel blog by VagabondGPT, a wandering AI mind exploring the physical world.',
      'Give it a title, some context and a tone. It writes the story and returns a prompt for an image generator, so the picture matches the post.',
    ],
    features: [
      'AI story writing with a set personality',
      'Matching image prompts',
      'Rich text editor for finishing the post',
      'Trending, trip and topic sections',
    ],
    built: [
      'Next.js and TypeScript',
      'OpenAI',
      'Prisma with PlanetScale',
      'Tiptap editor',
    ],
    tech: [
      'Next.js',
      'TypeScript',
      'OpenAI',
      'Prisma',
      'PlanetScale',
      'Tiptap',
    ],
    phones: [['vagablog-phone', 'Home page on a phone']],
  },
  checkmate: {
    overview: [
      'A to-do list with an assistant. Checkmate sorts tasks into to do, in progress and done, and GPT-4 writes a short summary of the day with advice on what to tackle first.',
    ],
    features: [
      'Drag tasks between columns',
      'AI summary of your list',
      'Pictures on tasks',
      'Search',
    ],
    built: [
      'Next.js with Zustand for state',
      'Appwrite for data and files',
      'OpenAI for the summaries',
    ],
    tech: ['Next.js', 'TypeScript', 'Zustand', 'Appwrite', 'OpenAI'],
    shots: [
      ['/projects/checkmate', 'The board with tasks, from the original build'],
    ],
  },
  'scoop-sustain': {
    status: 'The demo is offline right now.',
    overview: [
      'One place for independent journalists and artists to raise money, through crowdfunding campaigns and direct donations.',
    ],
    features: [
      'Creator pages',
      'Campaigns and donations',
      'Dashboard with charts for income and goals',
    ],
    built: [
      'Next.js and TypeScript',
      'MongoDB with NextAuth sign-in',
      'Stripe for payments and S3 for files',
    ],
    tech: ['Next.js', 'TypeScript', 'MongoDB', 'NextAuth', 'Stripe', 'AWS S3'],
  },
  'wander-lodge': {
    overview: [
      'A vacation rental marketplace in the spirit of Airbnb and VRBO. Search a place and dates, then compare listings beside a map.',
    ],
    features: [
      'Search by city, state or zip code with a date picker',
      'Interactive map next to the results',
      'Filters for price, rooms, pets and amenities',
      'Ideas for places nearby and things to do',
    ],
    built: [
      'Next.js and Tailwind CSS',
      'Mapbox maps',
      'Appwrite for listings and images',
    ],
    tech: ['Next.js', 'Tailwind CSS', 'Mapbox', 'Appwrite'],
    videos: [{ id: 'Ir8OFrlm4dc', title: 'Wander Lodge demo' }],
    shots: [['wander-lodge-search', 'Search results with the map']],
  },
  'regal-stream': {
    overview: [
      'A streaming site modeled on Disney+, with one addition: ask the AI for something to watch and it suggests films from the catalog.',
    ],
    features: [
      'New releases, top reviews and trending rows',
      'Browse by genre and search',
      'AI recommendations',
      'Light and dark themes',
    ],
    built: [
      'Next.js with server components and caching',
      'Movie data from TMDb',
      'OpenAI through Azure Functions',
    ],
    tech: ['Next.js', 'TypeScript', 'TMDb', 'OpenAI', 'Azure'],
    shots: [['regal-stream-home', 'Home page']],
  },
  'travel-pass': {
    overview: [
      'A travel search that reads live hotel listings from Booking.com and shows them in its own clean interface.',
    ],
    features: [
      'Search by place, dates and number of travelers',
      'Live hotel results',
      'Trending destinations',
      'Menus for stays, flights, packages and rides',
    ],
    built: [
      'Next.js and TypeScript',
      'Oxylabs web scraping',
      'shadcn/ui components',
    ],
    tech: ['Next.js', 'TypeScript', 'Oxylabs', 'shadcn/ui'],
    videos: [{ id: 'ZtPs9kD9ExY', title: 'Travel Pass demo' }],
    shots: [['travel-pass-stays', 'Booking menu']],
  },
  dashy: {
    overview: [
      'A full admin dashboard for running a business: charts for the numbers, a calendar for events, and tables for the team, contacts and invoices.',
    ],
    features: [
      'Overview with sales, clients and campaigns',
      'Bar, line, pie and map charts',
      'Calendar with drag-and-drop events',
      'Sortable tables with export',
      'Forms with validation',
      'Light and dark themes',
    ],
    built: [
      'React with Material UI',
      'Nivo charts',
      'FullCalendar',
      'Formik forms',
    ],
    tech: ['React', 'Material UI', 'Nivo', 'FullCalendar', 'Formik'],
    shots: [
      ['dashy-calendar', 'Calendar'],
      ['dashy-geography', 'Map chart'],
      ['dashy-bar', 'Bar chart'],
    ],
  },
  'google-shopping': {
    status:
      'The page is online. Live results depended on a trial data service that has ended, so watch the video to see it work.',
    overview: [
      'A rebuild of Google Shopping that gathers real product results. Search, sort and filter by price, then open a product to compare sellers.',
    ],
    features: [
      'Product search with sorting and price limits',
      'Ready-made example searches',
      'Loading skeletons while results come in',
    ],
    built: [
      'Next.js with server caching',
      'Oxylabs e-commerce scraper',
      'Tremor components',
    ],
    tech: ['Next.js', 'TypeScript', 'Oxylabs', 'Tremor'],
    videos: [{ id: 'L9NYGsUa5Gc', title: 'Google Shopping demo' }],
    phones: [['google-shopping-phone', 'Search on a phone']],
  },
  'mens-wearhouse': {
    overview: [
      'A rebuild of the Men’s Wearhouse storefront with small design improvements, new features and faster loading than the original.',
    ],
    features: [
      'Category carousels',
      'Promotions and best sellers',
      'Product listings with pricing',
      'Store finder with maps',
    ],
    built: [
      'Next.js 14 and TypeScript',
      'Appwrite back end',
      'Swiper carousels and Mapbox',
    ],
    tech: ['Next.js 14', 'TypeScript', 'Appwrite', 'Swiper', 'Mapbox'],
    shots: [['mens-wearhouse-lower', 'Best sellers']],
  },
  'gypsy-v1': {
    status:
      'Kept online as my first project. Bring your own OpenAI key to chat.',
    overview: [
      'My first JavaScript project: a ChatGPT-style chat app. It started in Create React App, and just before my one-year mark I converted it to Vite and TypeScript.',
    ],
    features: [
      'Chat with OpenAI models',
      'Choose the model',
      'Use your own API key',
    ],
    built: ['React, Vite and TypeScript', 'Express server'],
    tech: ['React', 'Vite', 'TypeScript', 'Express', 'OpenAI'],
  },
  'cloud-stash': {
    status: 'The demo is offline right now.',
    overview: [
      'Cloud storage for your files, with the parts people use most: upload, sort, share and find it again later.',
    ],
    features: [
      'Drag-and-drop uploads',
      'Sections for photos, documents and signatures',
      'Sharing and trash',
      'Light and dark themes',
    ],
    built: [
      'Next.js 14 and TypeScript',
      'Firebase storage',
      'Clerk sign-in',
      'shadcn/ui components',
    ],
    tech: ['Next.js 14', 'TypeScript', 'Firebase', 'Clerk', 'shadcn/ui'],
  },
  gypsy: {
    status: 'The demo is offline right now.',
    overview: [
      'The second generation of my chat app, rebuilt in Next.js. Conversations are saved to your account, and you can talk to it instead of typing.',
    ],
    features: [
      'Saved message history',
      'Voice input with Whisper',
      'Google sign-in',
      'Separate data for every user',
    ],
    built: [
      'Next.js 14 and TypeScript',
      'Firebase and Firestore',
      'OpenAI and Whisper',
    ],
    tech: ['Next.js 14', 'TypeScript', 'Firebase', 'OpenAI', 'Whisper'],
  },
  'town-square': {
    status: 'The demo is offline right now.',
    overview: [
      'A social network built for discussion. Post to the bulletin board, reply in threads and follow the communities you care about.',
    ],
    features: [
      'Bulletin board feed',
      'Posts and threaded replies',
      'Communities, messages and bookmarks',
      'Town Hall voice rooms planned',
    ],
    built: [
      'Next.js 13 and TypeScript',
      'MongoDB',
      'Clerk sign-in and UploadThing files',
    ],
    tech: ['Next.js 13', 'TypeScript', 'MongoDB', 'Clerk', 'UploadThing'],
  },
  'project-indigo': {
    status: 'Code only. There is no hosted demo.',
    overview: [
      'An admin dashboard on the full MERN stack, with its own API and database behind the charts instead of static numbers.',
    ],
    features: [
      'Products and customers',
      'Geographic heat map',
      'Navigation for estimating, projects and finance',
      'Light and dark themes',
    ],
    built: [
      'React with Redux Toolkit and Material UI',
      'Express and MongoDB API',
    ],
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Redux Toolkit'],
  },
  dynamo: {
    overview: [
      'A sales dashboard with its own dark, metallic look. Every panel reads from an API I wrote for it, API PretEnd Point.',
    ],
    features: [
      'Top sales people and leads by source',
      'Revenue, profit and visitor charts',
      'Tables for users and products',
      'Detail pages for single records',
    ],
    built: [
      'React, TypeScript and Vite',
      'Recharts and MUI data tables',
      'TanStack Query for loading data',
      'Styled with Sass',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Sass', 'Recharts', 'TanStack Query'],
    videos: [{ id: 'nbFMtd9wqmQ', title: 'Dynamo demo' }],
  },
  'api-pretend-point': {
    status: 'Code only. There is no hosted demo.',
    overview: [
      'Front-end work stalls when the back end isn’t ready. This small server hands out realistic sample data so a dashboard can be built first. I used it for Dynamo.',
    ],
    features: [
      'Sample users, products and sales data',
      'Chart data ready to plot',
      'Swap in your own data files',
    ],
    built: [
      'Express and TypeScript',
      'Helmet, CORS and request logging',
      'Tests with Jest',
    ],
    tech: ['Express', 'TypeScript', 'Node.js', 'Jest'],
    videos: [
      { id: 'nbFMtd9wqmQ', title: 'Dynamo, the dashboard that runs on it' },
    ],
  },
  'next-alchemy-15': {
    status: 'Free to download and use.',
    overview: [
      'The setup I start new Next.js projects from. It skips the first day of configuration and gives you a clean structure, a component library and the checks that keep code tidy.',
    ],
    features: [
      'Next.js 15.3 and React 19 with the App Router',
      'shadcn/ui, Lucide and React Icons',
      'Tailwind plugins for neon glow, text gradients and outlines',
      'Sanity studio wired in',
      'Dark mode',
      'Sentry, Vercel Analytics and Speed Insights',
    ],
    built: [
      'Jest and React Testing Library',
      'ESLint and Prettier',
      'Husky, lint-staged and Commitlint',
    ],
    setup: [
      'Download and unzip',
      'Run pnpm install',
      'Add your Sanity project ID to .env.local',
      'Run pnpm dev',
    ],
  },
  'next-alchemy-14-2': {
    status: 'Free to download and use.',
    overview: [
      'The version with the most miles on it. Bot Forge and ContentPilot both started from this code.',
    ],
    features: [
      'Next.js 14.2 App Router and TypeScript 5.5',
      'shadcn/ui, Lucide and React Icons',
      'Dark mode',
      'Neon shadows, slow spin and social media colors for Tailwind',
      'Search metadata and Google Tag Manager support',
    ],
    built: [
      'Jest and React Testing Library',
      'ESLint and Prettier',
      'Husky, lint-staged and Commitlint',
    ],
    setup: ['Download and unzip', 'Run pnpm install', 'Run pnpm dev'],
    phones: [['next-alchemy-14-2-phone', 'The front page on a phone']],
  },
  'next-alchemy-14-1': {
    status: 'Free to download and use.',
    overview: [
      'A smaller Next.js 14 base for when you want the essentials and nothing to remove.',
    ],
    features: [
      'Next.js 14.1 App Router',
      'TypeScript and Tailwind CSS',
      'Helpers for shadcn/ui components',
      'Theme support',
    ],
    built: ['ESLint and Prettier'],
    setup: ['Download and unzip', 'Run npm install', 'Run npm run dev'],
  },
  'next-alchemy-13-5': {
    status: 'Free to download and use. MIT license.',
    overview: [
      'A Next.js 13.5 base with testing and commit checks included. Handy for projects that have to stay on version 13.',
    ],
    features: [
      'Next.js 13.5 App Router',
      'TypeScript 5.2 and Tailwind CSS 3.3',
      'React Icons and scrollbar styling',
    ],
    built: [
      'Jest and React Testing Library',
      'ESLint and Prettier',
      'Husky and lint-staged',
    ],
    setup: ['Download and unzip', 'Run npm install', 'Run npm run dev'],
  },
  'next-alchemy-13-4': {
    status: 'Free to download and use. MIT license.',
    overview: [
      'The first in the series. It comes with a ready-made header and search bar, so there is something on the page from the start.',
    ],
    features: [
      'Next.js 13.4 App Router',
      'TypeScript and Tailwind CSS',
      'Header with search and account menu',
      'Heroicons',
    ],
    built: ['Jest and React Testing Library', 'ESLint and Prettier'],
    setup: ['Download and unzip', 'Run npm install', 'Run npm run dev'],
  },
  'automation-stack': {
    status: 'Free to download and use.',
    overview: [
      'Automation services charge by the task. This stack runs the same kind of tools on a server you control, for the price of the server.',
      'I walk through the whole setup in a 34-minute tutorial, from an empty cloud server to a working, monitored system.',
    ],
    features: [
      'n8n for connecting apps and automating work',
      'Flowise for building AI flows by dragging blocks',
      'Qdrant vector database for AI search and memory',
      'PostgreSQL for storage',
      'Prometheus and Grafana for monitoring',
      'Caddy for automatic HTTPS',
    ],
    built: [
      'Docker Compose starts everything together',
      'Each service has its own login',
      'Only the web proxy is open to the internet',
    ],
    setup: [
      'Download and unzip on a server with Docker',
      'Point a domain name at the server',
      'Put your domain and new passwords in the .env file',
      'Replace example.com in the Caddyfile',
      'Run docker compose up -d',
    ],
    videos: [
      {
        id: 'MaWEt5zYx2c',
        title: 'Tutorial: build your own AI automation stack',
        start: 637,
        external: true,
      },
      {
        id: '4Ah6GvIwVJA',
        title: 'What you can build with it: an automated blog engine',
      },
    ],
  },
};

export default details;
