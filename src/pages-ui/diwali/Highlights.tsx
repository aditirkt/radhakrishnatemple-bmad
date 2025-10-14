import { motion } from 'framer-motion';

const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_URL || '';

interface Highlight {
  image: string;
  title: string;
  description: string;
  link?: string;
  linkText?: string;
}

const highlights: Highlight[] = [
  {
    image: `${IMAGE_BASE_PATH}/diwali/diya-graphic.png`,
    title: '11,111 Diya Lighting',
    description:
      'Symbolic lighting of 11,111 diyas representing the victory of light over darkness. Sponsor a 5 diyas for $5 and participate in this sacred ceremony.',
  },
  {
    image: `${IMAGE_BASE_PATH}/diwali/temple-graphic.png`,
    title: 'Diwali Poojas (Oct 17-20)',
    description:
      'Traditional Lakshmi Pooja, Govatsa Duadasi, Dhanteras, Kali Chaudas, and Diwali Maha Pooja with sacred rituals and prayers.',
  },
  {
    image: `${IMAGE_BASE_PATH}/diwali/mountain-graphic.png`,
    title: 'Govardhan Pooja',
    description:
      'Special Govardhan Pooja celebration honoring Lord Krishna and the mountain he lifted to protect the villagers.',
  },
  {
    image: `${IMAGE_BASE_PATH}/diwali/fireworks-graphic.png`,
    title: 'Diwali Family Celebration',
    description:
      'Interactive fun activities, cultural programs, and spectacular fireworks display (Oct 17-20) at 7:30 PM, with grand finale on main Diwali day. City-approved sparklers available at RKT. No Outside (non-city-approved) Fireworks Allowed',
  },
  {
    image: `${IMAGE_BASE_PATH}/diwali/culture-graphic.png`,
    title: 'Cultural Programs',
    description:
      'Ram Leela performances, dance, music, and Leela performances showcasing our rich cultural heritage and spiritual stories.',
  },
  {
    image: `${IMAGE_BASE_PATH}/diwali/open-stage-graphic.png`,
    title: 'Open Stage (Oct 19)',
    description: 'Showcase your talents at 2:00 PM! Categories: Individual/Group Singing and Individual/Group Dance.',
    link: 'https://www.radhakrishnatemple.net/diwali-openstage',
    linkText: 'Sign Up for Open Stage',
  },
  {
    image: `${IMAGE_BASE_PATH}/diwali/workshop-graphic.png`,
    title: 'Pushpak Viman Workshop (Oct 17)',
    description:
      'Join our special family workshop to create Pushpak Viman! Two sessions at 5:00 PM & 6:15 PM. Workshop fee $5/kit at check-in.',
    link: 'https://rktdallas.live/kids-activities',
    linkText: 'Register for Workshop',
  },
  {
    image: `${IMAGE_BASE_PATH}/diwali/food-graphic.png`,
    title: 'Food Festival & Vendors',
    description:
      'Authentic Indian delicacies and variety of cuisines. Vendor booths for clothing, jewelry, festive décor, and gifts. Contact us for vendor stall applications.',
  },
];

export default function Highlights() {
  return (
    <section className="py-24 bg-primaryLight">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="mb-4 font-marcellus text-4xl text-heading md:text-6xl">Event Highlights</h2>
            <div className="mx-auto mb-6 h-0.5 w-16 bg-primary"></div>
            <p className="mx-auto max-w-2xl font-satoshi-regular text-lg text-primary-text">
              Experience the magic of Diwali with these special highlights that make our celebration unique
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group perspective-1000"
              >
                <motion.div
                  className="p-8 text-center"
                  whileHover={{
                    rotateY: 5,
                    rotateX: 5,
                    scale: 1.02,
                    z: 50,
                  }}
                  style={{
                    transformStyle: 'preserve-3d',
                    transformOrigin: 'center center',
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 30,
                  }}
                >
                  {/* Image with 3D effect */}
                  <div className="mb-6 flex justify-center">
                    <motion.div
                      className="relative"
                      whileHover={{
                        rotateY: -10,
                        rotateX: -5,
                        scale: 1.1,
                        z: 30,
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 400,
                        damping: 25,
                      }}
                    >
                      <img
                        src={highlight.image}
                        alt={highlight.title}
                        className="w-24 h-24 object-contain drop-shadow-lg"
                      />
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-primary/20 to-gold/20 rounded-full blur-xl opacity-0"
                        whileHover={{
                          opacity: 0.6,
                          scale: 1.2,
                        }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.div>
                  </div>

                  {/* Content with 3D text effect */}
                  <motion.div
                    whileHover={{
                      rotateY: -2,
                      z: 20,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 300,
                      damping: 30,
                    }}
                  >
                    <h3 className="mb-4 font-marcellus text-xl text-heading group-hover:text-primary transition-colors duration-300">
                      {highlight.title}
                    </h3>
                    <p className="font-satoshi-regular text-primary-text leading-relaxed">{highlight.description}</p>

                    {/* Action Button for highlights with links */}
                    {highlight.link && (
                      <div className="flex justify-center mt-4">
                        <a
                          href={highlight.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-6 py-3 font-satoshi-bold text-sm text-primary transition-all duration-300 hover:text-primaryDark hover:gap-3"
                        >
                          <span>{highlight.linkText}</span>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M13 7l5 5m0 0l-5 5m5-5H6"
                            />
                          </svg>
                        </a>
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
