import { useEffect, useState } from 'react';

// Starts false so the first client render matches the server's HTML, then
// follows the visitor's setting. (framer-motion's own hook reads the setting
// during the first render, which breaks hydration.)
const useReducedMotion = () => {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return reduced;
};

export default useReducedMotion;
