import React, { useRef, useState } from 'react';
import { sendForm } from '@emailjs/browser';
import {
  BsFillChatLeftTextFill,
  BsSignal,
  BsTelephoneFill,
} from 'react-icons/bs';
import { ImEnvelop } from 'react-icons/im';
import { TbBrandLinktree } from 'react-icons/tb';
import PageShell from '@/c/PageShell';
import Socials from '@/c/Socials';
import { contact } from '@/data/site';

const methods = [
  { href: `mailto:${contact.email}`, label: contact.email, Icon: ImEnvelop },
  {
    href: contact.phoneHref,
    label: `Call ${contact.phone}`,
    Icon: BsTelephoneFill,
  },
  { href: contact.smsHref, label: 'Send a text', Icon: BsFillChatLeftTextFill },
  {
    href: 'https://signal.group/#CjQKIFmG5VRvMOLW8RsrO9Fo5C9nrJCfxV9TMKkW9qaexiVxEhBgwsiG6RorUJenFSjbISHI',
    label: 'Join me on Signal',
    Icon: BsSignal,
  },
  { href: contact.linkTree, label: 'All my links', Icon: TbBrandLinktree },
];

const fields = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'What do you need?', type: 'text' },
];

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState('idle');

  const sendEmail = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        form.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
      );
      form.current.reset();
      setStatus('sent');
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <PageShell
      title='Contact'
      heading={
        <>
          Let&apos;s <span className='text-accent'>build it</span>
        </>
      }
      intro='Tell me about your business, app or idea. A few sentences is plenty to start.'
    >
      <div className='grid gap-14 lg:grid-cols-2'>
        <form ref={form} onSubmit={sendEmail} className='flex flex-col gap-5'>
          {fields.map((field) => (
            <label key={field.name} htmlFor={field.name} className='block'>
              <span className='mb-2 block text-sm text-white/80'>
                {field.label}
              </span>
              <input
                id={field.name}
                name={field.name}
                type={field.type}
                autoComplete={field.autoComplete}
                required
                className='input !normal-case'
              />
            </label>
          ))}
          <label htmlFor='message' className='block'>
            <span className='mb-2 block text-sm text-white/80'>Message</span>
            <textarea
              id='message'
              name='message'
              required
              className='textarea !normal-case'
            />
          </label>
          <button
            type='submit'
            disabled={status === 'sending'}
            className='self-start rounded-lg bg-accent px-8 py-4 font-semibold text-dark transition-colors duration-300 hover:bg-accent2 disabled:opacity-60'
          >
            {status === 'sending' ? 'Sending...' : 'Send message'}
          </button>
          <div role='status'>
            {status === 'sent' && (
              <p className='text-accent2'>Thanks, your message was sent.</p>
            )}
            {status === 'error' && (
              <p className='text-amber-300'>
                That didn&apos;t send. Please email {contact.email} or call{' '}
                {contact.phone}.
              </p>
            )}
          </div>
        </form>

        <div>
          <h2 className='h2'>Reach me directly</h2>
          <ul className='mb-8'>
            {methods.map(({ Icon, href, label }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith('http')
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className='flex items-center gap-4 break-all py-3 text-white hover:text-accent2'
                >
                  <Icon
                    className='h-6 w-6 shrink-0 text-accent'
                    aria-hidden='true'
                  />
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <Socials />
        </div>
      </div>
    </PageShell>
  );
};

export default Contact;
