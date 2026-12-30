import Link from 'next/link';
import { experience } from '@/data/resume';
import { projectPath } from '@/data/site';
import Timeline from '@/c/Timeline';

const Job = ({ job }) => {
  return (
    <>
      <h3 className='text-xl font-bold md:text-2xl'>
        {job.companyLink ? (
          <a
            href={job.companyLink}
            target='_blank'
            rel='noopener noreferrer'
            className='text-accent hover:text-accent2'
          >
            {job.company}
          </a>
        ) : (
          <span className='text-accent'>{job.company}</span>
        )}
      </h3>
      <p className='text-base font-semibold md:text-lg'>{job.position}</p>
      <p className='text-sm md:text-base'>
        {job.time && <>{job.time} | </>}
        <span className='text-accent2'>{job.location}</span>
      </p>
      {job.summary && <p className='mt-2 text-sm italic'>{job.summary}</p>}
      <ul className='ml-4 mt-2 list-disc space-y-1 text-sm font-medium'>
        {job.duties.map((duty) => (
          <li key={duty} className='pl-1'>
            {duty}
          </li>
        ))}
      </ul>
      {job.slug && (
        <Link
          href={projectPath(job.slug)}
          className='mt-3 inline-block text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent2'
        >
          See the {job.projectName || job.company} project
        </Link>
      )}
    </>
  );
};

const WorkExperience = () => {
  return experience.map(({ id, title, jobs }) => (
    <Timeline key={id} id={id} title={title}>
      {jobs.map((job) => (
        <Job key={job.company} job={job} />
      ))}
    </Timeline>
  ));
};

export default WorkExperience;
