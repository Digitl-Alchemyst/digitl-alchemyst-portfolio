import { motion } from 'framer-motion';

// Fades content up once, the first time it scrolls into view. There is no
// per-item delay: a delay that grows with list position leaves later items
// blank after the reader has already reached them.
const Reveal = ({ children, className = '' }) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
