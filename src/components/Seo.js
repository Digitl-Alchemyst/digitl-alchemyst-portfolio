import Head from 'next/head';
import { useRouter } from 'next/router';
import { contact } from '@/data/site';

const siteName = 'Digitl Alchemyst';
const absolute = (path) => new URL(path, contact.site).href;

// Search and link-preview tags. `title` gets the name added unless `fullTitle`
// is set, `image` falls back to the site card, and `schema` is JSON-LD.
const Seo = ({ title, fullTitle, description, image, imageAlt, schema }) => {
  const { asPath } = useRouter();
  const url = absolute(asPath.split(/[?#]/)[0]);
  const pageTitle = fullTitle || `${title} | Steven Watkins`;
  const picture = absolute(image || '/og-image.jpg');
  const alt = imageAlt || 'Steven Watkins, Digitl Alchemyst';

  return (
    <Head>
      <title key='page-title'>{pageTitle}</title>
      <meta key='description' name='description' content={description} />
      <link key='canonical' rel='canonical' href={url} />
      <meta key='og:site_name' property='og:site_name' content={siteName} />
      <meta key='og:type' property='og:type' content='website' />
      <meta key='og:locale' property='og:locale' content='en_US' />
      <meta key='og:url' property='og:url' content={url} />
      <meta key='og:title' property='og:title' content={pageTitle} />
      <meta
        key='og:description'
        property='og:description'
        content={description}
      />
      <meta key='og:image' property='og:image' content={picture} />
      <meta key='og:image:alt' property='og:image:alt' content={alt} />
      <meta
        key='twitter:card'
        name='twitter:card'
        content='summary_large_image'
      />
      <meta
        key='twitter:creator'
        name='twitter:creator'
        content='@DigitlAlchemyst'
      />
      {schema && (
        <script
          key='schema'
          type='application/ld+json'
          // Escaped so text in the data can never close the script tag
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
          }}
        />
      )}
    </Head>
  );
};

export default Seo;
