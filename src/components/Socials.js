import {
  RiYoutubeLine,
  RiInstagramLine,
  RiFacebookLine,
  RiTwitterLine,
  RiGithubLine,
  RiLinkedinLine,
} from 'react-icons/ri';
import { motion } from 'framer-motion';

const Socials = () => {
  return (
    <div className='flex items-center gap-x-2 text-xl text-accent'>
      <motion.a
        href='https://github.com/Digitl-Alchemyst'
        target='_blank'
        rel='noopener noreferrer'
        aria-label='GitHub'
        className='p-2 transition-all duration-300 hover:text-accent2'
        whileHover={{ y: -2 }}
      >
        <RiGithubLine />
      </motion.a>
      <motion.a
        href='https://www.linkedin.com/in/steven-watkins-02105b155/'
        target='_blank'
        rel='noopener noreferrer'
        aria-label='LinkedIn'
        className='p-2 transition-all duration-300 hover:text-accent2'
        whileHover={{ y: -2 }}
      >
        <RiLinkedinLine />
      </motion.a>
      <motion.a
        href='https://twitter.com/DigitlAlchemyst'
        target='_blank'
        rel='noopener noreferrer'
        aria-label='Twitter'
        className='p-2 transition-all duration-300 hover:text-accent2'
        whileHover={{ y: -2 }}
      >
        <RiTwitterLine />
      </motion.a>
      <motion.a
        href='https://www.youtube.com/@digitalalchemyst'
        target='_blank'
        rel='noopener noreferrer'
        aria-label='YouTube'
        className='p-2 transition-all duration-300 hover:text-accent2'
        whileHover={{ y: -2 }}
      >
        <RiYoutubeLine />
      </motion.a>
      <motion.a
        href='https://www.instagram.com/digital_alchemyst/'
        target='_blank'
        rel='noopener noreferrer'
        aria-label='Instagram'
        className='p-2 transition-all duration-300 hover:text-accent2'
        whileHover={{ y: -2 }}
      >
        <RiInstagramLine />
      </motion.a>
      <motion.a
        href='https://www.facebook.com/DigitalAlchemyst'
        target='_blank'
        rel='noopener noreferrer'
        aria-label='Facebook'
        className='p-2 transition-all duration-300 hover:text-accent2'
        whileHover={{ y: -2 }}
      >
        <RiFacebookLine />
      </motion.a>
    </div>
  );
};

export default Socials;
