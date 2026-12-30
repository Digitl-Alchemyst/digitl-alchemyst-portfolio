import PageShell from '@/c/PageShell';
import ShowcaseCard from '@/c/ShowcaseCard';
import ConnectRow from '@/c/ConnectRow';
import { addons, liveApps, upcomingApps } from '@/data/site';

const [mainAddon, ...otherAddons] = addons;

const Apps = () => {
  return (
    <PageShell
      title='Live AI & SaaS Apps, WoW Addons'
      description='Apps you can use today: AccessVault password manager, DocuBot AI document chat, ContentPilot, Bot Forge and Catch Lunch, plus World of Warcraft addons.'
      heading='Live Apps'
      intro='Products I designed and built. Launched apps open the real thing, and the ones marked as coming are on the way.'
    >
      <div className='grid gap-8 md:grid-cols-2 lg:grid-cols-3'>
        {[...liveApps, ...upcomingApps].map((item) => (
          <ShowcaseCard key={item.title} item={item} />
        ))}
      </div>
      <section id='addons' className='mt-20 scroll-mt-28'>
        <h2 className='h2 text-center'>
          World of Warcraft <span className='text-accent2'>addons</span>
        </h2>
        <div className='grid items-start gap-8 lg:grid-cols-2'>
          <ShowcaseCard item={mainAddon} />
          {/* The others have no picture, so they stack beside the tall card */}
          <div className='grid gap-8'>
            {otherAddons.map((item) => (
              <ShowcaseCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </section>
      <ConnectRow />
    </PageShell>
  );
};

export default Apps;
