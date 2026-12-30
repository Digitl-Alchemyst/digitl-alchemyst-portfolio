import dynamic from 'next/dynamic';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { fadeIn } from '#/variants';
import Profile from '@/c/Profile';
import Flagship from '@/c/Flagship';
import WorkCard from '@/c/WorkCard';
import Section from '@/c/Section';
import Seo from '@/c/Seo';
import Awards from '@/c/Awards';
import ContactBanner from '@/c/ContactBanner';
import { homeSchema } from '@/data/schema';
import { addons, liveApps, primaryBusinesses, services } from '@/data/site';

// Loaded after the page is readable: the particle code is large.
const ParticlesContainer = dynamic(() => import('@/c/ParticlesContainer'), {
  ssr: false,
});

const Home = () => {
  return (
    <>
      <Seo
        fullTitle='Steven Watkins | Full-Stack Next.js Developer | Digitl Alchemyst'
        description='Steven Watkins (Digitl Alchemyst) builds websites, apps and AI tools for businesses. See live products, client work and World of Warcraft addons.'
        schema={homeSchema}
      />
      <main className='relative !block'>
        <div className='translate-z-0 absolute inset-x-0 top-0 h-screen bg-none mix-blend-color-dodge xl:bg-explosion xl:bg-cover xl:bg-right xl:bg-no-repeat' />
        <ParticlesContainer />

        <div className='relative mx-auto w-full max-w-7xl px-5 pb-36 md:px-10 xl:pb-24 xl:pr-28'>
          {/* Hero */}
          <div className='flex min-h-screen items-center justify-between gap-10 pt-28'>
            <motion.div
              // Slides without fading, so the heading shows before scripts load
              initial={{ y: 40 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
              className='relative z-10 max-w-2xl'
            >
              <h1 className='h1 !mb-6 text-white'>
                Websites and apps that{' '}
                <span className='text-accent'>bring in business</span>
              </h1>
              <p className='mb-8 text-lg text-white/80'>
                I&apos;m Steven Watkins, also known as Digitl Alchemyst. I
                design, build and run sites, apps and AI tools, both for clients
                and for my own companies.
              </p>
              <div className='flex flex-wrap gap-4'>
                <Link href='/contact' className='button'>
                  Start a project
                </Link>
                <Link
                  href='/apps'
                  className='flex items-center rounded-lg px-4 py-3 text-lg font-semibold text-white underline decoration-accent2 underline-offset-8 hover:text-accent2'
                >
                  Try my apps
                </Link>
              </div>
            </motion.div>
            <motion.div
              variants={fadeIn('up', 0.2)}
              initial='hidden'
              animate='show'
              className='hidden w-[38%] shrink-0 lg:block'
            >
              <Profile />
            </motion.div>
          </div>

          <Section title='Flagship: independent news, built from scratch'>
            <Flagship />
          </Section>

          <Section
            title='Businesses'
            intro='Two companies I built the brand and website for.'
          >
            <div className='grid gap-8 lg:grid-cols-2'>
              {primaryBusinesses.map((item) => (
                <WorkCard key={item.title} item={item} large />
              ))}
            </div>
            <Link
              href='/work'
              className='mt-6 inline-block py-3 font-semibold text-accent hover:text-accent2'
            >
              See all businesses and client work
            </Link>
          </Section>

          <Section
            title='Live apps'
            intro='Products I designed, built and launched. Go ahead and use them.'
          >
            <div className='grid gap-8 md:grid-cols-2 lg:grid-cols-3'>
              {liveApps.slice(0, 3).map((item) => (
                <WorkCard key={item.title} item={item} />
              ))}
            </div>
            <Link
              href='/apps'
              className='mt-6 inline-block py-3 font-semibold text-accent hover:text-accent2'
            >
              See all {liveApps.length} apps and {addons.length} WoW addons
            </Link>
          </Section>

          <Section id='services' title='What I can build for you'>
            <dl className='grid gap-x-12 gap-y-8 md:grid-cols-2'>
              {services.map((service) => (
                <div
                  key={service.title}
                  className='border-white/15 border-t pt-4'
                >
                  <dt className='text-lg font-semibold text-white'>
                    {service.title}
                  </dt>
                  <dd className='mt-1 text-white/70'>{service.description}</dd>
                </div>
              ))}
            </dl>
            <Link
              href='/services'
              className='mt-6 inline-block py-3 font-semibold text-accent hover:text-accent2'
            >
              See all my services
            </Link>
          </Section>

          <Section id='awards' title='Awards and achievements'>
            <Awards />
          </Section>

          <ContactBanner />
        </div>
      </main>
    </>
  );
};

export default Home;
