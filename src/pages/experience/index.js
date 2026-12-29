import PageShell from '@/c/PageShell';
import WorkExperience from '@/c/Experience';
import Education from '@/c/Education';
import { contact } from '@/data/site';

const Experience = () => {
  return (
    <PageShell title='Resume' heading='Experience and education'>
      <div className='-mt-6 mb-16 flex flex-wrap items-center gap-6'>
        <a
          href={contact.resume}
          target='_blank'
          rel='noopener noreferrer'
          className='button'
        >
          Resume (PDF)
        </a>
      </div>
      <WorkExperience />
      <Education />
    </PageShell>
  );
};

export default Experience;
