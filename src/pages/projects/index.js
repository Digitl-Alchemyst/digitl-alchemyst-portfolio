import Head from 'next/head';
import { motion } from 'framer-motion';
import { slideIn } from '#/variants';
import ProjectsSlider from '@/c/ProjectsSlider';
import Bulb from '@/c/Bulb';
import Layout from '@/c/Layout';

const Projects = () => {
  return (
    <>
      <Head>
        <title key='page-title'>Portfolio projects | Steven Watkins</title>
      </Head>
      <main className='relative min-h-screen'>
        <Layout className='!pb-36 !pt-30 xl:!pb-4 xl:!pr-26 xl:!pt-24'>
          {/* Page Content */}
          <div className='relative z-20 flex w-full flex-col items-center gap-x-10 lg:flex-row xl:justify-center'>
            {/* Text  */}
            <div className='flex flex-col justify-center lg:w-[22%] lg:shrink-0'>
              <motion.h1
                variants={slideIn('up', 0.2)}
                initial='hidden'
                animate='show'
                className='h2'
              >
                My Work <span className='text-accent'>.</span>
              </motion.h1>
              <motion.p
                variants={slideIn('up', 0.4)}
                initial='hidden'
                animate='show'
                className='mb-4'
              >
                This assortment of completed projects serves as a testament to
                my expertise in the JavaScript framework and its interconnected
                ecosystem. These endeavors exemplify my skillful navigation of
                diverse challenges within the realm of JavaScript, showcasing
                both technical prowess and innovative problem-solving.
              </motion.p>
            </div>
            <motion.div
              variants={slideIn('down', 0.6)}
              initial='hidden'
              animate='show'
              className='w-full min-w-0 lg:flex-1'
            >
              {/* Slider  */}
              <ProjectsSlider />
            </motion.div>
          </div>
        </Layout>
        <Bulb />
      </main>
    </>
  );
};

export default Projects;
