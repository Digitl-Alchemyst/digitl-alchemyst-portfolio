import { motion } from 'framer-motion';
import { slideIn } from '#/variants';
import Bulb from '@/c/Bulb';
import Layout from '@/c/Layout';
import Seo from '@/c/Seo';

// Frame for the scrolling inner pages: glowing bulb, centered heading with the
// blue dot, and the blue-grey intro box. `dimBulb` keeps the bulb faint on wide
// screens too, for pages with a lot of text over it.
const PageShell = ({
  title,
  description,
  schema,
  heading,
  intro,
  dimBulb,
  children,
}) => {
  return (
    <>
      <Seo title={title} description={description} schema={schema} />
      <main className='relative min-h-screen'>
        {/* Dimmed on small screens, where it sits behind the text */}
        <div className={`opacity-30 ${dimBulb ? '' : 'xl:opacity-100'}`}>
          <Bulb />
        </div>
        <Layout className='!pb-36 !pt-30 xl:!pb-20 xl:!pr-26'>
          <div className='relative z-20 mx-auto w-full max-w-7xl'>
            <motion.h1
              variants={slideIn('up', 0.2)}
              initial='hidden'
              animate='show'
              className='h2 text-center'
            >
              {heading} <span className='text-accent'>.</span>
            </motion.h1>
            {intro && (
              <motion.p
                variants={slideIn('up', 0.4)}
                initial='hidden'
                animate='show'
                className='mx-auto mb-16 max-w-[850px] rounded-lg border border-solid border-accent2/30 bg-slate-700/80 px-4 py-5 text-sm text-sky-300 xl:text-base'
              >
                {intro}
              </motion.p>
            )}
            {children}
          </div>
        </Layout>
      </main>
    </>
  );
};

export default PageShell;
