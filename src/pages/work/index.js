import PageShell from '@/c/PageShell';
import Section from '@/c/Section';
import Flagship from '@/c/Flagship';
import WorkCard from '@/c/WorkCard';
import ContactBanner from '@/c/ContactBanner';
import { clientWork, otherBusinesses, primaryBusinesses } from '@/data/site';

const Work = () => {
  return (
    <PageShell
      title='Businesses & client work'
      heading='Businesses and client work'
      intro='Real companies running on sites I designed and built.'
    >
      <Section title='Flagship'>
        <Flagship />
      </Section>
      <Section title='Businesses'>
        <div className='grid gap-8 lg:grid-cols-2'>
          {primaryBusinesses.map((item) => (
            <WorkCard key={item.title} item={item} large />
          ))}
          {otherBusinesses.map((item) => (
            <WorkCard key={item.title} item={item} />
          ))}
        </div>
      </Section>
      <Section title='Client work'>
        <div className='grid items-start gap-8 lg:grid-cols-3'>
          {clientWork.map((item) => (
            <WorkCard key={item.title} item={item} />
          ))}
        </div>
      </Section>
      <ContactBanner />
    </PageShell>
  );
};

export default Work;
