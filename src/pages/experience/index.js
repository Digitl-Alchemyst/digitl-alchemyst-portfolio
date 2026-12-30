import PageShell from '@/c/PageShell';
import WorkExperience from '@/c/Experience';
import MoreProjects from '@/c/MoreProjects';
import Education from '@/c/Education';
import ParticlesContainer from '@/c/ParticlesContainer';
import { LinkArrow } from '@/c/icons';
import { moreProjects } from '@/data/projects';
import { experience } from '@/data/resume';
import { contact } from '@/data/site';

const sections = [
  ...experience,
  { id: 'more-projects', title: 'More Projects' },
  { id: 'education', title: 'Education' },
];

export const getStaticProps = () => ({ props: { more: moreProjects } });

const Experience = ({ more }) => {
  return (
    <>
      <ParticlesContainer />
      <PageShell title='Resume' heading='My Education & Work Experience'>
        <div className='flex justify-center'>
          <a
            href={contact.resume}
            target='_blank'
            rel='noopener noreferrer'
            className='button'
          >
            My Resume
            <LinkArrow className='ml-2 w-6' />
          </a>
        </div>
        <nav aria-label='Resume sections' className='mb-16 mt-8'>
          <ul className='flex flex-wrap justify-center gap-x-6 gap-y-3 font-semibold'>
            {sections.map(({ id, title }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className='text-accent underline underline-offset-4 hover:text-accent2'
                >
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <WorkExperience />
        <MoreProjects groups={more} />
        <Education />
      </PageShell>
    </>
  );
};

export default Experience;
