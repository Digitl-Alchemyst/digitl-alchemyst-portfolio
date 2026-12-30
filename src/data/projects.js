import details from '@/data/details';
import { experience, extraWork } from '@/data/resume';
import {
  addons,
  boilerplates,
  clientWork,
  flagships,
  gameStores,
  liveApps,
  networkClients,
  otherBusinesses,
  primaryBusinesses,
  projects,
  upcomingApps,
} from '@/data/site';

// Every project in one list, grouped the way the site shows them. Drives the
// detail pages and their "more like this" links.
const groups = [
  { name: 'The UnTelevised family', path: '/work', items: flagships },
  { name: 'UnTelevised network', path: '/work', items: networkClients },
  {
    name: 'Businesses',
    path: '/work',
    items: [...primaryBusinesses, ...otherBusinesses],
  },
  { name: 'Client work', path: '/work', items: clientWork },
  { name: 'Game & comic stores', path: '/work#stores', items: gameStores },
  { name: 'Live apps', path: '/apps', items: [...liveApps, ...upcomingApps] },
  { name: 'WoW addons', path: '/apps#addons', items: addons },
  { name: 'Portfolio projects', path: '/projects', items: projects },
  {
    name: 'Free boilerplates',
    path: '/projects#boilerplates',
    items: boilerplates,
  },
];

export const projectSlugs = groups.flatMap(({ items }) =>
  items.map(({ slug }) => slug),
);

const shotSrc = (file) =>
  file.startsWith('/') ? `${file}.webp` : `/shots/${file}.webp`;
const toShots = (list = []) =>
  list.map(([file, caption]) => ({ src: shotSrc(file), caption }));

// Everything the resume's job entries don't already cover, for its compact
// project list. The Men's Wearhouse demo is left out: it shares its name with
// the job.
const onResume = new Set([
  'mens-wearhouse',
  ...experience.flatMap(({ jobs }) => jobs.map(({ slug }) => slug)),
]);

export const moreProjects = groups
  .map(({ name, items }) => ({
    // The released apps are all job entries, which leaves the upcoming ones
    name: name === 'Live apps' ? 'Upcoming apps' : name,
    items: [
      ...items
        .filter(({ slug }) => !onResume.has(slug))
        .map(({ slug, title, tag, description }) => ({
          slug,
          title,
          description: tag || description,
        })),
      ...(name === 'Portfolio projects' ? extraWork : []),
    ],
  }))
  .filter(({ items }) => items.length > 0);

export const getProject = (slug) => {
  const group = groups.find(({ items }) => items.some((i) => i.slug === slug));
  if (!group) return null;
  const index = group.items.findIndex((i) => i.slug === slug);
  const item = group.items[index];
  const detail = details[slug] || {};
  // The next three in the same group, wrapping around
  const related = [1, 2, 3]
    .filter((step) => step < group.items.length)
    .map((step) => group.items[(index + step) % group.items.length])
    .map(({ slug: relatedSlug, title, img, description }) => ({
      slug: relatedSlug,
      title,
      img: img || details[relatedSlug]?.hero || null,
      description,
    }));

  return {
    ...item,
    ...detail,
    url: item.url || item.demo || null,
    tech: detail.tech || item.tech || [],
    hero: detail.hero || item.img || null,
    shots: toShots(detail.shots),
    phones: toShots(detail.phones),
    group: { name: group.name, path: group.path },
    related,
  };
};
