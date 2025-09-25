import { motion } from 'framer-motion';
import { SevaOpportunities } from '../donation-page/sevas-donations/seva-opportunities';
import { Seva } from '../donation-page/sevas-donations/types';

// Diwali-specific seva opportunities data
const diwaliSevaOpportunities: Seva[] = [
  {
    id: 1,
    Title: '11,111 Diya Lighting',
    Description:
      'Sponsor diyas for the sacred 11,111 Diya Lighting ceremony. Each diya will be lit with your name or intention.',
    Price: 5,
    InrPrice: 400,
    Category: 'Sponsorship',
    ImageUrl: `${process.env.NEXT_PUBLIC_IMAGE_URL}/diwali/diya-lighting.jpg`,
    IsActive: true,
    CreatedAt: new Date().toISOString(),
    UpdatedAt: new Date().toISOString(),
  },
  {
    id: 2,
    Title: 'Daily Fireworks Display',
    Description: 'Contribute to the spectacular daily fireworks display that lights up our celebration every evening.',
    Price: 25,
    InrPrice: 2000,
    Category: 'Sponsorship',
    ImageUrl: `${process.env.NEXT_PUBLIC_IMAGE_URL}/diwali/fireworks.jpg`,
    IsActive: true,
    CreatedAt: new Date().toISOString(),
    UpdatedAt: new Date().toISOString(),
  },
  {
    id: 3,
    Title: 'Govardhan Pooja & Annakut',
    Description: 'Support the special Govardhan Pooja and Annakut celebration with food offerings to Shree Krishna.',
    Price: 50,
    InrPrice: 4000,
    Category: 'Sponsorship',
    ImageUrl: `${process.env.NEXT_PUBLIC_IMAGE_URL}/diwali/annakut.jpg`,
    IsActive: true,
    CreatedAt: new Date().toISOString(),
    UpdatedAt: new Date().toISOString(),
  },
  {
    id: 4,
    Title: 'Cultural Programs',
    Description: 'Support Ram Leela performances, dance shows, and other cultural programs throughout the festival.',
    Price: 100,
    InrPrice: 8000,
    Category: 'Sponsorship',
    ImageUrl: `${process.env.NEXT_PUBLIC_IMAGE_URL}/diwali/cultural-programs.jpg`,
    IsActive: true,
    CreatedAt: new Date().toISOString(),
    UpdatedAt: new Date().toISOString(),
  },
  {
    id: 5,
    Title: 'Food Festival',
    Description: 'Support the food festival with authentic Indian delicacies and variety of cuisines.',
    Price: 75,
    InrPrice: 6000,
    Category: 'Sponsorship',
    ImageUrl: `${process.env.NEXT_PUBLIC_IMAGE_URL}/diwali/food-festival.jpg`,
    IsActive: true,
    CreatedAt: new Date().toISOString(),
    UpdatedAt: new Date().toISOString(),
  },
  {
    id: 6,
    Title: 'Temple Decoration',
    Description: 'Help decorate the temple with lights, flowers, and rangoli designs for the celebration.',
    Price: 0,
    InrPrice: 0,
    Category: 'Volunteer',
    ImageUrl: `${process.env.NEXT_PUBLIC_IMAGE_URL}/diwali/temple-decoration.jpg`,
    IsActive: true,
    CreatedAt: new Date().toISOString(),
    UpdatedAt: new Date().toISOString(),
  },
  {
    id: 7,
    Title: 'Event Coordination',
    Description: 'Help coordinate activities, guide attendees, and manage parking during the event.',
    Price: 0,
    InrPrice: 0,
    Category: 'Volunteer',
    ImageUrl: `${process.env.NEXT_PUBLIC_IMAGE_URL}/diwali/event-coordination.jpg`,
    IsActive: true,
    CreatedAt: new Date().toISOString(),
    UpdatedAt: new Date().toISOString(),
  },
  {
    id: 8,
    Title: "Children's Activities",
    Description: 'Supervise arts and crafts, games, face painting, and cultural performances for children.',
    Price: 0,
    InrPrice: 0,
    Category: 'Volunteer',
    ImageUrl: `${process.env.NEXT_PUBLIC_IMAGE_URL}/diwali/children-activities.jpg`,
    IsActive: true,
    CreatedAt: new Date().toISOString(),
    UpdatedAt: new Date().toISOString(),
  },
];

export default function Sponsorship() {
  return (
    <section className="py-16 bg-primaryLight">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl md:text-4xl font-marcellus text-heading text-center mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Seva & Sponsorship Opportunities
        </motion.h2>
        <motion.p
          className="text-center text-primary-text font-satoshi-regular mb-12 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Join us in making this Diwali Mahotsav special by supporting our celebration through seva opportunities and
          sponsorships. Every contribution, no matter how small, helps create a memorable experience for our community.
        </motion.p>

        <SevaOpportunities eventSevas={diwaliSevaOpportunities} sevaOpportunitiesPaymentHistory={[]} slug="diwali" />
      </div>
    </section>
  );
}
