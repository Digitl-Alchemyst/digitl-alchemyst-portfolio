import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

// A skill's icon with its name in a label on hover or tap. The label is drawn on
// the page body because the skills panel scrolls and would cut it off.
const SkillIcon = ({ name, Icon }) => {
  const [spot, setSpot] = useState(null);

  const show = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    const center = box.left + box.width / 2;
    const edge = 110;
    setSpot({
      left: Math.min(Math.max(center, edge), window.innerWidth - edge),
      top: box.top - 8,
    });
  };
  const hide = () => setSpot(null);

  useEffect(() => {
    if (!spot) return undefined;
    window.addEventListener('scroll', hide, true);
    return () => window.removeEventListener('scroll', hide, true);
  }, [spot]);

  return (
    <li
      onPointerEnter={show}
      onPointerLeave={hide}
      className='text-2xl transition-colors duration-200 hover:text-accent2'
    >
      <Icon aria-hidden='true' />
      <span className='sr-only'>{name}</span>
      {spot &&
        createPortal(
          <span
            aria-hidden='true'
            style={spot}
            className='pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-md border border-accent/40 bg-dark px-2 py-1 text-xs font-medium text-white shadow-lg'
          >
            {name}
          </span>,
          document.body
        )}
    </li>
  );
};

export default SkillIcon;
