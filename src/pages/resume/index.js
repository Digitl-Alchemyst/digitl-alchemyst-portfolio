/* eslint-disable react/function-component-definition */
// Plain, printable resume. public/Steven-Watkins-Resume.pdf is printed from
// this page with `npm run resume:pdf`.
import Head from 'next/head';
import { moreProjects } from '@/data/projects';
import { achievements, awards, contact, projectPath } from '@/data/site';
import { education, experience } from '@/data/resume';
import { skills } from '@/data/skills';

const Heading = ({ children }) => {
  return (
    <h2 className='mb-2 mt-4 border-b border-slate-400 pb-1 text-lg font-bold text-slate-900'>
      {children}
    </h2>
  );
};

export const getStaticProps = () => ({ props: { more: moreProjects } });

export default function Resume({ more }) {
  return (
    <>
      <Head>
        <title key='page-title'>Steven Watkins | Resume</title>
        <meta name='robots' content='noindex' />
      </Head>
      <div className='min-h-screen bg-white font-mont text-[12px] leading-snug text-slate-800'>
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

          {experience.map(({ id, title, jobs }) => (
            <section key={id}>
              <Heading>{title}</Heading>
              {jobs.map((job) => (
                <div key={job.company} className='mb-3'>
                  <div className='flex break-after-avoid justify-between gap-6'>
                    <strong>
                      {job.companyLink ? (
                        <a href={job.companyLink}>{job.company}</a>
                      ) : (
                        job.company
                      )}
                    </strong>
                    <span className='text-right'>{job.time}</span>
                  </div>
                  <div className='break-after-avoid italic'>
                    {job.position}, {job.location}
                  </div>
                  {job.summary && (
                    <div className='break-after-avoid'>{job.summary}</div>
                  )}
                  <ul className='ml-4 list-disc'>
                    {job.duties.map((duty) => (
                      <li key={duty} className='break-inside-avoid'>
                        {duty}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          ))}

          <Heading>More Projects</Heading>
          {more.map(({ name, items }) => (
            <div key={name} className='mb-2'>
              <strong>{name}:</strong>{' '}
              {items.map((item, index) => (
                <span key={item.title}>
                  {index > 0 && '; '}
                  {item.slug ? (
                    <a href={`${contact.site}${projectPath(item.slug)}`}>
                      {item.title}
                    </a>
                  ) : (
                    item.title
                  )}{' '}
                  ({item.description})
                </span>
              ))}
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
