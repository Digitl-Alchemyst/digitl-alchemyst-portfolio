import { experience } from '@/data/resume';
import Timeline from '@/c/Timeline';

const WorkExperience = () => {
  return (
    <Timeline title='Experience'>
      {experience.map((job) => (
        <div key={`${job.company}-${job.time}`}>
          <h3 className='text-xl font-bold capitalize md:text-2xl'>
            {job.position}&nbsp;{' '}
            {job.companyLink ? (
              <a
                href={job.companyLink}
                target='_blank'
                rel='noopener noreferrer'
                className='font-semibold text-accent hover:text-accent2'
              >
                @{job.company}
              </a>
            ) : (
              <span className='font-semibold text-accent opacity-80'>
                @{job.company}
              </span>
            )}
          </h3>
          <span className='text-lg'>
            {job.time} |{' '}
            <span className='text-base text-accent2'>{job.location}</span>
          </span>
          <ul className='ml-4 mt-2 list-disc space-y-1 text-xs font-medium md:text-sm'>
            {job.duties.map((duty) => (
              <li key={duty} className='pl-1'>
                {duty}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Timeline>
  );
};

export default WorkExperience;
