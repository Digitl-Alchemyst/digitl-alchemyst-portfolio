import React, { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import useReducedMotion from '@/hooks/useReducedMotion';
import LiIcon from '@/c/LiIcon';

const TimelineItem = ({ children }) => {
  const ref = useRef(null);
  return (
    <li
      ref={ref}
      className='my-8 ml-[68px] flex flex-col items-start justify-between first:mt-0 last:mb-0 md:mx-auto md:w-[60%]'
    >
      <LiIcon reference={ref} />
      {/* Slides up once as it scrolls in. No per-item delay and no spring:
          those left later entries out of place and made them overshoot. */}
      <motion.div
        initial={{ y: 75 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </li>
  );
};

// Vertical timeline whose line fills as the reader scrolls. The fill tracks the
// middle of the screen, so it always lines up with the entry being read.
const Timeline = ({ id, title, children }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start center', 'end center'],
  });

  return (
    <section id={id} className='mt-28 w-full scroll-mt-28 first-of-type:mt-8'>
      <h2 className='mb-12 w-full text-center text-4xl font-bold md:mb-20 md:text-6xl'>
        {title}
      </h2>
      <div ref={ref} className='relative mx-auto w-full md:w-[85%]'>
        <motion.div
          style={{ scaleY: reduceMotion ? 1 : scrollYProgress }}
          className='absolute left-9 top-0 mt-1 h-full w-[4px] origin-top rounded-md bg-light'
        />
        <ul className='flex w-full flex-col justify-between md:pl-4'>
          {React.Children.map(children, (child) => (
            <TimelineItem>{child}</TimelineItem>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Timeline;
