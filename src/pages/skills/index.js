import CountUp from 'react-countup';
import useReducedMotion from '@/hooks/useReducedMotion';
import PageShell from '@/c/PageShell';
import Section from '@/c/Section';
import TechList from '@/c/TechList';
import Awards from '@/c/Awards';
import ContactBanner from '@/c/ContactBanner';
import { certifications, contributions, skills } from '@/data/skills';

const counters = [
  { end: 13, label: 'Years of experience' },
  { end: 42, label: 'Satisfied clients' },
  { end: 28, label: 'Projects completed' },
  { end: 64, label: 'Open source contributions' },
];

const DetailList = ({ items }) => {
  return (
    <ul>
      {items.map((item) => (
        <li
          key={item.title}
          className='flex justify-between gap-6 border-b border-white/10 py-3'
        >
          <span className='text-white/80'>{item.title}</span>
          <span className='text-right text-accent2'>{item.detail}</span>
        </li>
      ))}
    </ul>
  );
};

const Skills = () => {
  const reduceMotion = useReducedMotion();
  return (
    <PageShell
      title='Skills & awards'
      heading='Skills and awards'
      intro='I work across the whole product: design, front end, back end, infrastructure, and the video and graphics around it.'
    >
      <dl className='mb-20 grid grid-cols-2 gap-6 md:grid-cols-4'>
        {counters.map((counter) => (
          <div
            key={counter.label}
            className='flex flex-col-reverse border-l-2 border-accent2 pl-4'
          >
            <dt className='text-sm text-white/70'>{counter.label}</dt>
            <dd className='text-3xl font-extrabold text-accent xl:text-4xl'>
              <CountUp end={counter.end} duration={reduceMotion ? 0 : 2} />+
            </dd>
          </div>
        ))}
      </dl>
      <Section title='Skills'>
        <div className='grid gap-x-12 gap-y-8 md:grid-cols-2'>
          {skills.map((group) => (
            <div key={group.title}>
              <h3 className='mb-3 font-semibold text-white'>{group.title}</h3>
              <TechList items={group.items} />
            </div>
          ))}
        </div>
      </Section>
      <Section id='awards' title='Awards and achievements'>
        <Awards />
      </Section>
      <div className='grid gap-x-12 lg:grid-cols-2'>
        <Section title='Certifications and courses'>
          <DetailList items={certifications} />
        </Section>
        <Section title='Open source'>
          <DetailList items={contributions} />
        </Section>
      </div>
      <ContactBanner />
    </PageShell>
  );
};

export default Skills;
