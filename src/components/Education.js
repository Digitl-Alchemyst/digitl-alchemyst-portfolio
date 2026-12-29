import { education } from '@/data/resume';
import Timeline from '@/c/Timeline';

const Education = () => {
  return (
    <Timeline title='Education'>
      {education.map((school) => (
        <div key={school.type}>
          <h3 className='text-xl font-bold capitalize text-accent md:text-2xl'>
            {school.type}
          </h3>
          <span className='text-lg'>
            {school.time} |{' '}
            <span className='text-base text-accent2'>{school.location}</span>
          </span>
          <ul className='ml-4 mt-2 list-disc space-y-1 text-xs font-medium md:text-sm'>
            {school.info.map((item) => (
              <li key={item} className='pl-1'>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Timeline>
  );
};

export default Education;
