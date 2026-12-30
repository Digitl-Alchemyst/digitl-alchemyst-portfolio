import Image from 'next/image';
import Link from 'next/link';
import { HiArrowRight } from 'react-icons/hi2';
import { RiGithubLine } from 'react-icons/ri';
import { TbLivePhoto } from 'react-icons/tb';
import Reveal from '@/c/Reveal';
import { projectPath } from '@/data/site';

const linkStyle =
  'flex items-center gap-x-3 py-2 text-sm font-semibold tracking-[0.1rem] transition-all duration-300 hover:text-accent2';

// Inner-page card: the purple service panel with the project slider's image,
// hover gradient and icon links. `wide` puts the image beside the text.
// `priority` loads the image early, for the first card on a page.
// `moreShots` adds small extra screenshots, `note` a line about the project's status.
const ShowcaseCard = ({ item, wide = false, priority = false }) => {
  const { alt, award, cta, description, github, how, img, logo } = item;
  const { moreShots, note, slug, tag, tech, title, url } = item;
  const details = projectPath(slug);

  return (
    <Reveal
      className={`group flex flex-col gap-6 rounded-lg bg-[rgba(65,47,123,0.15)] p-6 transition-colors duration-300 hover:bg-[rgba(89,65,169,0.15)] ${
        wide ? 'lg:flex-row lg:items-center' : ''
      }`}
    >
      {img && (
        <Link
          href={details}
          aria-label={`${title} details`}
          className={`relative block shrink-0 overflow-hidden rounded-md ${
            wide ? 'lg:w-1/2' : ''
          }`}
        >
          <Image
            src={img}
            alt={alt || `Screenshot of ${title}`}
            width={1600}
            height={1000}
            priority={priority}
            sizes='(min-width: 960px) 600px, 100vw'
            className='aspect-[16/10] w-full object-cover object-top'
          />
          <div className='absolute inset-0 bg-gradient-to-l from-transparent via-accent to-accent2 opacity-0 transition-all duration-700 group-hover:opacity-30' />
        </Link>
      )}
      {moreShots && (
        <Link
          href={details}
          aria-label={`${title} details`}
          className={`grid grid-cols-2 gap-3 ${img ? '-mt-3' : ''}`}
        >
          {moreShots.map((shot) => (
            <Image
              key={shot.src}
              src={shot.src}
              alt={shot.alt}
              width={1600}
              height={1000}
              sizes='(min-width: 960px) 200px, 50vw'
              className='aspect-[16/10] w-full rounded-md object-cover object-top'
            />
          ))}
        </Link>
      )}
      <div className='flex flex-1 flex-col gap-3'>
        <div className='flex items-center gap-4'>
          {logo && (
            <Image
              src={logo}
              alt=''
              width={56}
              height={56}
              className='h-14 w-14'
            />
          )}
          <div>
            <div className='text-sm text-accent2'>{tag}</div>
            <h3 className={wide ? 'text-2xl font-bold' : 'text-lg font-bold'}>
              <Link
                href={details}
                className='transition-colors duration-300 hover:text-accent2'
              >
                {title}
              </Link>
            </h3>
          </div>
        </div>
        {award && <div className='font-bold text-accent'>{award}</div>}
        <p className='text-sm !leading-normal md:text-base'>{description}</p>
        {how && (
          <p className='text-sm !leading-normal md:text-base'>
            <span className='font-semibold text-accent2'>How it works:</span>{' '}
            {how}
          </p>
        )}
        <div className='text-xs text-sky-300'>{tech.join(' / ')}</div>
        {note && <p className='text-xs italic !leading-normal'>{note}</p>}
        <div className='mt-auto flex flex-wrap gap-x-6'>
          <Link href={details} className={`${linkStyle} text-white`}>
            Full details <HiArrowRight aria-hidden='true' />
          </Link>
          {url && (
            <a
              href={url}
              target='_blank'
              rel='noopener noreferrer'
              className={`${linkStyle} text-accent`}
            >
              <TbLivePhoto className='h-8 w-8' aria-hidden='true' />
              {cta || `Visit ${title}`}
            </a>
          )}
          {github && (
            <a
              href={github}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={`${title} on GitHub`}
              className={`${linkStyle} text-slate-400`}
            >
              <RiGithubLine className='h-8 w-8' aria-hidden='true' /> Github
            </a>
          )}
        </div>
      </div>
    </Reveal>
  );
};

export default ShowcaseCard;
