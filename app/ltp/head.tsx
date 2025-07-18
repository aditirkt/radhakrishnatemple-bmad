export default function Head() {
  const eventSchema = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: 'Life transformation with Swami Mukundananda',
    description:
      'Are you seeking peace, purpose, and divine bliss in life? Have you longed for clarity, inner strength, and a deep connection with God? Now is your chance!✨ Join the Life Transformation Program with Swami Mukundananda, a soul-stirring journey of self-discovery and divine awakening. Over seven extraordinary days, experience life-altering wisdom, devotional bliss, and practical techniques to overcome obstacles and unlock your full potential.',
    image: 'https://www.radhakrishnatemple.net/dallas-ltp-with-swami-mukundananda/images/Swamiji.JPG',
    startDate: '2025-08-02',
    endDate: '2025-08-08',
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: 'Radha Krishna Temple',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '',
        addressLocality: 'Allen',
        addressRegion: 'TX',
        postalCode: '',
        addressCountry: 'US',
      },
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is Life Transformation Program (LTP)?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "The JKYog Life Transformation Program is a holistic event designed to inspire and guide individuals on their path to personal growth, spirituality, and well-being. Led by the renowned spiritual leader Swami Mukundananda, this program offers a unique blend of practical wisdom, yoga, and meditation techniques aimed at transforming your life. It's scheduled to take place at the Radha Krishna Temple of Dallas from August 3rd to August 9th.",
        },
      },
      {
        '@type': 'Question',
        name: 'Is there any age limit for participating in Life Transformation Program?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'People of all ages and all mobility levels are welcome to attend LTP. People from 7 years to 80+ years have attended these programs and have derived benefits from the techniques taught in this program.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do I need to pay any fee to attend Life Transformation Program?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No. LTP programs are completely free for everyone and hence there is no fee involved. Donations are welcome and can be paid online or by cash/Check (addressed to JKYog or credit card at the venue)',
        },
      },
      {
        '@type': 'Question',
        name: 'Do you need to register for LTP?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Registration is mandated for this program. You can register online OR you can register on the spot at the event. We recommend registering online to avoid long lines at the venue. This will also help the organizers plan the logistics effectively.',
        },
      },
      {
        '@type': 'Question',
        name: 'How long does LTP go for?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'LTP is mostly a week long program (might vary in certain cities) and typically starts on a Saturday and ends on the subsequent Friday. The program spans for 3 hours every day except on Friday (last day) when it spans for 2 hrs.',
        },
      },
    ],
  };

  return (
    <>
      {/* Event Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }} />
      {/* FAQ Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      {/* Google Tag Manager (optional, usually in layout) */}
    </>
  );
}
