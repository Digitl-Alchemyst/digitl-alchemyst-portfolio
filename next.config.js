/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  trailingSlash: true,
  async redirects() {
    return [
      // Old resume link, still out in the wild
      {
        source: '/Steven-Watkins-Dev-Resume.pdf',
        destination: '/Steven-Watkins-Resume.pdf',
        permanent: false,
      },
      // Retired from display: placeholder testimonials and dead service links.
      // The page files are kept.
      { source: '/testimonials', destination: '/', permanent: false },
      { source: '/services', destination: '/#services', permanent: false },
    ];
  },
};

module.exports = nextConfig;
