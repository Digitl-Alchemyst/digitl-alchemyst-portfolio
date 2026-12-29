const Section = ({ id, title, intro, children }) => {
  return (
    <section id={id} className='mb-20 scroll-mt-28'>
      <h2 className='h2 !mb-2'>{title}</h2>
      {intro && <p className='mb-6 max-w-3xl'>{intro}</p>}
      <div className='mt-6'>{children}</div>
    </section>
  );
};

export default Section;
