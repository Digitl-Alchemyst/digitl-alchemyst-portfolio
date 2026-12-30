import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { sendForm } from '@emailjs/browser';
import {
  BsArrowRight,
  BsFillChatLeftTextFill,
  BsSignal,
  BsTelephoneFill,
} from 'react-icons/bs';
import { ImEnvelop } from 'react-icons/im';
import { TbBrandLinktree } from 'react-icons/tb';
import { slideIn } from '#/variants';
import { track } from '@/c/Analytics';
import Layout from '@/c/Layout';
import Seo from '@/c/Seo';
import Socials from '@/c/Socials';
import { contact } from '@/data/site';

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
      track('generate_lead', { method: 'contact_form' });
    } catch (error) {
      setStatus('error');
      track('contact_form_error');
    }
  };

  return (
    <>
      <Seo
        title='Contact: Hire a Full-Stack Developer'
        description='Start a project with Steven Watkins. Send a message, call, text or email about a website, app, AI tool or security test.'
      />
      <main className='relative min-h-screen'>
        <Layout className='!pb-36 !pt-30 xl:!pb-10 xl:!pr-26'>
          <div className='mx-auto w-full max-w-7xl xl:pl-8'>
            {/* Text */}
            <motion.h1
              variants={slideIn('up', 0.2)}
              initial='hidden'
              animate='show'
              className='h1 mb-12 text-center'
            >
              Let&apos;s <span className='text-accent'>connect</span>
            </motion.h1>
            <div className='flex flex-col items-center gap-y-10 xl:flex-row xl:items-start xl:gap-x-16'>
              {/* Info & Buttons */}
              <motion.div
                className='flex w-full flex-1 flex-col items-start gap-y-4'
                variants={slideIn('up', 0.4)}
                initial='hidden'
                animate='show'
              >
                <h2 className='text-2xl font-bold'>
                  My <span className='text-accent2'>Contact</span> Info
                </h2>
                <p>
                  I am always open to discuss new projects, creative ideas,
                  collaborations or other opportunities. Please feel free to
                  reach out to me through your preferred mode of communication.
                </p>
                <div className='flex items-center space-x-4'>
                  <TbBrandLinktree className='h-8 w-8 shrink-0 text-accent' />
                  <Link
                    href={contact.linkTree}
                    target='_blank'
                    className='font-semibold underline hover:text-accent'
                  >
                    <span className='text-accent2'>Visit my Link Tree</span> for
                    a full scope of my projects
                  </Link>
                </div>
                <div className='flex items-center space-x-4'>
                  <ImEnvelop className='h-8 w-8 shrink-0 text-accent' />
                  <a
                    href={`mailto:${contact.email}`}
                    className='text-sm hover:text-accent2 sm:text-base'
                  >
                    DigitalAlchemistStudios@gmail.com
                  </a>
                </div>
                <div className='flex items-center space-x-4'>
                  <BsTelephoneFill className='h-8 w-8 shrink-0 text-accent' />
                  <a href={contact.phoneHref} className='hover:text-accent2'>
                    {contact.phone}
                  </a>
                </div>
                <div className='mb-4 flex items-center gap-x-6 text-lg'>
                  <a href={contact.smsHref} aria-label='Send me a text'>
                    <BsFillChatLeftTextFill className='h-7 w-7 text-accent hover:text-accent2' />
                  </a>
                  <a
                    href='https://signal.group/#CjQKIFmG5VRvMOLW8RsrO9Fo5C9nrJCfxV9TMKkW9qaexiVxEhBgwsiG6RorUJenFSjbISHI'
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label='Join me on Signal'
                  >
                    <BsSignal className='h-7 w-7 text-accent hover:text-accent2' />
                  </a>
                </div>
                <Socials />
              </motion.div>

              {/* Form  */}
              <motion.form
                onSubmit={sendEmail}
                ref={form}
                className='flex w-full flex-1 flex-col gap-y-4'
                variants={slideIn('up', 0.4)}
                initial='hidden'
                animate='show'
              >
                {/* Group */}
                <div className='flex gap-x-6'>
                  <input
                    type='text'
                    name='name'
                    placeholder='Name'
                    aria-label='Name'
                    autoComplete='name'
                    required
                    className='input'
                  />
                  <input
                    type='email'
                    name='email'
                    placeholder='Email'
                    aria-label='Email'
                    autoComplete='email'
                    required
                    className='input !normal-case'
                  />
                </div>
                <input
                  type='text'
                  name='subject'
                  placeholder='Subject'
                  aria-label='Subject'
                  required
                  className='input !normal-case'
                />
                <textarea
                  name='message'
                  placeholder='Message'
                  aria-label='Message'
                  required
                  className='textarea !normal-case'
                />
                <button
                  type='submit'
                  disabled={status === 'sending'}
                  className='btn group relative flex w-[170px] items-center justify-center overflow-hidden rounded-xl border border-accent px-8 transition-all duration-300 hover:border-accent2 disabled:opacity-60'
                >
                  <span className='transition-all duration-500 group-hover:-translate-x-[120%] group-hover:opacity-0'>
                    {status === 'sending' ? 'Sending...' : "Let's Talk"}
                  </span>
                  <BsArrowRight
                    aria-hidden='true'
                    className='absolute translate-x-[120%] text-[22px] opacity-0 transition-all delay-75 duration-500 group-hover:translate-x-0 group-hover:opacity-100'
                  />
                </button>
                <div role='status'>
                  {status === 'sent' && (
                    <p className='text-accent2'>
                      Thanks, your message was sent.
                    </p>
                  )}
                  {status === 'error' && (
                    <p className='text-amber-300'>
                      That didn&apos;t send. Please email {contact.email} or
                      call {contact.phone}.
                    </p>
                  )}
                </div>
              </motion.form>
            </div>
          </div>
        </Layout>
      </main>
    </>
  );
};

export default Contact;
