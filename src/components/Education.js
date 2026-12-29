import { education } from '@/data/resume';
import Timeline from '@/c/Timeline';

const Education = () => {
  return (
    <section className='mt-24 w-full'>
      <h2 className='h2 mb-10'>Education</h2>
      <Timeline>
        {education.map((school) => (
          <div key={school.type}>
            <h3 className='text-xl font-bold text-accent md:text-2xl'>
              {school.type}
            </h3>
            <div className='mt-1'>
              {school.time} |{' '}
              <span className='text-accent2'>{school.location}</span>
            </div>
            <ul className='ml-4 mt-3 list-disc space-y-2 text-sm leading-relaxed md:text-base'>
              {school.info.map((item) => (
                <li key={item} className='pl-1'>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Timeline>
    </section>
  );
};

export default Education;
