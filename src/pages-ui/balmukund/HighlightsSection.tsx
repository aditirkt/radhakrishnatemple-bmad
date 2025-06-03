import { Heart, Book, Music, Gamepad, Activity, Sparkles, Star, Gift } from 'lucide-react';
import { motion } from 'framer-motion';

const highlights = [
  {
    icon: Heart,
    text: 'Meditation to strengthen love for God',
    description: 'Learn mindfulness techniques and meditation practices that deepen spiritual connection',
  },
  {
    icon: Activity,
    text: 'Yoga and Pranayam',
    description: 'Ancient practices for physical wellbeing and mental clarity through guided sessions',
  },
  {
    icon: Book,
    text: 'Sacred Shlokas',
    description: 'Learn and understand powerful Sanskrit verses and their deep spiritual significance',
  },
  {
    icon: Gift,
    text: 'Vedic Scriptures',
    description: 'Timeless wisdom from ancient Vedic scriptures brought alive through storytelling',
  },
  {
    icon: Star,
    text: 'Inspiring Stories',
    description:
      'Journey through tales from divine teachings of Indian saints focusing on values such as kindness, respect, etc.',
  },
  {
    icon: Sparkles,
    text: 'Festival Celebrations',
    description: 'Experience the joy and meaning behind Indian spiritual festivals and traditions',
  },

  {
    icon: Music,
    text: 'Divine Music',
    description: 'Express devotion through soul-stirring kirtans and traditional bhajans',
  },
  {
    icon: Gamepad,
    text: 'Creative Activities',
    description: 'Engage in fun games and artistic projects that reinforce spiritual concepts',
  },
];

export default function HighlightsSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-primaryLight/30 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 right-20 w-40 h-40 rounded-full bg-primary/5"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-32 h-32 rounded-full bg-gold/5"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.5,
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="font-satoshi-medium text-primary">Program Features</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-marcellus text-heading mb-6">Enriching Experiences</h2>
          <p className="text-primary-text font-satoshi-regular max-w-2xl mx-auto text-lg">
            Embark on a transformative journey that combines spiritual wisdom with engaging activities
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((highlight, index) => (
            <motion.div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-primary/5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <motion.div
                className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 400, damping: 10 }}
              >
                <highlight.icon className="w-8 h-8 text-primary" />
              </motion.div>
              <h3 className="text-heading font-satoshi-bold text-xl mb-3">{highlight.text}</h3>
              <p className="text-primary-text/80 font-satoshi-regular text-sm leading-relaxed">
                {highlight.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
