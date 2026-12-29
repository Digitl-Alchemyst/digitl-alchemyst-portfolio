import Image from 'next/image';
import { HiArrowTopRightOnSquare } from 'react-icons/hi2';
import { flagships } from '@/data/site';
import Reveal from '@/c/Reveal';
import TechList from '@/c/TechList';
import WorkCard from '@/c/WorkCard';

const [flagship, ...others] = flagships;

const Flagship = () => {
  return (
    <>
      <Reveal className='grid overflow-hidden rounded-2xl border border-accent/40 bg-primary/80 lg:grid-cols-[1.2fr_1fr]'>
        <Image
          src={flagship.img}
          alt={flagship.alt}
          width={1600}
          height={1000}
          sizes='(min-width: 960px) 580px, 100vw'
          className='h-full w-full object-contain p-4'
        />
        <div className='flex flex-col justify-center gap-5 p-6 md:p-10'>
          <div>
            <div className='text-accent2'>{flagship.tag}</div>
            <h3 className='text-3xl font-bold text-white md:text-4xl'>
              {flagship.title}
            </h3>
          </div>
          <p>{flagship.description}</p>
          <p>
            <span className='font-semibold text-white'>How it works:</span>{' '}
            {flagship.how}
          </p>
          <TechList items={flagship.tech} />
          <div className='flex flex-wrap gap-4'>
            <a
              href={flagship.url}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-dark transition-colors duration-300 hover:bg-accent2'
            >
              {flagship.cta}
              <HiArrowTopRightOnSquare aria-hidden='true' />
            </a>
          </div>
        </div>
      </Reveal>
      <div className='mt-8 grid gap-8 lg:grid-cols-3'>
        {others.map((item) => (
          <WorkCard key={item.title} item={item} />
        ))}
      </div>
    </>
  );
};

export default Flagship;
