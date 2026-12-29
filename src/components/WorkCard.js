import Image from 'next/image';
import { HiArrowTopRightOnSquare } from 'react-icons/hi2';
import { RiGithubLine } from 'react-icons/ri';
import Reveal from '@/c/Reveal';
import TechList from '@/c/TechList';

const WorkCard = ({ item, large = false }) => {
  const {
    alt,
    award,
    cta,
    description,
    github,
    how,
    img,
    logo,
    tag,
    tech,
    title,
    url,
  } = item;

  return (
    <Reveal className='flex flex-col overflow-hidden rounded-xl border border-white/10 bg-primary/80 transition-colors duration-300 hover:border-accent/60'>
      {img && (
        <Image
          src={img}
          alt={alt || `Screenshot of ${title}`}
          width={1280}
          height={800}
          sizes={
            large
              ? '(min-width: 960px) 580px, 100vw'
              : '(min-width: 960px) 380px, 100vw'
          }
          className='aspect-[16/10] w-full border-b border-white/10 object-cover object-top'
        />
      )}
      <div className='flex flex-1 flex-col gap-4 p-6'>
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
            <h3
              className={`font-bold text-white ${
                large ? 'text-2xl' : 'text-xl'
              }`}
            >
              {title}
            </h3>
          </div>
        </div>
        {award && (
          <div className='text-sm font-semibold text-amber-300'>{award}</div>
        )}
        <p className='!leading-relaxed'>{description}</p>
        {how && (
          <p className='!leading-relaxed'>
            <span className='font-semibold text-white'>How it works:</span>{' '}
            {how}
          </p>
        )}
        <TechList items={tech} />
        {(url || github) && (
          <div className='mt-auto flex flex-wrap items-center gap-5 pt-2'>
            {url && (
              <a
                href={url}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-dark transition-colors duration-300 hover:bg-accent2'
              >
                {cta || `Visit ${title}`}
                <HiArrowTopRightOnSquare aria-hidden='true' />
              </a>
            )}
            {github && (
              <a
                href={github}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-2 py-3 text-slate-300 hover:text-accent2'
              >
                <RiGithubLine aria-hidden='true' /> Source
              </a>
            )}
          </div>
        )}
      </div>
    </Reveal>
  );
};

export default WorkCard;
