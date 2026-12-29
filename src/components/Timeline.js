import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import useReducedMotion from '@/hooks/useReducedMotion';
import LiIcon from '@/c/LiIcon';
import Reveal from '@/c/Reveal';

const TimelineItem = ({ children }) => {
  const ref = useRef(null);
  return (
    <li ref={ref} className='relative pb-14 pl-14 last:pb-0 md:pl-24'>
      <LiIcon reference={ref} />
      <Reveal>{children}</Reveal>
    </li>
  );
};

// Vertical timeline whose line fills as the reader scrolls. The fill tracks the
// middle of the screen, so it always lines up with the entry being read.
const Timeline = ({ children }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start center', 'end center'],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.001,
  });

  return (
    <div ref={ref} className='relative'>
      <div className='absolute bottom-0 left-[18px] top-2 w-1 rounded bg-white/10 md:left-[34px]' />
      <motion.div
        style={{ scaleY: reduceMotion ? 1 : scaleY }}
        className='absolute bottom-0 left-[18px] top-2 w-1 origin-top rounded bg-light md:left-[34px]'
      />
      <ul>
        {React.Children.map(children, (child) => (
          <TimelineItem>{child}</TimelineItem>
        ))}
      </ul>
    </div>
  );
};

export default Timeline;
