import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper';
import 'swiper/css';
import 'swiper/css/pagination';
import Image from 'next/image';
import { BsArrowRight, BsYoutube } from 'react-icons/bs';
import SwiperNav from '@/c/SwiperNav';
import { TbLivePhoto } from 'react-icons/tb';
import { RiGithubLine } from 'react-icons/ri';
import { projects } from '@/data/site';

const CARDS_PER_SLIDE = 4;
const slides = [];
for (let i = 0; i < projects.length; i += CARDS_PER_SLIDE) {
  slides.push(projects.slice(i, i + CARDS_PER_SLIDE));
}

const links = [
  { key: 'demo', label: 'Live Demo', Icon: TbLivePhoto },
  { key: 'yt', label: 'Youtube Demo', Icon: BsYoutube },
  { key: 'github', label: 'Github', Icon: RiGithubLine },
];

const ProjectsSlider = () => {
  return (
    <Swiper
      spaceBetween={10}
      autoHeight={true}
      pagination={{
        clickable: true,
      }}
      modules={[Pagination]}
      className='w-full !pb-10'
    >
      {slides.map((cards) => (
        <SwiperSlide key={cards[0].title}>
          {({ isActive }) => (
            // Off-screen slides stay out of the keyboard order
            <div
              inert={isActive ? undefined : ''}
              className='grid grid-cols-1 gap-4 lg:grid-cols-2'
            >
              {cards.map((card) => (
                <div key={card.title} className='group'>
                  <div className='relative flex items-center justify-center overflow-hidden rounded-md'>
                    {/* Images  */}
                    <Image
                      src={card.img}
                      alt={`Screenshot of ${card.title}`}
                      width={500}
                      height={281}
                      sizes='(min-width: 960px) 500px, 100vw'
                      className='aspect-video w-full object-cover object-top'
                    />
                    {/* Overlay Gradient */}
                    <div className='absolute inset-0 bg-gradient-to-l from-transparent via-accent to-accent2 opacity-0 transition-all duration-700 group-hover:opacity-60' />
                    {/* Title */}
                    <div className='absolute bottom-0 hidden w-full translate-y-full px-4 transition-all duration-500 group-hover:-translate-y-10 lg:block group-hover:xl:-translate-y-26'>
                      <a
                        href={card.demo || card.github}
                        target='_blank'
                        rel='noopener noreferrer'
                        tabIndex={-1}
                        className='flex items-center justify-center gap-x-2 font-bold tracking-[0.1rem] text-primary'
                      >
                        <div className='text-lg'>{card.title}</div>
                        <div className='text-sm'>{card.description}</div>
                        <BsArrowRight className='shrink-0 text-xl' />
                      </a>
                    </div>
                  </div>

                  {/* Hover titles don't exist on touch screens */}
                  <div className='mt-3 text-center text-sm lg:sr-only'>
                    <span className='font-bold text-accent'>{card.title}</span>{' '}
                    {card.description}
                  </div>

                  {/* Project Links  */}
                  <div className='mt-2 flex flex-wrap items-center justify-center gap-x-4 text-xs font-semibold tracking-[0.1rem] text-slate-400 xl:text-base xl:tracking-[0.2rem]'>
                    {links
                      .filter(({ key }) => card[key])
                      .map(({ key, label, Icon }) => (
                        <a
                          key={key}
                          href={card[key]}
                          target='_blank'
                          rel='noopener noreferrer'
                          aria-label={`${card.title}: ${label}`}
                          className='flex items-center gap-x-3 py-1 transition-all duration-300 hover:text-accent2'
                        >
                          <Icon className='h-8 w-8' aria-hidden='true' />{' '}
                          {label}
                        </a>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </SwiperSlide>
      ))}
      <SwiperNav />
    </Swiper>
  );
};

export default ProjectsSlider;
