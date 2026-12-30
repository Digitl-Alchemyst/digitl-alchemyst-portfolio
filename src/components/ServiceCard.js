import Link from 'next/link';
import { HiArrowRight } from 'react-icons/hi2';
import { RxArrowTopRight } from 'react-icons/rx';
import Reveal from '@/c/Reveal';

const linkStyle =
  'inline-flex items-center gap-1.5 py-2 font-semibold text-accent transition-colors duration-300 hover:text-accent2';

const ProofLink = ({ item }) => {
  const label = (
    <>
      {item.title}
      <RxArrowTopRight aria-hidden='true' />
    </>
  );

  return item.url.startsWith('/') ? (
    <Link href={item.url} className={linkStyle}>
      {label}
    </Link>
  ) : (
    <a
      href={item.url}
      target='_blank'
      rel='noopener noreferrer'
      className={linkStyle}
    >
      {label}
    </a>
  );
};

// The original Services page's purple panel with its blue icon, plus the tools
// used and links to real work. `wide` puts the service's points beside the text.
const ServiceCard = ({ service, wide = false }) => {
  const { description, icon: Icon, points, portfolio, proof } = service;
  const { tech, title } = service;
  const Title = wide ? 'h2' : 'h3';

  return (
    <Reveal
      className={`flex flex-col rounded-lg bg-[rgba(65,47,123,0.15)] p-6 transition-colors duration-300 hover:bg-[rgba(89,65,169,0.25)] ${
        wide ? 'gap-8 md:p-10 lg:flex-row lg:items-center lg:gap-14' : ''
      }`}
    >
      <div className='flex flex-1 flex-col'>
        <Icon className='mb-4 text-4xl text-accent' aria-hidden='true' />
        <Title className={wide ? 'h2 !mb-3' : 'mb-2 text-lg font-bold'}>
          {title}
        </Title>
        <p className='text-sm !leading-normal md:text-base'>{description}</p>
        <div className='mt-4 text-xs text-sky-300'>{tech.join(' / ')}</div>
        {proof && (
          <div className='mt-auto flex flex-wrap items-center gap-x-5 pt-4 text-sm'>
            <span className='text-accent2'>See it in</span>
            {proof.map((item) => (
              <ProofLink key={item.title} item={item} />
            ))}
          </div>
        )}
        {portfolio && (
          <div className='mt-auto pt-4 text-sm'>
            <Link href={portfolio} className={linkStyle}>
              See the portfolio <HiArrowRight aria-hidden='true' />
            </Link>
          </div>
        )}
      </div>
      {points && (
        <ul className='flex-1 space-y-4 border-accent2/30 lg:border-l lg:pl-14'>
          {points.map((point) => (
            <li key={point} className='flex gap-3'>
              <span
                className='mt-2.5 h-2 w-2 shrink-0 rounded-full bg-accent2'
                aria-hidden='true'
              />
              {point}
            </li>
          ))}
        </ul>
      )}
    </Reveal>
  );
};

export default ServiceCard;
