import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Diwali Mela 2025 Dallas Celebration at Radha Krishna Temple',
  description:
    'Celebrate Dallas Diwali mela 2025 – the Festival of Lights, Oct 17–21 at Radha Krishna Temple with 11,111 diyas, fireworks, poojas, rangoli, sweets & cultural events.',
  keywords:
    'Deepawali, diwali, deepawali diwali, Happy Deepawali, Diwali 2025, Rangoli, rangolis, Diwali Greeting, Diwali Decoration, deepavali, festival of lights, Happy Diwali, Diwali Sweets, Diwali Gifts, Diwali Lights, Deepawali Lights, Deepawali Gifts, Deepawali Decor, Diwali Decor, Diwali Festival, Deepawali Festival, Diwali Foods, india ayodhya, india varanasi, udaipur india, when is the diwali, what is diwali about, Diwali 2025 date, indian culture, Diwali gift ideas, Dhanteras, Bhai Dooj, Diwali decoration, Deepawali Decoration, Diwali Flower Decoration, Diwali corporate gifting ideas',
  openGraph: {
    title: 'Diwali Mela 2025 Dallas Celebration at Radha Krishna Temple',
    description:
      'Celebrate Dallas Diwali mela 2025 – the Festival of Lights, Oct 17–21 at Radha Krishna Temple with 11,111 diyas, fireworks, poojas, rangoli, sweets & cultural events.',

    type: 'website',
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_IMAGE_URL}/diwali/banner.webp`,
        width: 1200,
        height: 630,
        alt: 'Diwali 2025 at Radha Krishna Temple of Dallas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Diwali Mela 2025 Dallas Celebration at Radha Krishna Temple',
    description:
      'Celebrate Dallas Diwali mela 2025 – the Festival of Lights, Oct 17–21 at Radha Krishna Temple with 11,111 diyas, fireworks, poojas, rangoli, sweets & cultural events.',

    images: [`${process.env.NEXT_PUBLIC_IMAGE_URL}/diwali/banner.webp`],
  },
  alternates: {
    canonical: 'https://www.radhakrishnatemple.net/diwali-mela-dallas',
  },
};

// FAQ Schema
export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'When is the Diwali Festival in 2025?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The Diwali Festival at Radha Krishna Temple of Dallas will be celebrated from October 17th to October 21st, 2025. The 5-day celebration includes poojas, cultural programs, fireworks, satsangs, and special festivities.',
      },
    },
    {
      '@type': 'Question',
      name: 'What are the highlights of the Diwali celebrations at Radha Krishna Temple of Dallas?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Highlights include the grand Diwali Mela, Lakshmi Pooja, Sita Ram Abhishek, Govardhan Pooja & Gujarati New Year, lighting of 11,111 diyas, open stage performances, family workshops, vendor booths, Diwali special food, Diwali satsang, and fireworks.',
      },
    },
    {
      '@type': 'Question',
      name: 'Best places to celebrate Diwali in Dallas?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Some of the best places to celebrate Diwali in Dallas include Radha Krishna Temple of Dallas for its grand festival with 11,111 diyas and cultural events.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do I need to register for the Diwali Festival at RKT Dallas?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, registration is required. The form collects name, phone number, and email. A waiver for family activities and open stage participation is included. Upon registering, you will receive a confirmation email with event details and seva opportunities.',
      },
    },
    {
      '@type': 'Question',
      name: 'What seva opportunities are available during Diwali at Radha Krishna Temple?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Seva opportunities include: Grand Sponsor ($2,501), Mukhya Yajman ($1,501), Pramukh Yajman ($1,001), Yajman ($501), Mahaprasad ($301), Diwali Special Pooja Package ($101), Lord Ram Abhishek and Aarti ($51), Govardhan Pooja, Annakoot and Aarti ($51), Dhanteras & Laxmi Pooja ($25), New Year Samuhik Archana, Aarti & Kirtan ($25), Hanuman Pooja ($25), Diwali Pooja ($25), Offer Pooja Thali to Lord Ram ($11), and Offer a Diya ($1 per diya in multiples of 5).',
      },
    },
    {
      '@type': 'Question',
      name: 'When is Govardhan Pooja & Gujarati New Year at Radha Krishna Temple?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Govardhan Pooja & Gujarati New Year will be celebrated at Radha Krishna Temple of Dallas on Tuesday, October 21st, 2025, at 6:00 PM.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are there Diwali sales, vendors, and food stalls at the RKT Dallas event?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, the Diwali Mela will feature festive vendors, family workshops, open stage programs, and a variety of Diwali special food stalls. This is one of the biggest Indian community events in Dallas, attracting families for shopping, cultural programs, and celebrations.',
      },
    },
  ],
};

// Event Schema
export const eventSchema = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'Diwali Festival 2025 at Radha Krishna Temple of Dallas',
  startDate: '2025-10-17',
  endDate: '2025-10-21',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  eventStatus: 'https://schema.org/EventScheduled',
  location: {
    '@type': 'Place',
    name: 'Radha Krishna Temple of Dallas',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1450 N Watters Rd',
      addressLocality: 'Allen',
      addressRegion: 'TX',
      postalCode: '75013',
      addressCountry: 'US',
    },
  },
  image: ['https://cdn.prod.website-files.com/67b23d86ff5d772197443965/681ee8bcda34e77321c9dc6f_RAMABHISHEK.jpg'],
  description:
    'Celebrate Diwali Festival 2025 at Radha Krishna Temple of Dallas from October 17th to 21st. Highlights include Diwali Mela, Lakshmi Pooja, Sita Ram Abhishek, Govardhan Pooja & Gujarati New Year, 11,111 diyas, open stage performances, family workshops, vendor booths, Diwali special food, Diwali satsang, and fireworks.',
  organizer: {
    '@type': 'Organization',
    name: 'Radha Krishna Temple of Dallas',
    url: 'https://radhakrishnatemple.net',
  },
  offers: {
    '@type': 'Offer',
    url: 'https://radhakrishnatemple.net',
    price: '0',
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
    validFrom: '2025-08-01T00:00',
  },
};
