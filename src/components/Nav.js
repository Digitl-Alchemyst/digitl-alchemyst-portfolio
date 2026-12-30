import {
  HiAcademicCap,
  HiBriefcase,
  HiCodeBracket,
  HiDevicePhoneMobile,
  HiEnvelope,
  HiHome,
  HiRectangleGroup,
  HiTrophy,
} from 'react-icons/hi2';
import Link from 'next/link';
import { useRouter } from 'next/router';

//  Navigation Menu Links
const navLinks = [
  { name: 'home', path: '/', icon: <HiHome /> },
  { name: 'services', path: '/services', icon: <HiRectangleGroup /> },
  { name: 'businesses', path: '/work', icon: <HiBriefcase /> },
  { name: 'live apps', path: '/apps', icon: <HiDevicePhoneMobile /> },
  { name: 'projects', path: '/projects', icon: <HiCodeBracket /> },
  { name: 'skills & awards', path: '/skills', icon: <HiTrophy /> },
  { name: 'resume', path: '/experience', icon: <HiAcademicCap /> },
  { name: 'contact', path: '/contact', icon: <HiEnvelope /> },
];

const Nav = () => {
  const router = useRouter();
  const pathname = router.pathname;
  return (
    <nav className='fixed bottom-0 top-0 z-30 mt-auto flex h-max w-full flex-col items-center gap-y-4 xl:left-auto xl:right-[2%] xl:h-screen xl:w-16 xl:max-w-md xl:justify-center'>
      {/* inner  */}
      <div className='flex h-[80px] w-full items-center justify-between gap-y-10 bg-primary/90 px-4 py-8 text-2xl backdrop-blur-sm md:px-40 xl:h-max xl:flex-col xl:justify-center xl:rounded-full xl:bg-white/10 xl:px-0 xl:text-xl'>
        {navLinks.map((link, index) => {
          return (
            <Link
              className={`${
                link.path === pathname && 'text-accent'
              } group relative flex items-center p-1.5 transition-all duration-300 hover:text-accent2 xl:p-0`}
              href={link.path}
              key={index}
              aria-label={link.name}
              aria-current={link.path === pathname ? 'page' : undefined}
            >
              {/* ToolTip */}
              <div className='absolute right-0 hidden pr-14 xl:group-hover:flex'>
                <div className='relative flex items-center rounded-sm bg-white p-[6px] text-primary'>
                  <div className='whitespace-nowrap text-[12px] font-semibold capitalize leading-none'>
                    {link.name}
                  </div>
                  {/* Triangle */}
                  <div className='absolute -right-2 border-y-[6px] border-l-8 border-r-0 border-solid border-y-transparent border-l-white' />
                </div>
              </div>
              {/* Icons  */}
              <div>{link.icon}</div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default Nav;
