const TechList = ({ items = [] }) => {
  return (
    <ul className='flex flex-wrap gap-2'>
      {items.map((item) => (
        <li
          key={item}
          className='rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs text-sky-200'
        >
          {item}
        </li>
      ))}
    </ul>
  );
};

export default TechList;
