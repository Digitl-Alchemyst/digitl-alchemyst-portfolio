import Head from 'next/head';

// Shared frame for scrolling pages. Clears the fixed header and, on wide
// screens, the side nav; on small screens it clears the bottom nav.
const PageShell = ({ title, heading, intro, children }) => {
  return (
    <>
      <Head>
        <title key='page-title'>{`${title} | Steven Watkins`}</title>
      </Head>
      <main>
        <div className='relative mx-auto w-full max-w-7xl px-5 pb-36 pt-28 md:px-10 xl:pb-24 xl:pr-28 xl:pt-32'>
          {heading && (
            <div className='mb-12 max-w-3xl'>
              <h1 className='h1 !mb-4'>{heading}</h1>
              {intro && <p className='text-base md:text-lg'>{intro}</p>}
            </div>
          )}
          {children}
        </div>
      </main>
    </>
  );
};

export default PageShell;
