import Image from 'next/image';
import Link from 'next/link';
import { BsYoutube } from 'react-icons/bs';
import {
  HiArrowDownTray,
  HiArrowTopRightOnSquare,
  HiInformationCircle,
} from 'react-icons/hi2';
import { RiGithubLine } from 'react-icons/ri';
import Reveal from '@/c/Reveal';
import { projectPath } from '@/data/site';

const linkStyle =
  'inline-flex items-center gap-2 py-3 text-accent hover:text-accent2';

// Card for the Projects page. The picture and title open the project's own
// page; `demoLabel` names the live link.
const ProjectCard = ({ project, demoLabel = 'Demo' }) => {
  const { demo, description, download, github, img, slug, title } = project;
  const { alt, yt, ytLabel = 'Video' } = project;
  const links = [
    { href: download, label: 'Download', Icon: HiArrowDownTray },
    { href: demo, label: demoLabel, Icon: HiArrowTopRightOnSquare },
    { href: yt, label: ytLabel, Icon: BsYoutube },
    { href: github, label: 'Code', Icon: RiGithubLine },
  ].filter(({ href }) => href);

  return (
    <Reveal className='flex flex-col'>
      <Link href={projectPath(slug)} aria-label={`${title} details`}>
        <Image
          src={img}
          alt={alt || `Screenshot of ${title}`}
          width={1600}
          height={1000}
          sizes='(min-width: 960px) 380px, 100vw'
          className='aspect-[16/10] w-full rounded-lg object-cover object-top transition-opacity duration-300 hover:opacity-80'
        />
      </Link>
      <h3 className='mt-4 text-lg font-semibold text-white'>
        <Link href={projectPath(slug)} className='hover:text-accent2'>
          {title}
        </Link>
      </h3>
      <p className='!leading-relaxed'>{description}</p>
      <div className='mt-auto flex flex-wrap gap-x-5'>
        <Link
          href={projectPath(slug)}
          aria-label={`${title}: details`}
          className={linkStyle}
        >
          <HiInformationCircle aria-hidden='true' /> Details
        </Link>
        {links.map(({ href, label, Icon }) => (
          <a
            key={label}
            href={href}
            target='_blank'
            rel='noopener noreferrer'
            aria-label={`${title}: ${label}`}
            className={linkStyle}
          >
            <Icon aria-hidden='true' /> {label}
          </a>
        ))}
      </div>
    </Reveal>
  );
};

export default ProjectCard;
