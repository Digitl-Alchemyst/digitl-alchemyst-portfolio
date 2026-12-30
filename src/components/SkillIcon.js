import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import useReducedMotion from '@/hooks/useReducedMotion';

const springConfig = { stiffness: 100, damping: 5 };

// A skill's icon with its name in Aceternity UI's Animated Tooltip, the one
// from the Ex-Bankers Toolkit: it springs up, then tilts and slides with the
// mouse. It is drawn on the page body because the skills panel scrolls and
// would cut it off.
const SkillIcon = ({ name, Icon }) => {
  const [open, setOpen] = useState(false);
  const [spot, setSpot] = useState(null);
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const rotate = useSpring(
    useTransform(x, [-100, 100], [-45, 45]),
    springConfig
  );
  const translateX = useSpring(
    useTransform(x, [-100, 100], [-50, 50]),
    springConfig
  );

  const show = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    const center = box.left + box.width / 2;
    const edge = Math.min(150, window.innerWidth / 2);
    setSpot({
      left: Math.min(Math.max(center, edge), window.innerWidth - edge),
      top: box.top - 10,
    });
    setOpen(true);
  };

  // The icons are small, so the mouse position is scaled up to get the tilt a
  // larger picture would give.
  const follow = (event) => {
    if (reduceMotion || event.pointerType === 'touch') return;
    const box = event.currentTarget.getBoundingClientRect();
    const half = box.width / 2;
    x.set(((event.clientX - box.left - half) / half) * 40);
  };

  useEffect(() => {
    if (!open) return undefined;
    const hide = () => setOpen(false);
    window.addEventListener('scroll', hide, true);
    return () => window.removeEventListener('scroll', hide, true);
  }, [open]);

  const away = reduceMotion
    ? { opacity: 0 }
    : { opacity: 0, y: 20, scale: 0.6 };

  return (
    <li
      onPointerEnter={show}
      onPointerMove={follow}
      onPointerLeave={() => setOpen(false)}
      className='text-2xl transition duration-500 hover:scale-110 hover:text-accent2'
    >
      <Icon aria-hidden='true' />
      <span className='sr-only'>{name}</span>
      {spot &&
        createPortal(
          <div
            aria-hidden='true'
            style={spot}
            className='pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-full'
          >
            <AnimatePresence>
              {open && (
                <motion.div
                  data-skill-label
                  initial={away}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: reduceMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 260, damping: 10 },
                  }}
                  exit={{ ...away, transition: { duration: 0.15 } }}
                  style={{ translateX, rotate }}
                  className='relative whitespace-nowrap rounded-md bg-black px-4 py-2 text-base font-bold text-white shadow-xl'
                >
                  <div className='absolute inset-x-10 -bottom-px h-px w-[20%] bg-gradient-to-r from-transparent via-emerald-500 to-transparent' />
                  <div className='absolute -bottom-px left-10 h-px w-[40%] bg-gradient-to-r from-transparent via-sky-500 to-transparent' />
                  {name}
                </motion.div>
              )}
            </AnimatePresence>
          </div>,
          document.body
        )}
    </li>
  );
};

export default SkillIcon;
