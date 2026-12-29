/* eslint-disable react/function-component-definition */
// Plain, printable resume. public/Steven-Watkins-Resume.pdf is printed from
// this page with `npm run resume:pdf`.
import Head from 'next/head';
import { achievements, addons, awards, contact } from '@/data/site';
import { education, experience } from '@/data/resume';
import { skills } from '@/data/skills';

const Heading = ({ children }) => {
  return (
    <h2 className='mb-2 mt-6 border-b border-slate-400 pb-1 text-lg font-bold text-slate-900'>
      {children}
    </h2>
  );
};

export default function Resume() {
  return (
    <>
      <Head>
        <title key='page-title'>Steven Watkins | Resume</title>
        <meta name='robots' content='noindex' />
      </Head>
      <div className='min-h-screen bg-white font-mont text-[13px] leading-snug text-slate-800'>
        <div className='mx-auto max-w-4xl p-8 print:p-0'>
          <h1 className='text-3xl font-bold text-slate-900'>Steven Watkins</h1>
          <div className='mt-1'>
            Full-stack developer |{' '}
            <a href={contact.phoneHref}>{contact.phone}</a> |{' '}
            <a href={`mailto:${contact.email}`}>{contact.email}</a> |{' '}
            <a href={contact.site}>alchemyst.digital</a>
          </div>

          <Heading>Awards and achievements</Heading>
          <ul className='ml-4 list-disc'>
            {awards.map((award) => (
              <li key={award.title}>
                <strong>{award.place}</strong>, {award.title} ({award.host},{' '}
                {award.date}). {award.detail}
              </li>
            ))}
            {achievements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <Heading>Skills</Heading>
          {skills.map((group) => (
            <div key={group.title}>
              <strong>{group.title}:</strong> {group.items.join(', ')}
            </div>
          ))}

          <Heading>Experience</Heading>
          {experience.map((job) => (
            <div key={`${job.company}-${job.time}`} className='mb-4'>
              <div className='flex break-after-avoid justify-between gap-6'>
                <strong>
                  {job.companyLink ? (
                    <a href={job.companyLink}>{job.company}</a>
                  ) : (
                    job.company
                  )}
                </strong>
                <span className='shrink-0'>{job.time}</span>
              </div>
              <div className='break-after-avoid italic'>
                {job.position}, {job.location}
              </div>
              <ul className='ml-4 list-disc'>
                {job.duties.map((duty) => (
                  <li key={duty} className='break-inside-avoid'>
                    {duty}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <Heading>Published addons</Heading>
          {addons.map((addon) => (
            <div key={addon.title}>
              <strong>
                <a href={addon.url}>{addon.title}</a>:
              </strong>{' '}
              {addon.description}
            </div>
          ))}

          <Heading>Education</Heading>
          {education.map((school) => (
            <div key={school.type} className='mb-2 break-inside-avoid'>
              <strong>{school.type}</strong>, {school.time}, {school.location}
              <div>{school.info.join('; ')}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

Resume.bare = true;
