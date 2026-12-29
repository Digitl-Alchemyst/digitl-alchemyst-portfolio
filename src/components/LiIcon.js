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
    <figure aria-hidden='true' className='absolute left-0 stroke-accent2'>
      <svg className='-rotate-90' width='75' height='75' viewBox='0 0 100 100'>
        <circle
          cx='75'
          cy='50'
          r='25'
          className='fill-slate-700 stroke-slate-100/70 stroke-1'
        />
        <motion.circle
          cx='75'
          cy='50'
          r='20'
          style={{ pathLength: reduceMotion ? 1 : scrollYProgress }}
          className='fill-slate-700 stroke-[6px]'
        />
        <circle
          cx='75'
          cy='50'
          r='10'
          className='animate-pulse fill-slate-200 stroke-0'
        />
      </svg>
    </figure>
  );
};

export default LiIcon;
