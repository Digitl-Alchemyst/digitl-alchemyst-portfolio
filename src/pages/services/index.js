import PageShell from '@/c/PageShell';
import ServiceCard from '@/c/ServiceCard';
import ConnectRow from '@/c/ConnectRow';
import { servicesSchema } from '@/data/schema';
import { leadService, serviceGroups } from '@/data/services';

const schema = servicesSchema([
  leadService,
  ...serviceGroups.flatMap(({ services }) => services),
]);

const Services = () => {
  return (
    <PageShell
      title='Web Development, AI & Security Services'
      description='Hire a full-stack Next.js developer for websites, web and mobile apps, online stores, AI chatbots, automation, security testing, branding and video.'
      schema={schema}
      heading='My Services'
      dimBulb
      intro='I can take a project from first idea to launch and keep it running afterward. Hire me for one piece or the whole thing. Most services link to work where I have done them.'
    >
      <nav
        aria-label='Service types'
        className='-mt-8 mb-12 flex flex-wrap justify-center gap-3'
      >
        {serviceGroups.map((group) => (
          <a
            key={group.id}
            href={`#${group.id}`}
            className='rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-sm text-sky-200 transition-colors duration-300 hover:border-accent2 hover:text-accent2'
          >
            {group.name}
          </a>
        ))}
      </nav>
      <ServiceCard service={leadService} wide />
      {serviceGroups.map((group) => (
        <section key={group.id} id={group.id} className='mt-20 scroll-mt-28'>
          <h2 className='h2 text-center'>
            {group.heading[0]}{' '}
            <span className='text-accent2'>{group.heading[1]}</span>
          </h2>
          {group.intro && (
            <p className='mx-auto mb-8 max-w-3xl text-center'>{group.intro}</p>
          )}
          <div
            className={`grid gap-6 md:grid-cols-2 ${
              group.services.length === 4 ? '' : 'lg:grid-cols-3'
            }`}
          >
            {group.services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </section>
      ))}
      <ConnectRow />
    </PageShell>
  );
};

export default Services;
