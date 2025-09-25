import { motion } from 'framer-motion';
import { Lightbulb, Users, Calendar, Heart, Sparkles, Music } from 'lucide-react';

const highlights = [
  {
    icon: Lightbulb,
    title: '11,111 Diya Lighting',
    description:
      'Symbolic lighting of 11,111 diyas representing the victory of light over darkness. Sponsor a diya for $5 and participate in this sacred ceremony.',
  },
  {
    icon: Calendar,
    title: 'Daily Diwali Poojas',
    description:
      'Traditional Lakshmi Pooja, Govatsa Duadasi, Dhanteras, Kali Chaudas, and Diwali Maha Pooja with sacred rituals and prayers.',
  },
  {
    icon: Heart,
    title: 'Govardhan Pooja (1st Time)',
    description:
      'Special Govardhan Pooja and Annakut celebration with lovingly offered food items to Shree Krishna, marking a new tradition.',
  },
  {
    icon: Sparkles,
    title: 'Daily Fireworks Display',
    description:
      'Spectacular fireworks display every evening at 7:30 PM, with grand finale on main Diwali day. Safe firework packets available for children.',
  },
  {
    icon: Music,
    title: 'Cultural Programs',
    description:
      'Ram Leela performances, dance, music, and Leela performances showcasing our rich cultural heritage and spiritual stories.',
  },
  {
    icon: Users,
    title: 'Food Festival & Vendors',
    description:
      'Authentic Indian delicacies and variety of cuisines. Vendor booths for clothing, jewelry, festive décor, and gifts. Apply for vendor stalls.',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function Highlights() {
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
          Event Highlights
        </motion.h2>
        <motion.p
          className="text-center text-primary-text font-satoshi-regular mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Experience the magic of Diwali with these special highlights that make our celebration unique
        </motion.p>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {highlights.map((highlight, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              variants={item}
            >
              <div className="flex items-center mb-4">
                <div className="bg-primary/10 p-3 rounded-full mr-4">
                  <highlight.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-marcellus text-heading">{highlight.title}</h3>
              </div>
              <p className="text-primary-text font-satoshi-regular leading-relaxed">{highlight.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
