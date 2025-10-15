import type { Metadata } from 'next';

import { ToastContainer } from 'react-toastify';
import Script from 'next/script';

import { Marcellus } from 'next/font/google';

import '../src/styles/globals.css';
import 'react-toastify/dist/ReactToastify.css';
import { Layout } from '@/components/layout';

const marcellus = Marcellus({
  subsets: ['latin'],
  weight: '400', // Marcellus only has one weight
  variable: '--font-marcellus',
});

export const metadata: Metadata = {
  title: 'Radha Krishna Temple in Dallas | Hindu Temple in Dallas',
  icons: {
    icon: [
      { url: 'https://radhakrishnatemple.net/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: 'https://radhakrishnatemple.net/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.ico' },
    ],
    apple: 'https://radhakrishnatemple.net/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${marcellus.className}`} suppressHydrationWarning>
      <head>
        <script type="application/ld+json">
          {`
           {
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Radha Krishna Temple",
            "url": "https://www.radhakrishnatemple.net/",
            "image": "https://www.radhakrishnatemple.net/donation/images/schedule-main.jpg",
            "logo": "https://www.radhakrishnatemple.net/donation/favicon.ico",
            "description": "Radha Krishna Temple is a spiritual and cultural center dedicated to devotion, community service, and spiritual enlightenment through various events and activities.",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "1450 N Watters Rd",
              "addressLocality": "Allen",
              "addressRegion": "TX",
              "postalCode": "75013",
              "addressCountry": "US"
            },
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+1-469-795-9130",
              "contactType": "customer service",
              "email": "info@radhakrishnatemple.net"
            },
            "sameAs": [
              "https://www.facebook.com/RadhakrishnaTempleOfDallas/",
              "https://twitter.com/RKT_Dallas",
              "https://www.instagram.com/radhakrishnatemple/",
              "https://www.youtube.com/c/RadhaKrishnaTemple"
            ],
            "foundingDate": "2017",
            "founder": {
              "@type": "Person",
              "name": "Swami Mukundananda"
            }
          }
          `}
        </script>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-W9ZB7ZX');
          `,
          }}
        />
      </head>
      <body className="antialiased">
        <Layout>{children}</Layout>
        <ToastContainer />

        {/* Writesonic SEO Fixer Scripts */}
        <Script
          src="https://seo-fixer.writesonic.com/site-audit/fixer-script/index.js"
          id="wsAiSeoMb"
          strategy="afterInteractive"
        />
        <Script id="wsAiSeoInitScript" strategy="afterInteractive">
          {`
            wsSEOfixer.configure({
              hostURL: 'https://seo-fixer.writesonic.com',
              siteID: '688e25123068713e29fcb076'
            });
          `}
        </Script>
      </body>
    </html>
  );
}
