import PageShell from '@/c/PageShell';
import Section from '@/c/Section';
import WorkCard from '@/c/WorkCard';
import ContactBanner from '@/c/ContactBanner';
import { addons, liveApps, upcomingApps } from '@/data/site';

const Apps = () => {
  return (
    <PageShell
      title='Live apps & WoW addons'
      heading='Live apps'
      intro='Products I designed, built and launched. Each one opens the real thing.'
    >
      <section className='mb-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3'>
        {liveApps.map((item) => (
          <WorkCard key={item.title} item={item} />
        ))}
        {upcomingApps.map((item) => (
          <WorkCard key={item.title} item={item} />
        ))}
      </section>
      <Section
        id='addons'
        title='World of Warcraft addons'
        intro='Free addons for WoW Forever, published on CurseForge.'
      >
        <div className='grid items-start gap-8 lg:grid-cols-2'>
          {addons.map((item) => (
            <WorkCard key={item.title} item={item} large />
          ))}
        </div>
      </Section>
      <ContactBanner />
    </PageShell>
  );
};

export default Apps;
