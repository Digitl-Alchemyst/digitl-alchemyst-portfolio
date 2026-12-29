import Link from 'next/link';
import { contact } from '@/data/site';

const ConnectRow = () => {
  return (
    <div className='mt-20 flex flex-wrap items-center justify-center gap-8'>
      <Link href='/contact' className='button'>
        Let&apos;s Connect
      </Link>
      <a href={contact.phoneHref} className='button'>
        {contact.phone}
      </a>
    </div>
  );
};

export default ConnectRow;
