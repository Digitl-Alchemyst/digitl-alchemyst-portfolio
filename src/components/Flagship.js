import Image from 'next/image';
import { HiArrowTopRightOnSquare } from 'react-icons/hi2';
import { flagship } from '@/data/site';
import Reveal from '@/c/Reveal';
import TechList from '@/c/TechList';

const Flagship = () => {
  return (
    <Reveal className='grid overflow-hidden rounded-2xl border border-accent/40 bg-primary/80 lg:grid-cols-[1.2fr_1fr]'>
      <Image
        src={flagship.img}
        alt={`Screenshot of ${flagship.title}`}
        width={1000}
        height={600}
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
        <TechList items={flagship.tech} />
        <div className='flex flex-wrap gap-4'>
          {flagship.links.map((link, i) => (
            <a
              key={link.url}
              href={link.url}
              target='_blank'
              rel='noopener noreferrer'
              className={`inline-flex items-center gap-2 rounded-lg px-5 py-3 font-semibold transition-colors duration-300 ${
                i === 0
                  ? 'bg-accent text-dark hover:bg-accent2'
                  : 'border border-accent text-white hover:border-accent2 hover:text-accent2'
              }`}
            >
              {link.label}
              <HiArrowTopRightOnSquare aria-hidden='true' />
            </a>
          ))}
        </div>
      </div>
    </Reveal>
  );
};

export default Flagship;
