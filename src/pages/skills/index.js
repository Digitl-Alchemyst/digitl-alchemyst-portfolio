import React, { useState } from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { slideIn } from '#/variants';
import useReducedMotion from '@/hooks/useReducedMotion';
import Avatar from '@/c/Avatar';
import Layout from '@/c/Layout';
import Seo from '@/c/Seo';
import SkillIcon from '@/c/SkillIcon';
import { achievements, awards } from '@/data/site';
import {
  certifications,
  contributions,
  moreSkills,
  skills,
} from '@/data/skills';
import skillIcons from '@/data/skillIcons';

const counters = [
  { end: 16, label: 'Years of Experience' },
  { end: 58, label: 'Satisfied Clients' },
  { end: 142, label: 'Projects Completed' },
  { end: 85, label: 'Open Source Contributions' },
];

const SkillRows = () =>
  [...skills, ...moreSkills].map((group) => (
    <div
      key={group.title}
      className='flex w-full flex-col items-center gap-x-4 px-2 text-accent2 md:flex-row'
    >
      <h3 className='mb-2 shrink-0 font-light md:mb-1 md:w-40'>
        {group.title}
      </h3>
      <ul className='mb-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-accent md:justify-start'>
        {group.items.map((item) => (
          <SkillIcon key={item} name={item} Icon={skillIcons[item]} />
        ))}
      </ul>
    </div>
  ));

const DetailRows = ({ items }) =>
  items.map((item) => (
    <div
      key={item.title}
      className='flex max-w-max flex-col items-center gap-x-2 px-2 text-center text-accent2 md:flex-row md:text-left'
    >
      <div className='font-light'>{item.title}</div>
      <div className='hidden md:flex'>-</div>
      <div className='mb-2 md:mb-0'>{item.detail}</div>
    </div>
  ));

