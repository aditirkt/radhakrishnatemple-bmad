import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sanskriti 2026 at Radha Krishna Temple of Dallas',
  description:
    'Join us at Sanskriti RKT 2026! Participate in solo contests for $25, group contests for $20, and more. Entry fee for guests is $5. Register now!',
  keywords: 'sanskriti, cultural program, kids activities',
  openGraph: {
    title: 'Sanskriti 2026 at Radha Krishna Temple of Dallas',
    description:
      'Join us at Sanskriti RKT 2026! Participate in solo contests for $25, group contests for $20, and more. Entry fee for guests is $5. Register now!',
    type: 'website',
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_IMAGE_URL}/sanskriti/banner.jpg`,
        width: 1200,
        height: 630,
        alt: 'Sanskriti RKT 2026 at Radha Krishna Temple of Dallas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sanskriti 2026 at Radha Krishna Temple of Dallas',
    description:
      'Join us at Sanskriti RKT 2026! Participate in solo contests for $25, group contests for $20, and more. Entry fee for guests is $5. Register now!',
    images: [`${process.env.NEXT_PUBLIC_IMAGE_URL}/sanskriti/banner.jpg`],
  },
  alternates: {
    canonical: 'https://www.radhakrishnatemple.net/sanskriti',
  },
};

// FAQ Schema
export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is Sanskriti RKT 2026?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Sanskriti RKT 2026 is a vibrant cultural festival organized by JKYog's Bal-Mukund & Youth Club at Radha Krishna Temple of Dallas. It offers a platform for kids and youth to showcase their talents through various on-stage and off-stage contests such as Fancy Dress, Singing, Dance, Shloka Recitation, Poster Making, and more. The event will take place from January 23-25, 2026, with an Award Ceremony on January 31, 2026.",
      },
    },
    {
      '@type': 'Question',
      name: 'How can I register for Sanskriti RKT 2026?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'To register for Sanskriti RKT 2026, visit the official registration page: [Sanskriti RKT 2026 Registration](https://buytickets.at/sanskritirkt2024/1434827). The registration deadline for on-stage and off-stage contests is January 10, 2026. Bundle packages are available with discounts: 10% for 3 contests, 15% for 5 contests, and 20% for 7 contests for the same participant.',
      },
    },
    {
      '@type': 'Question',
      name: 'What contests are available in Sanskriti RKT 2026?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sanskriti RKT 2026 offers a wide range of on-stage and off-stage contests for children and youth, including Fancy Dress, Singing (Classical/Lite Music), Dance (Classical/Folk), Shloka Recitation, Poster Making, Yoga, Chess, Carrom, and more. Participants compete in age-appropriate groups, and there are solo and group categories for several contests.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the registration fee for Sanskriti RKT 2026?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The registration fees for Sanskriti RKT 2026 are as follows: Onstage Solo Contest: $25 per participant per contest, Group Contest (Dance & Singing): $20 per participant, Other Contests: $15 per participant per contest, Entry Fee for accompanying guests: $5 (children above 5 years, youth, and adults). Discounted Bundle Packages are available: BUNDLE PACKAGE 1 - 10% discount for any 3 contests for the same participant, BUNDLE PACKAGE 2 - 15% discount for any 5 contests for the same participant, BUNDLE PACKAGE 3 - 20% discount for any 7 contests for the same participant.',
      },
    },
    {
      '@type': 'Question',
      name: 'What are the competition rules for Sanskriti RKT 2026?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The detailed rules for each contest are available on the Sanskriti RKT 2026 website. Each contest has specific time limits, required props, and submission guidelines (e.g., audio file submissions for dance and music contests). Please refer to the website for the full contest rules and regulations.',
      },
    },
    {
      '@type': 'Question',
      name: 'When and where is Sanskriti RKT 2026 taking place?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sanskriti RKT 2026 offers a wide range of on-stage and off-stage contests for children and youth, including: \n\n**On-Stage Contests**:\n - Fancy Dress Contest (Solo and Group)\n - Singing Contest (Classical and Lite Music - Solo and Group)\n - Dance Contest (Classical and Folk - Solo and Group)\n - Instrument Playing Contest (Solo)\n - Shloka Recitation Contest (Solo)\n - Yoga Contest (Solo)\n - Impromptu Speech Contest (Solo)\n - Prepared Speech Contest (Solo)\n - Presentation Contest (Solo)\n - Poster Making Contest (Solo)\n\n**Off-Stage Contests**:\n - Coloring Contest (Solo)\n - Drawing/Painting Contest (Solo)\n - Chalk Art Contest (Solo)\n - Rangoli Contest (Solo)\n - Sanskriti Quiz Contest (Solo)\n - Math Quiz Contest (Solo)\n - IQ Quiz Contest (Solo)\n - Sudoku Contest (Solo)\n - Chess Contest (Solo)\n - Carrom Contest (Solo)\n\nParticipants compete in age-appropriate groups for each contest, with solo and group categories available for several events.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are there discounts for early registration?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes! We offer Discounted Bundle Packages: BUNDLE PACKAGE 1 - 10% discount if you register for any 3 contests for the same participant, BUNDLE PACKAGE 2 - 15% discount if you register for any 5 contests for the same participant, BUNDLE PACKAGE 3 - 20% discount if you register for any 7 contests for the same participant. Register under the specific Bundle Package to get the discount.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do I submit my contest entry for Sanskriti 2026?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'After registering, participants must submit their contest entries (e.g., audio files for dance or music contests, presentations for the Speech contest, etc.) through a Google Form that will be emailed to them. All submissions must be in the required format (e.g., .mp3 for music, .ppt for presentations) and must be submitted by January 18, 2026.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I participate in multiple contests at Sanskriti 2026?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes! Kids can participate in more than one contest at Sanskriti RKT 2026. However, please check the contest schedule for potential timing conflicts and plan your entries accordingly.',
      },
    },
    {
      '@type': 'Question',
      name: 'What should I bring for the contests at Sanskriti 2026?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'For on-stage contests, participants should bring required props (e.g., costumes for Fancy Dress, instruments for the Music contest). For off-stage contests, like Drawing/Painting, bring your own coloring materials, and for Yoga, bring your yoga mat. Contest guidelines will specify other items, if needed.',
      },
    },
    {
      '@type': 'Question',
      name: 'What happens if I miss the registration deadline for Sanskriti 2026?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The registration deadline for on-stage and off-stage contests is January 10, 2026. If you miss the deadline, you will not be able to participate in the contests. We recommend registering early to secure your spot and take advantage of the bundle package discounts.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are there volunteer opportunities for Sanskriti 2026?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes! Volunteer opportunities are available for Sanskriti 2026. You can fill out the Volunteer Form on the event page to get involved. Volunteers will assist with various aspects of the event and receive a certificate of participation.',
      },
    },
    {
      '@type': 'Question',
      name: "How can I get involved in Sanskriti 2026 if I'm not participating in the contests?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: "If you're not participating in the contests, you can still get involved by volunteering, attending the event, or enjoying the cultural performances and food stalls. All proceeds from the event support the charitable activities of JKYog & Radha Krishna Temple.",
      },
    },
    {
      '@type': 'Question',
      name: 'How do I contact the event organizers for Sanskriti 2026?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'For any questions or concerns regarding Sanskriti RKT 2026, you can contact the event organizers at: Phone: 469-795-9130 Email: SanskritiRKT@jkyog.org',
      },
    },
  ],
};

// Event Schema
export const eventSchema = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'Sanskriti RKT 2026: Cultural Festival',
  startDate: '2026-01-23T17:00:00',
  endDate: '2026-01-25T19:00:00',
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
  description:
    'Join us for **Sanskriti RKT 2026**, a cultural festival celebrating art, music, and youth talent at **Radha Krishna Temple of Dallas**. Featuring **on-stage** and **off-stage** contests, including **Singing**, **Dance**, **Fancy Dress**, **Shloka Recitation**, and much more. Register now and be a part of this exciting event!',
  offers: [
    {
      '@type': 'Offer',
      url: 'https://buytickets.at/sanskritirkt2024/1434827',
      priceCurrency: 'USD',
      price: '25',
      eligibleRegion: 'US',
      availability: 'https://schema.org/InStock',
      validFrom: '2025-11-01T00:00:00',
      name: 'Onstage Solo Contest',
      description: 'Solo performance contest with a participation fee of $25 per participant.',
      additionalType: 'https://schema.org/EntryPoint',
      entryFeeForGuests: {
        '@type': 'Offer',
        price: '5',
        priceCurrency: 'USD',
        eligibleRegion: 'US',
        availability: 'https://schema.org/InStock',
        validFrom: '2025-11-01T00:00:00',
        name: 'Entry Fee for Accompanying Guests',
        description:
          'Entry fee of $5 for each accompanying guest (children above 5, youth, and adults) for the Onstage contest.',
      },
    },
    {
      '@type': 'Offer',
      url: 'https://buytickets.at/sanskritirkt2024/1434827',
      priceCurrency: 'USD',
      price: '15',
      eligibleRegion: 'US',
      availability: 'https://schema.org/InStock',
      validFrom: '2025-11-01T00:00:00',
      name: 'All Other Contests',
      description: 'All other contests have a participation fee of $15 per participant.',
    },
    {
      '@type': 'Offer',
      url: 'https://buytickets.at/sanskritirkt2024/1434827',
      priceCurrency: 'USD',
      price: '20',
      eligibleRegion: 'US',
      availability: 'https://schema.org/InStock',
      validFrom: '2025-11-01T00:00:00',
      name: 'Group Contest (Dance & Singing)',
      description: 'Group contest for dance and singing performances with a fee of $20 per participant.',
    },
  ],
  performer: {
    '@type': 'Organization',
    name: 'Radha Krishna Temple of Dallas',
  },
  eventSchedule: [
    {
      '@type': 'Schedule',
      startDate: '2026-01-23T17:00:00',
      endDate: '2026-01-23T21:00:00',
      repeatFrequency: 'P1D',
      duration: 'PT4H',
    },
    {
      '@type': 'Schedule',
      startDate: '2026-01-24T09:00:00',
      endDate: '2026-01-24T21:00:00',
      repeatFrequency: 'P1D',
      duration: 'PT12H',
    },
    {
      '@type': 'Schedule',
      startDate: '2026-01-25T10:00:00',
      endDate: '2026-01-25T19:00:00',
      repeatFrequency: 'P1D',
      duration: 'PT9H',
    },
  ],
  specialDays: [
    {
      '@type': 'Event',
      name: 'Sanskriti RKT 2026 Award Ceremony',
      startDate: '2026-01-31',
      endDate: '2026-01-31',
      description:
        'Join us for the **Sanskriti 2026 Award Ceremony** at Radha Krishna Temple Dallas, where we will honor the winners and participants of the contests.',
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
    },
  ],
  keywords:
    'Sanskriti 2026, Cultural Festival, Radha Krishna Temple Dallas, Registration, Singing Contest, Dance Contest, Fancy Dress, Shloka Recitation, Poster Making, Volunteer',
  image: 'https://www.radhakrishnatemple.net/images/sanskriti-2026-banner.jpg',
  sameAs: [
    'https://www.facebook.com/RadhaKrishnaTempleofDallas',
    'https://www.instagram.com/rkt_dallas',
    'Contests For Kids & Youth l The Biggest SANSKRITI RKT 2025',
  ],
  inLanguage: 'en',
};
