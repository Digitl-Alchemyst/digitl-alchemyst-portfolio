import Image from 'next/image';
import { BsYoutube } from 'react-icons/bs';
import { HiArrowTopRightOnSquare } from 'react-icons/hi2';
import { RiGithubLine } from 'react-icons/ri';
import PlainShell from '@/c/PlainShell';
import Reveal from '@/c/Reveal';
import ContactBanner from '@/c/ContactBanner';
import { projects } from '@/data/site';

const links = [
  { key: 'demo', label: 'Demo', Icon: HiArrowTopRightOnSquare },
  { key: 'yt', label: 'Video', Icon: BsYoutube },
  { key: 'github', label: 'Code', Icon: RiGithubLine },
];

const Projects = () => {
  return (
    <PlainShell
      title='Portfolio projects'
      heading='Portfolio projects'
      intro='Demos, clones and experiments where I learned and tested ideas. My launched products are under Live apps.'
    >
      <div className='mb-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3'>
        {projects.map((project) => (
          <Reveal key={project.title} className='flex flex-col'>
            <Image
              src={project.img}
              alt={`Screenshot of ${project.title}`}
              width={500}
              height={300}
              sizes='(min-width: 960px) 380px, 100vw'
              className='aspect-[5/3] w-full rounded-lg object-cover object-top'
            />
            <h2 className='mt-4 text-lg font-semibold text-white'>
              {project.title}
            </h2>
            <p className='!leading-relaxed'>{project.description}</p>
            <div className='flex gap-5'>
              {links
                .filter(({ key }) => project[key])
                .map(({ key, label, Icon }) => (
                  <a
                    key={key}
                    href={project[key]}
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label={`${project.title}: ${label}`}
                    className='inline-flex items-center gap-2 py-3 text-accent hover:text-accent2'
                  >
                    <Icon aria-hidden='true' /> {label}
                  </a>
                ))}
            </div>
          </Reveal>
        ))}
      </div>
      <ContactBanner />
    </PlainShell>
  );
};

export default Projects;