const AwardRows = () => (
  <>
    {awards.map((award) => (
      <div
        key={award.title}
        className='mb-6 flex w-full flex-col px-4 text-accent2'
      >
        <div className='mb-2 flex items-center justify-between gap-x-4'>
          <h3 className='text-lg font-semibold text-accent'>{award.title}</h3>
          <div className='shrink-0 text-sm font-medium'>{award.date}</div>
        </div>
        <div className='mb-1'>
          <span className='mr-2 font-medium'>Host:</span>
          {award.host}
        </div>
        <div className='mb-1'>
          <span className='mr-2 font-medium'>Sponsors:</span>
          {award.sponsors.join(', ')}
        </div>
        <div className='mb-1'>
          <span className='mr-2 font-medium'>Award:</span>
          <span className='font-bold text-accent'>
            {award.winner || award.place}
          </span>
        </div>
        {award.prize && (
          <div className='mb-1'>
            <div className='mb-1 font-medium'>Prize:</div>
            <ul className='ml-4 list-disc'>
              {award.prize.split(', ').map((prize) => (
                <li key={prize}>{prize}</li>
              ))}
            </ul>
          </div>
        )}
        <a
          href={award.url}
          target='_blank'
          rel='noopener noreferrer'
          className='underline underline-offset-4 hover:text-accent'
        >
          {award.detail}
        </a>
      </div>
    ))}
    <div className='w-full px-4 text-accent2'>
      <h3 className='text-lg font-semibold text-accent'>Achievements</h3>
      <ul className='ml-4 list-disc'>
        {achievements.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  </>
);

const tabs = [
  { title: 'skills', content: <SkillRows /> },
  { title: 'awards', content: <AwardRows /> },
  { title: 'contributions', content: <DetailRows items={contributions} /> },
  { title: 'certifications', content: <DetailRows items={certifications} /> },
];

const Skills = () => {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  return (
    <>
      <Seo
        title='Developer Skills & Awards'
        description='Skills and awards of Steven Watkins: Next.js, React, TypeScript, Supabase, Sanity, AI agents and more, with 1st and 2nd place in PapaReact SaaS challenges.'
      />

      <main className='relative min-h-screen'>
        <Layout className='!pb-36 !pt-30 xl:!pb-10 xl:!pr-26 xl:!pt-26'>
          {/* Avatar  */}
          <motion.div
            variants={slideIn('right', 0.2)}
            initial='hidden'
            animate='show'
            className='absolute bottom-0 left-0 hidden h-full max-h-[min(50%,450px)] w-full max-w-[50%] xl:flex'
          >
            <Avatar />
          </motion.div>

          {/* Page Content  */}
          <div className='mx-auto flex w-full flex-col items-center gap-x-6 xl:flex-row xl:justify-center'>
            {/* Text & Counters */}
            <div className='flex flex-col justify-center xl:ml-78 xl:flex-1'>
              <motion.h1
                variants={slideIn('right', 0.3)}
                initial='hidden'
                animate='show'
                className='h2'
              >
                Crafting unique{' '}
                <span className='text-accent'>digital experiences</span>{' '}
                captivating users through{' '}
                <span className='text-accent2'>alchemical designs</span>
              </motion.h1>
              <motion.p
                variants={slideIn('right', 0.4)}
                initial='hidden'
                animate='show'
                className='mx-auto mb-10 max-w-[500px] rounded-lg border border-solid border-accent2/30 bg-slate-700/80 px-3 py-5 text-xs text-sky-300 md:text-sm xl:mx-0 xl:mb-8 xl:max-w-[850px] xl:px-4'
              >
                Throughout my life, I&apos;ve been drawn to the world of
                technology, and it was in web application development that I
                found my true passion. Starting with humble experiments in HTML
                and CSS, I steadily honed my skills, delving into JavaScript and
                its frameworks to create dynamic and interactive web
                applications. Late nights were spent tirelessly coding, driven
                by an unyielding ambition to excel in my craft. As the years
                passed, I encountered various challenges and learned from both
                successes and failures. My journey as a web application
                developer has been one of continuous growth and adaptation. I
                embraced the ever-changing landscape of technology, staying
                updated with the latest trends and tools to ensure my work
                remained innovative and cutting-edge. Sharing my knowledge and
                contributing to the community became second nature, and I found
                immense satisfaction in helping aspiring developers along their
                paths. The projects I&apos;ve undertaken, ranging from startups
                to established companies, have provided me with valuable
                experiences that have shaped me into the developer I am today.
                As I stand at this juncture, I am filled with a profound sense
                of purpose, ready to face new challenges and create impactful
                solutions that push the boundaries of web application
                development.
              </motion.p>

              {/* Counters  */}
              <motion.dl
                variants={slideIn('right', 0.6)}
                initial='hidden'
                animate='show'
                className='mx-auto mb-10 flex gap-x-2 md:max-w-2xl xl:mx-0 xl:mb-0 xl:max-w-3xl xl:gap-x-3'
              >
                {counters.map((counter) => (
                  <div
                    key={counter.label}
                    className='relative flex flex-1 flex-col-reverse items-center justify-end after:absolute after:right-0 after:top-0 after:h-full after:w-[1px] after:bg-accent2'
                  >
                    <dt className='mr-2 max-w-[100px] text-[11px] capitalize leading-[1.4] md:text-sm md:tracking-[1px]'>
                      {counter.label}
                    </dt>
                    <dd className='whitespace-nowrap text-2xl font-extrabold text-accent xl:text-4xl'>
                      <CountUp
                        start={0}
                        end={counter.end}
                        duration={reduceMotion ? 0 : 5}
                      />{' '}
                      +
                    </dd>
                  </div>
                ))}
              </motion.dl>
            </div>

            {/* Info  */}
            <motion.div
              variants={slideIn('left', 0.4)}
              initial='hidden'
              animate='show'
              className='flex w-full flex-col xl:h-[560px] xl:w-[40%] xl:shrink-0'
            >
              <div className='mx-auto mb-6 flex flex-wrap justify-center gap-x-4 gap-y-4 xl:mx-0 xl:gap-x-8'>
                {tabs.map((tab, tabIndex) => (
                  <button
                    key={tab.title}
                    type='button'
                    aria-pressed={index === tabIndex}
                    onClick={() => setIndex(tabIndex)}
                    className={`${
                      index === tabIndex
                        ? 'text-accent2 after:w-full after:bg-accent2'
                        : 'after:w-8 after:bg-white'
                    } relative cursor-pointer capitalize after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:transition-all after:duration-300 xl:text-lg`}
                  >
                    {tab.title}
                  </button>
                ))}
              </div>
              <div
                key={index}
                tabIndex={0}
                role='region'
                aria-label={tabs[index].title}
                className='flex flex-col items-center gap-y-2 overflow-y-auto rounded-xl border border-sky-400/20 bg-lime-400/20 px-2 py-4 xl:items-start xl:gap-y-3 xl:py-6'
              >
                {tabs[index].content}
              </div>
            </motion.div>
          </div>
        </Layout>
      </main>
    </>
  );
};

export default Skills;
