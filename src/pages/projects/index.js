import PlainShell from '@/c/PlainShell';
import ProjectCard from '@/c/ProjectCard';
import ContactBanner from '@/c/ContactBanner';
import { boilerplates, projects } from '@/data/site';

const grid = 'mb-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3';

const Projects = () => {
  return (
    <PlainShell
      title='React & Next.js Projects, Free Starters'
      description='Demos and experiments in React and Next.js with live links and source code, plus free Next.js boilerplates and a self-hosted AI automation stack to download.'
      heading='Portfolio projects'
      intro='Demos, clones and experiments where I learned and tested ideas. Open any of them for the full story. My launched products are under Live apps.'
    >
      <a
        href='#boilerplates'
        className='-mt-8 mb-10 inline-block py-3 font-semibold text-accent hover:text-accent2'
      >
        Jump to the free boilerplates
      </a>
      <div className={grid}>
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
      <section id='boilerplates' className='scroll-mt-28'>
        <h2 className='h2 !mb-4'>Free boilerplates</h2>
        <p className='mb-10 max-w-3xl text-base md:text-lg'>
          The starters I build from, free to download and use. The Automation
          Stack comes with a video tutorial.
        </p>
        <div className={grid}>
          {boilerplates.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              demoLabel='Front page'
            />
          ))}
        </div>
      </section>
      <ContactBanner />
    </PlainShell>
  );
};

export default Projects;
