import Image from 'next/image';
import Link from 'next/link';
import Socials from './Socials';

const Header = () => {
  return (
    <header className='fixed top-0 z-30 flex w-full items-center bg-pagebg/80 px-5 backdrop-blur-sm md:px-10 xl:h-[90px] xl:px-0'>
      <div className='mx-auto w-full xl:px-20'>
        <div className='flex w-full flex-col items-center justify-between py-4 lg:flex-row'>
          {/* Logo */}
          <Link href='/'>
            <Image
              src='/svgs/logo.svg'
              alt='Steven Watkins, Digitl Alchemyst: home'
              width={420}
              height={69}
              priority={true}
            />
          </Link>
          {/* Socials */}
          <div className='hidden lg:block'>
            <Socials />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
