import { useEffect } from 'react';
import Script from 'next/script';

const id = process.env.NEXT_PUBLIC_GA_ID;

// Sends an event to Google Analytics. Does nothing until GA is set up.
export const track = (name, params) => window.gtag?.('event', name, params);

// Links worth counting as contact attempts
const contactLinks = { 'tel:': 'phone', 'sms:': 'text', 'mailto:': 'email' };

// Google Analytics 4. Page views between pages, outbound clicks and file
// downloads come from GA's own enhanced measurement. Visitors in Europe are
// counted without cookies, because the site doesn't ask for consent.
const Analytics = () => {
  useEffect(() => {
    if (!id) return undefined;
    const onClick = (event) => {
      const link = event.target.closest?.('a[href]');
      const method = link && contactLinks[link.protocol];
      if (method) track('contact_click', { method });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  if (!id) return null;

  return (
    <>
      <Script id='ga-setup' strategy='afterInteractive'>
        {`window.dataLayer = window.dataLayer || [];
window.gtag = function () { window.dataLayer.push(arguments); };
gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', region: ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'] });
gtag('js', new Date());
gtag('config', '${id}');`}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
        strategy='afterInteractive'
      />
    </>
  );
};

export default Analytics;
