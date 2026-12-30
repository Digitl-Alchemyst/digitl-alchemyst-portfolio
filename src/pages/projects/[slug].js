import Image from 'next/image';
import Link from 'next/link';
import { BsYoutube } from 'react-icons/bs';
import {
  HiArrowDownTray,
  HiArrowLeft,
  HiArrowTopRightOnSquare,
  HiCheck,
} from 'react-icons/hi2';
import { RiGithubLine } from 'react-icons/ri';
import PlainShell from '@/c/PlainShell';
import ContactBanner from '@/c/ContactBanner';
import Reveal from '@/c/Reveal';
import TechList from '@/c/TechList';
import VideoCard from '@/c/VideoCard';
import { getProject, projectSlugs } from '@/data/projects';
import { projectSchema } from '@/data/schema';
import { projectPath } from '@/data/site';

const primary =
  'inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-dark transition-colors duration-300 hover:bg-accent2';
const secondary =
  'inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3 font-semibold text-white transition-colors duration-300 hover:border-accent2 hover:text-accent2';

const Block = ({ title, children }) => (
  <section className='mt-16'>
    <h2 className='mb-6 text-2xl font-bold text-white md:text-3xl'>{title}</h2>
    {children}
  </section>
);

const CheckList = ({ items }) => (
  <ul className='space-y-3'>
    {items.map((item) => (
      <li key={item} className='flex gap-3 !leading-relaxed'>
        <HiCheck
          className='mt-1 h-5 w-5 shrink-0 text-accent'
          aria-hidden='true'
        />
        {item}
      </li>
    ))}
  </ul>
);

// Opens the full-size picture
const Shot = ({ shot, title, phone = false }) => (
  <figure>
    <a href={shot.src} target='_blank' rel='noopener noreferrer'>
      <Image
        src={shot.src}
        alt={`${title}: ${shot.caption}`}
        width={phone ? 780 : 1600}
        height={phone ? 1688 : 1000}
        className={`w-full object-cover object-top transition-opacity duration-300 hover:opacity-80 ${
          phone
            ? 'aspect-[390/844] rounded-[2rem] border-[7px] border-[#05070d] ring-1 ring-slate-500'
            : 'aspect-[16/10] rounded-lg border border-white/10'
        }`}
      />
    </a>
    <figcaption className='mt-3 text-slate-300'>{shot.caption}</figcaption>
  </figure>
);

