import React from 'react';
import { motion, useScroll } from 'framer-motion';
import useReducedMotion from '@/hooks/useReducedMotion';

const LiIcon = ({ reference }) => {
  const reduceMotion = useReducedMotion();
  // The ring closes as the top of the entry reaches the middle of the screen,
  // whatever the entry's height.
  const { scrollYProgress } = useScroll({
    target: reference,
    offset: ['start end', 'start center'],
  });

  return (
    <figure
      aria-hidden='true'
      className='absolute left-0 top-0 h-10 w-10 stroke-accent2 md:left-2 md:h-14 md:w-14'
    >
      <svg className='h-full w-full -rotate-90' viewBox='0 0 60 60'>
        <circle
          cx='30'
          cy='30'
          r='25'
          className='fill-slate-700 stroke-slate-100/70 stroke-1'
        />
        <motion.circle
          cx='30'
          cy='30'
          r='20'
          style={{ pathLength: reduceMotion ? 1 : scrollYProgress }}
          className='fill-slate-700 stroke-[6px]'
        />
        <circle cx='30' cy='30' r='10' className='fill-slate-200 stroke-0' />
      </svg>
    </figure>
  );
};

export default LiIcon;
