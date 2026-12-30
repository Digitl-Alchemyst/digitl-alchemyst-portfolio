import Image from 'next/image';
import { BsYoutube } from 'react-icons/bs';

// A demo video. Plays on the page, except `external` ones, whose owner setting
// on YouTube blocks that: those show the cover and open YouTube.
const VideoCard = ({ video }) => {
  const { external, id, start, title } = video;

  return (
    <figure>
      {external ? (
        <a
          href={`https://www.youtube.com/watch?v=${id}${
            start ? `&t=${start}s` : ''
          }`}
          target='_blank'
          rel='noopener noreferrer'
          aria-label={`Watch on YouTube: ${title}`}
          className='group relative block overflow-hidden rounded-lg'
        >
          <Image
            src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`}
            alt=''
            width={1280}
            height={720}
            className='aspect-video w-full object-cover'
          />
          <span className='absolute inset-0 flex items-center justify-center bg-black/40 transition-colors duration-300 group-hover:bg-black/20'>
            <span className='flex items-center gap-3 rounded-lg bg-primary/90 px-5 py-3 font-semibold text-white'>
              <BsYoutube className='h-7 w-7 text-red-500' aria-hidden='true' />
              Watch on YouTube
            </span>
          </span>
        </a>
      ) : (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?rel=0${
            start ? `&start=${start}` : ''
          }`}
          title={title}
          loading='lazy'
          referrerPolicy='strict-origin-when-cross-origin'
          allow='accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share'
          allowFullScreen
          className='aspect-video w-full rounded-lg border-0 bg-black'
        />
      )}
      <figcaption className='mt-3 text-slate-300'>{title}</figcaption>
    </figure>
  );
};

export default VideoCard;
