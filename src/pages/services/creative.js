import Image from 'next/image';
import Link from 'next/link';
import { HiArrowLeft, HiArrowTopRightOnSquare } from 'react-icons/hi2';
import ContactBanner from '@/c/ContactBanner';
import PlainShell from '@/c/PlainShell';
import Reveal from '@/c/Reveal';
import VideoCard from '@/c/VideoCard';
import { interfaces, logos, photos, videos } from '@/data/creative';
import { projectPath } from '@/data/site';

const sections = [
  { id: 'design', name: 'Graphic design' },
  { id: 'video', name: 'Video' },
  { id: 'photography', name: 'Photography' },
];

const Logo = ({ item }) => {
  const { img, slug, title, wide } = item;
  const tile = (
    <>
      <span className='flex h-44 items-center justify-center rounded-lg border border-white/10 bg-primary/80 p-6 transition-colors duration-300 group-hover:border-accent/60'>
        <Image
          src={img}
          alt={`${title} logo`}
          width={640}
          height={480}
          className='h-full w-full object-contain'
        />
      </span>
      <span className='mt-3 block text-slate-300 group-hover:text-accent2'>
        {title}
      </span>
    </>
  );

  return (
    <Reveal className={wide ? 'col-span-2' : ''}>
      {slug ? (
        <Link href={projectPath(slug)} className='group block'>
          {tile}
        </Link>
      ) : (
        tile
      )}
    </Reveal>
  );
};

const Heading = ({ children }) => (
  <h2 className='mb-6 text-2xl font-bold text-white md:text-3xl'>{children}</h2>
);

const Creative = () => {
  return (
    <PlainShell
      title='Logo Design, Video & Photography Portfolio'
      description='Logos, interface design, video editing and photography by Steven Watkins.'
    >
      <Link
        href='/services#brand'
        className='mb-6 inline-flex items-center gap-2 py-3 text-accent hover:text-accent2'
      >
        <HiArrowLeft aria-hidden='true' /> Services
      </Link>
      <div className='mb-14 max-w-3xl'>
        <h1 className='h1 !mb-4'>Creative portfolio</h1>
        <p className='text-lg !leading-relaxed'>
          Logos, screens, video and photos from my projects and client work.
          Pick a piece to see the project it belongs to.
        </p>
        <nav
          aria-label='Portfolio sections'
          className='mt-7 flex flex-wrap gap-3'
        >
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className='rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-sm text-sky-200 transition-colors duration-300 hover:border-accent2 hover:text-accent2'
            >
              {section.name}
            </a>
          ))}
        </nav>
      </div>

      <section id='design' className='scroll-mt-28'>
        <Heading>Logos & branding</Heading>
        <div className='grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4'>
          {logos.map((item) => (
            <Logo key={item.title} item={item} />
          ))}
        </div>
      </section>

      <section className='mt-16'>
        <Heading>Interface design</Heading>
        <div className='grid gap-8 md:grid-cols-2'>
          {interfaces.map((item) => (
            <Reveal key={item.slug}>
              <Link href={projectPath(item.slug)} className='group block'>
                <Image
                  src={item.img}
                  alt={`${item.title} design`}
                  width={1600}
                  height={1000}
                  className='aspect-[16/10] w-full rounded-lg border border-white/10 object-cover object-top transition-opacity duration-300 group-hover:opacity-80'
                />
                <h3 className='mt-4 text-lg font-semibold text-white group-hover:text-accent2'>
                  {item.title}
                </h3>
                <p className='!leading-relaxed'>{item.description}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section id='video' className='mt-16 scroll-mt-28'>
        <Heading>Video & motion</Heading>
        <div className='grid gap-8 lg:grid-cols-2'>
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      <section id='photography' className='mt-16 scroll-mt-28'>
        <Heading>Photography</Heading>
        <div className='grid gap-8 md:grid-cols-2'>
          {photos.map((item) => (
            <Reveal key={item.title}>
              <Image
                src={item.img}
                alt={item.title}
                width={1600}
                height={1000}
                className='aspect-[16/10] w-full rounded-lg border border-white/10 object-cover object-top'
              />
            </Reveal>
          ))}
        </div>
        <a
          href='https://www.stevenwatkinsphotography.com/gallery/'
          target='_blank'
          rel='noopener noreferrer'
          className='mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-dark transition-colors duration-300 hover:bg-accent2'
        >
          Open the full gallery <HiArrowTopRightOnSquare aria-hidden='true' />
        </a>
      </section>

      <div className='mt-20'>
        <ContactBanner />
      </div>
    </PlainShell>
  );
};

export default Creative;
