// Structured data (schema.org) that tells search engines who and what a page
// is about.
import { awards, contact, projectPath } from '@/data/site';

const personId = `${contact.site}/#person`;
const graph = (items) => ({
  '@context': 'https://schema.org',
  '@graph': items,
});

const person = {
  '@type': 'Person',
  '@id': personId,
  name: 'Steven Watkins',
  alternateName: 'Digitl Alchemyst',
  url: `${contact.site}/`,
  image: `${contact.site}/profile.webp`,
  jobTitle: 'Full-stack developer and solution architect',
  email: contact.email,
  telephone: contact.phoneHref.replace('tel:', ''),
  award: awards.map(({ place, title, host }) => `${place}, ${title} (${host})`),
  knowsAbout: [
    'Next.js',
    'React',
    'AI agents',
    'Sanity CMS',
    'E-commerce',
    'Supabase',
    'Web security',
  ],
  sameAs: [
    'https://github.com/Digitl-Alchemyst',
    'https://www.linkedin.com/in/steven-watkins-02105b155/',
    'https://twitter.com/DigitlAlchemyst',
    'https://www.youtube.com/@digitalalchemyst',
    'https://www.instagram.com/digital_alchemyst/',
    'https://www.facebook.com/DigitalAlchemyst',
  ],
};

export const homeSchema = graph([
  {
    '@type': 'WebSite',
    '@id': `${contact.site}/#website`,
    url: `${contact.site}/`,
    name: 'Digitl Alchemyst',
    alternateName: 'Steven Watkins',
    publisher: { '@id': personId },
  },
  person,
]);

export const profileSchema = graph([
  {
    '@type': 'ProfilePage',
    url: `${contact.site}/experience/`,
    mainEntity: person,
  },
]);

export const servicesSchema = (services) =>
  graph(
    services.map(({ title, description }) => ({
      '@type': 'Service',
      name: title,
      description,
      provider: { '@type': 'Person', '@id': personId, name: 'Steven Watkins' },
    })),
  );

export const projectSchema = ({ slug, title, description, hero, group }) => {
  const url = `${contact.site}${projectPath(slug)}`;
  return graph([
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { name: 'Home', item: `${contact.site}/` },
        { name: group.name, item: `${contact.site}${group.path}` },
        { name: title, item: url },
      ].map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        ...crumb,
      })),
    },
    {
      '@type': 'CreativeWork',
      name: title,
      description,
      url,
      ...(hero && { image: `${contact.site}${hero}` }),
      contributor: {
        '@type': 'Person',
        '@id': personId,
        name: 'Steven Watkins',
      },
    },
  ]);
};
