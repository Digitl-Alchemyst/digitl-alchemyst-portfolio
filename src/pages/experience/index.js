import PageShell from '@/c/PageShell';
import WorkExperience from '@/c/Experience';
import Education from '@/c/Education';
import ParticlesContainer from '@/c/ParticlesContainer';
import { LinkArrow } from '@/c/icons';
import { contact } from '@/data/site';

const Experience = () => {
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
        <WorkExperience />
        <Education />
      </PageShell>
    </>
  );
};

export default Experience;
