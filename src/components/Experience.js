import { experience } from '@/data/resume';
import Timeline from '@/c/Timeline';

const WorkExperience = () => {
  return (
    <section className='w-full'>
      <h2 className='h2 mb-10'>Experience</h2>
      <Timeline>
        {experience.map((job) => (
          <div key={`${job.company}-${job.time}`}>
            <h3 className='text-xl font-bold text-white md:text-2xl'>
              {job.position}{' '}
              {job.companyLink ? (
                <a
                  href={job.companyLink}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-accent hover:text-accent2'
                >
                  @{job.company}
                </a>
              ) : (
                <span className='text-accent'>@{job.company}</span>
              )}
            </h3>
            <div className='mt-1'>
              {job.time} | <span className='text-accent2'>{job.location}</span>
            </div>
            <ul className='ml-4 mt-3 list-disc space-y-2 text-sm leading-relaxed md:text-base'>
              {job.duties.map((duty) => (
                <li key={duty} className='pl-1'>
                  {duty}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Timeline>
    </section>
  );
};

export default WorkExperience;
