import Seo from '@/c/Seo';

// Frame of the redesigned Projects page: a plain page with a left-aligned heading. Clears the fixed header and, on wide
// screens, the side nav; on small screens it clears the bottom nav.
const PlainShell = ({
  title,
  description,
  image,
  imageAlt,
  schema,
  heading,
  intro,
  children,
}) => {
  return (
    <>
      <Seo
        title={title}
        description={description}
        image={image}
        imageAlt={imageAlt}
        schema={schema}
      />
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

export default PlainShell;
