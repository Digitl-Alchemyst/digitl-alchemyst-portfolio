import { projectSlugs } from '@/data/projects';
import { contact, projectPath } from '@/data/site';

const pages = [
  '/',
  '/work/',
  '/services/',
  '/services/creative/',
  '/apps/',
  '/projects/',
  '/skills/',
  '/experience/',
  '/contact/',
];

export const getServerSideProps = ({ res }) => {
  const urls = [...pages, ...projectSlugs.map(projectPath)]
    .map((path) => `  <url><loc>${contact.site}${path}</loc></url>`)
    .join('\n');
  res.setHeader('Content-Type', 'application/xml');
  res.setHeader('Cache-Control', 'public, s-maxage=86400');
  res.end(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  return { props: {} };
};

// The response is written above, so there is nothing to render
const Sitemap = () => null;

export default Sitemap;
