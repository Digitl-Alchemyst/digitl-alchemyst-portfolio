import Link from 'next/link';
import { projectPath } from '@/data/site';

// Compact list of every project the timelines don't cover.
const MoreProjects = ({ groups }) => {
  return (
    <section id='more-projects' className='mt-28 w-full scroll-mt-28'>
      <h2 className='mb-12 w-full text-center text-4xl font-bold md:mb-20 md:text-6xl'>
        More Projects
      </h2>
      <div className='mx-auto w-full space-y-10 md:w-[85%]'>
        {groups.map(({ name, items }) => (
          <div key={name}>
            <h3 className='text-xl font-bold md:text-2xl'>{name}</h3>
            <ul className='mt-3 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3'>
              {items.map(({ slug, title, description }) => (
                <li key={title}>
                  {slug ? (
                    <Link
                      href={projectPath(slug)}
                      className='font-semibold text-accent underline underline-offset-4 hover:text-accent2'
                    >
                      {title}
                    </Link>
                  ) : (
                    <span className='font-semibold text-accent'>{title}</span>
                  )}
                  <p className='text-sm'>{description}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MoreProjects;
