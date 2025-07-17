'use client';

const JanmashtamiSchema = () => {
  return (
    <>
      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'When is Krishna Janmashtami 2025?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Krishna Janmashtami 2025 will be celebrated on Friday, August 15, 2025.',
                },
              },
              {
                '@type': 'Question',
                name: 'Where is the Janmashtami 2025 celebration taking place?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'The celebration is at Radha Krishna Temple of Dallas, located in Allen, Texas.',
                },
              },
              {
                '@type': 'Question',
                name: 'What events are planned for Janmashtami 2025?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "The festival includes Dahi Handi, Krishna Janmotsav, kids' activities, cultural performances, live kirtans, and special puja ceremonies.",
                },
              },
              {
                '@type': 'Question',
                name: 'Is there an entry fee for the Janmashtami celebration?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Entry is free for all, but registration is required for certain activities and competitions.',
                },
              },
              {
                '@type': 'Question',
                name: 'Can families and children attend the Janmashtami festival?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes, the event is designed as a grand family-friendly celebration with special activities for children.',
                },
              },
            ],
          }),
        }}
      />

      {/* Event Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Event',
            name: 'Krishna Janmashtami 2025 Celebration',
            startDate: '2025-08-14T17:30:00-05:00',
            endDate: '2025-08-17T20:10:00-05:00',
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
              "Join us for Krishna Janmashtami 2025 at Radha Krishna Temple of Dallas on August 14. A grand cultural celebration with Dahi Handi, Krishna Janmotsav, kirtans, kids' activities, and traditional puja ceremonies.",
            organizer: {
              '@type': 'Organization',
              name: 'Radha Krishna Temple of Dallas',
            },
          }),
        }}
      />
    </>
  );
};

export default JanmashtamiSchema;
