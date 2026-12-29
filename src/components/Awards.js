import { achievements, awards } from '@/data/site';
import Reveal from '@/c/Reveal';

const Awards = () => {
  return (
    <>
      <div className='grid gap-6 lg:grid-cols-3'>
        {awards.map((award) => (
          <Reveal
            key={award.title}
            className='flex flex-col gap-2 rounded-xl border border-amber-300/30 bg-primary/80 p-6'
          >
            <div className='text-2xl font-bold text-amber-300'>
              {award.place}
            </div>
            <h3 className='text-lg font-semibold text-white'>{award.title}</h3>
            <div className='text-sm text-accent2'>
              {award.host}, {award.date}
            </div>
            <p className='!leading-relaxed'>
              <a
                href={award.url}
                target='_blank'
                rel='noopener noreferrer'
                className='underline decoration-accent/60 underline-offset-4 hover:text-accent2'
              >
                {award.detail}
              </a>
            </p>
            {award.prize && (
              <p className='text-sm !leading-relaxed'>Prize: {award.prize}</p>
            )}
          </Reveal>
        ))}
      </div>
      <ul className='mt-6 grid gap-x-10 gap-y-2 md:grid-cols-2'>
        {achievements.map((item) => (
          <li
            key={item}
            className='border-l-2 border-accent2 pl-4 text-white/80'
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
};

export default Awards;
