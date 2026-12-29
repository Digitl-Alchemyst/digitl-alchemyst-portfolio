import Link from 'next/link';
import { contact } from '@/data/site';

const ContactBanner = () => {
  return (
    <section className='rounded-2xl border border-accent2/40 bg-accent2/10 p-8 md:flex md:items-center md:justify-between md:gap-10 md:p-10'>
      <div>
        <h2 className='h2 !mb-2'>Have a project in mind?</h2>
        <p>Tell me what you need built and I&apos;ll reply with next steps.</p>
      </div>
      <div className='mt-6 flex flex-wrap items-center gap-5 md:mt-0 md:shrink-0'>
        <Link
          href='/contact'
          className='rounded-lg bg-accent px-6 py-3 font-semibold text-dark transition-colors duration-300 hover:bg-accent2'
        >
          Start a project
        </Link>
        <a
          href={contact.phoneHref}
          className='py-3 font-semibold text-white hover:text-accent2'
        >
          {contact.phone}
        </a>
      </div>
    </section>
  );
};

export default ContactBanner;
