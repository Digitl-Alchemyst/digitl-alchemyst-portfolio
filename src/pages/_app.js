import '@/styles/globals.css';
import Transition from '@/components/Transition';
import { useRouter } from 'next/router';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Head from 'next/head';
import Nav from '@/components/Nav';
import Header from '@/components/Header';
import Analytics from '@/components/Analytics';
import { Montserrat } from 'next/font/google';

// Font Configuration
const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-mont',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800'],
});

const App = ({ Component, pageProps }) => {
  const router = useRouter();

  // Printable pages render without the site chrome or animations.
  if (Component.bare) {
    return (
      <div className={montserrat.variable}>
        <Component {...pageProps} />
      </div>
    );
  }

  return (
    <>
      <Head>
        <title key='page-title'>Digitl Alchemyst | Steven Watkins</title>
        <link rel='shortcut icon' href='/favicon.ico' />
        <link
          rel='apple-touch-icon'
          sizes='180x180'
          href='/apple-touch-icon.png'
        />
        <link
          rel='icon'
          type='image/png'
          sizes='32x32'
          href='/favicon-32x32.png'
        />
        <link
          rel='icon'
          type='image/png'
          sizes='16x16'
          href='/favicon-16x16.png'
        />
        <link rel='manifest' href='/site.webmanifest' />
        <meta name='theme-color' content='#05051c' />
      </Head>

      <Analytics />

      {/* 'user' turns off movement for people who prefer reduced motion */}
      <MotionConfig reducedMotion='user'>
        <div className={`${montserrat.variable} page font-mont`}>
          {/* Outside AnimatePresence so they stay put between pages */}
          <Nav />
          <Header />
          <AnimatePresence mode='wait'>
            <motion.div key={router.route}>
              <Transition />
              <Component {...pageProps} />
            </motion.div>
          </AnimatePresence>
        </div>
      </MotionConfig>
    </>
  );
};
export default App;