const ProjectPage = ({ project }) => {
  const { alt, award, built, cta, description, download, features } = project;
  const { builtTitle = 'How I built it' } = project;
  const { github, group, hero, how, logo, note, overview, phones } = project;
  const { related, setup, shots, shotsNote, status, tag, tech } = project;
  const { title, url, videos } = project;
  const isTutorial = videos?.[0]?.external;
  // Skip the short note when the status line already says it
  const showNote = note && !status;

  return (
    <PlainShell
      title={title}
      description={description}
      image={hero}
      imageAlt={alt || `Screenshot of ${title}`}
      schema={projectSchema(project)}
    >
      <Link
        href={group.path}
        className='mb-6 inline-flex items-center gap-2 py-3 text-accent hover:text-accent2'
      >
        <HiArrowLeft aria-hidden='true' /> {group.name}
      </Link>

      <div className='mb-10 max-w-3xl'>
        <div className='flex items-center gap-5'>
          {logo && (
            <Image
              src={logo}
              alt=''
              width={80}
              height={80}
              className='h-20 w-20'
            />
          )}
          <div>
            {tag && <div className='text-accent2'>{tag}</div>}
            <h1 className='h1 !mb-0'>{title}</h1>
          </div>
        </div>
        {award && <p className='mt-4 font-bold text-amber-300'>{award}</p>}
        <p className='mt-5 text-lg !leading-relaxed text-white/80'>
          {description}
        </p>
        {status && <p className='mt-3 text-sky-300'>{status}</p>}
        {showNote && <p className='mt-3 text-sky-300'>{note}</p>}
        <div className='mt-7 flex flex-wrap gap-4'>
          {download && (
            <a href={download} className={primary}>
              <HiArrowDownTray aria-hidden='true' /> Download free
            </a>
          )}
          {url && (
            <a
              href={url}
              target='_blank'
              rel='noopener noreferrer'
              className={download ? secondary : primary}
            >
              {cta || (download ? 'See the front page' : 'Open the demo')}
              <HiArrowTopRightOnSquare aria-hidden='true' />
            </a>
          )}
          {videos && (
            <a href='#videos' className={secondary}>
              <BsYoutube aria-hidden='true' />
              {isTutorial ? 'Watch the tutorial' : 'Watch the video'}
            </a>
          )}
          {github && (
            <a
              href={github}
              target='_blank'
              rel='noopener noreferrer'
              className={secondary}
            >
              <RiGithubLine aria-hidden='true' /> View the code
            </a>
          )}
        </div>
      </div>

      {hero && (
        <Image
          src={hero}
          alt={alt || `Screenshot of ${title}`}
          width={1600}
          height={1000}
          priority
          className='h-auto w-full rounded-xl border border-white/10'
        />
      )}

      {overview && (
        <Block title='About the project'>
          <div className='max-w-3xl space-y-4 text-lg'>
            {overview.map((text) => (
              <p key={text} className='!leading-relaxed'>
                {text}
              </p>
            ))}
            {how && <p className='!leading-relaxed'>{how}</p>}
          </div>
        </Block>
      )}

      {videos && (
        <section id='videos' className='mt-16 scroll-mt-28'>
          <h2 className='mb-6 text-2xl font-bold text-white md:text-3xl'>
            {videos.length > 1 ? 'Videos' : 'Video'}
          </h2>
          <div
            className={
              videos.length > 1 ? 'grid gap-8 lg:grid-cols-2' : 'max-w-4xl'
            }
          >
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </section>
      )}

      <div className='grid gap-x-12 lg:grid-cols-2'>
        {features && (
          <Block title='What it does'>
            <CheckList items={features} />
          </Block>
        )}
        {built && (
          <Block title={download ? 'Also included' : builtTitle}>
            <CheckList items={built} />
          </Block>
        )}
      </div>

      {setup && (
        <Block title='Get started'>
          <ol className='max-w-3xl list-decimal space-y-3 pl-6 marker:font-bold marker:text-accent'>
            {setup.map((step) => (
              <li key={step} className='pl-2 !leading-relaxed'>
                {step}
              </li>
            ))}
          </ol>
        </Block>
      )}

      {tech.length > 0 && (
        <Block title='Built with'>
          <TechList items={tech} />
        </Block>
      )}

      {(shots.length > 0 || phones.length > 0) && (
        <Block title='A closer look'>
          {shotsNote && <p className='-mt-3 mb-6'>{shotsNote}</p>}
          {shots.length > 0 && (
            <div className='grid gap-8 md:grid-cols-2'>
              {shots.map((shot) => (
                <Reveal key={shot.src}>
                  <Shot shot={shot} title={title} />
                </Reveal>
              ))}
            </div>
          )}
          {phones.length > 0 && (
            <div
              className={`grid grid-cols-2 gap-6 md:grid-cols-4 ${
                shots.length > 0 ? 'mt-10' : ''
              }`}
            >
              {phones.map((shot) => (
                <Reveal key={shot.src}>
                  <Shot shot={shot} title={title} phone />
                </Reveal>
              ))}
            </div>
          )}
        </Block>
      )}

      {related.length > 0 && (
        <Block title='More like this'>
          <div className='grid gap-8 sm:grid-cols-2 lg:grid-cols-3'>
            {related.map((item) => (
              <Link
                key={item.slug}
                href={projectPath(item.slug)}
                className='group block'
              >
                {item.img && (
                  <Image
                    src={item.img}
                    alt=''
                    width={1600}
                    height={1000}
                    className='mb-4 aspect-[16/10] w-full rounded-lg object-cover object-top transition-opacity duration-300 group-hover:opacity-80'
                  />
                )}
                <h3 className='text-lg font-semibold text-white group-hover:text-accent2'>
                  {item.title}
                </h3>
                <p className='!leading-relaxed'>{item.description}</p>
              </Link>
            ))}
          </div>
        </Block>
      )}

      <div className='mt-20'>
        <ContactBanner />
      </div>
    </PlainShell>
  );
};

export const getStaticPaths = () => ({
  paths: projectSlugs.map((slug) => ({ params: { slug } })),
  fallback: false,
});

// The JSON round trip drops undefined fields, which Next.js can't pass along
export const getStaticProps = ({ params }) => ({
  props: { project: JSON.parse(JSON.stringify(getProject(params.slug))) },
});

export default ProjectPage;
