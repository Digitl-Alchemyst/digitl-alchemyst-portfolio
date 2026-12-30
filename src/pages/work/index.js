import PageShell from '@/c/PageShell';
import ShowcaseCard from '@/c/ShowcaseCard';
import ConnectRow from '@/c/ConnectRow';
import {
  clientWork,
  flagships,
  gameStores,
  networkClients,
  otherBusinesses,
  primaryBusinesses,
} from '@/data/site';

const [lead, ...family] = flagships;

const Work = () => {
  return (
    <PageShell
      title='Client Work: Websites, Stores & News Platforms'
      description='Websites and online stores built for real companies: news platforms, contractors, and game and comic shops on Next.js, Shopify and WordPress.'
      heading='Businesses & Client Work'
      intro='Real companies running on sites I designed and built, starting with UnTelevised Media, my flagship.'
    >
      <section>
        <h2 className='h2 text-center'>
          The <span className='text-accent2'>UnTelevised</span> family
        </h2>
        <ShowcaseCard item={lead} wide priority />
        <div className='mt-8 grid gap-8 lg:grid-cols-2'>
          {family.map((item) => (
            <ShowcaseCard key={item.title} item={item} />
          ))}
        </div>
      </section>
      <section className='mt-20'>
        <h2 className='h2 text-center'>
          Clients in the <span className='text-accent2'>UnTelevised</span>{' '}
          network
        </h2>
        <div className='grid gap-8 lg:grid-cols-2'>
          {networkClients.map((item) => (
            <ShowcaseCard key={item.title} item={item} />
          ))}
        </div>
      </section>
      <section className='mt-20'>
        <h2 className='h2 text-center'>
          <span className='text-accent2'>Businesses</span> I built for
        </h2>
        <div className='grid gap-8 lg:grid-cols-2'>
          {primaryBusinesses.map((item) => (
            <ShowcaseCard key={item.title} item={item} />
          ))}
        </div>
        {otherBusinesses.map((item) => (
          <div key={item.title} className='mt-8'>
            <ShowcaseCard item={item} wide />
          </div>
        ))}
      </section>
      <section className='mt-20'>
        <h2 className='h2 text-center'>
          Client <span className='text-accent2'>work</span>
        </h2>
        <div className='grid gap-8 lg:grid-cols-2'>
          {clientWork.map((item) => (
            <ShowcaseCard key={item.title} item={item} />
          ))}
        </div>
        <h3
          id='stores'
          className='mb-6 mt-14 scroll-mt-28 text-center text-2xl font-bold'
        >
          Game & comic stores
        </h3>
        <div className='grid gap-8 lg:grid-cols-2'>
          {gameStores.map((item) => (
            <ShowcaseCard key={item.title} item={item} />
          ))}
        </div>
      </section>
      <ConnectRow />
    </PageShell>
  );
};

export default Work;
