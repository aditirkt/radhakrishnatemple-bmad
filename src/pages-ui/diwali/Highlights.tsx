import { motion } from 'framer-motion';

const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_PATH || '';

const highlights = [
  {
    image: `${IMAGE_BASE_PATH}/diwali/diya-graphic.png`,
    title: '11,111 Diya Lighting',
    description:
      'Symbolic lighting of 11,111 diyas representing the victory of light over darkness. Sponsor a diya for $5 and participate in this sacred ceremony.',
  },
  {
    image: `${IMAGE_BASE_PATH}/diwali/temple-graphic.png`,
    title: 'Daily Diwali Poojas',
    description:
      'Traditional Lakshmi Pooja, Govatsa Duadasi, Dhanteras, Kali Chaudas, and Diwali Maha Pooja with sacred rituals and prayers.',
  },
  {
    image: `${IMAGE_BASE_PATH}/diwali/mountain-graphic.png`,
    title: 'Govardhan Pooja (1st Time)',
    description:
      'Special Govardhan Pooja and Annakut celebration with lovingly offered food items to Shree Krishna, marking a new tradition.',
  },
  {
    image: `${IMAGE_BASE_PATH}/diwali/fireworks-graphic.png`,
    title: 'Daily Fireworks Display',
    description:
      'Spectacular fireworks display every evening at 7:30 PM, with grand finale on main Diwali day. Safe firework packets available for children.',
  },
  {
    image: `${IMAGE_BASE_PATH}/diwali/culture-graphic.png`,
    title: 'Cultural Programs',
    description:
      'Ram Leela performances, dance, music, and Leela performances showcasing our rich cultural heritage and spiritual stories.',
  },
  {
    image: `${IMAGE_BASE_PATH}/diwali/food-graphic.png`,
    title: 'Food Festival & Vendors',
    description:
      'Authentic Indian delicacies and variety of cuisines. Vendor booths for clothing, jewelry, festive décor, and gifts. Apply for vendor stalls.',
  },
];

export default function Highlights() {
  return (
    <section className="py-24 bg-primaryLight">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Clean Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-4 font-marcellus text-4xl text-heading md:text-6xl">Event Highlights</h2>
            <div className="mx-auto mb-6 h-0.5 w-16 bg-primary"></div>
            <p className="mx-auto max-w-2xl font-satoshi-regular text-lg text-primary-text">
              Experience the magic of Diwali with these special highlights that make our celebration unique
            </p>
          </motion.div>

          {/* Simple Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, staggerChildren: 0.1 }}
          >
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                className="p-8 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                {/* Popping PNG Image */}
                <motion.div
                  className="mb-6 flex justify-center"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative">
                    <img
                      src={highlight.image}
                      alt={highlight.title}
                      className="w-24 h-24 object-contain drop-shadow-lg"
                    />
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-orange-400/20 to-yellow-400/20 rounded-full blur-xl"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.6, 0.3],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                  </div>
                </motion.div>

                {/* Title */}
                <h3 className="mb-4 font-marcellus text-xl text-heading">{highlight.title}</h3>

                {/* Description */}
                <p className="font-satoshi-regular leading-relaxed text-primary-text">{highlight.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
