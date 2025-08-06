import { Sparkles, Users, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

// Hero Section Component
export default function HeroSection() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-primaryLight pt-24">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-primary/30 to-gold/30 z-10" />
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="absolute top-20 left-20 w-32 h-32 rounded-full bg-primary/10"
          animate={{
            y: [0, -20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute top-40 right-32 w-24 h-24 rounded-full bg-gold/10"
          animate={{
            y: [0, -15, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.3,
          }}
        />
        <motion.div
          className="absolute bottom-32 left-32 w-28 h-28 rounded-full bg-brightGold/10"
          animate={{
            y: [0, -25, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.6,
          }}
        />
      </motion.div>
      <img
        src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/youthclub/banner.jpeg`}
        alt="RKT Youth Club Program"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="relative z-20 container mx-auto px-4 min-h-screen flex flex-col justify-center items-center text-center">
        <motion.div
          className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm text-primary px-4 py-2 rounded-full text-sm font-satoshi-medium mb-8 shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Sparkles className="w-4 h-4" />
          Holistic Youth Development Program
        </motion.div>
        <motion.h1
          className="text-4xl md:text-6xl font-marcellus text-white mb-6 drop-shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          RKT Youth Club
          <span className="block text-white">2025-2026</span>
        </motion.h1>
        <motion.p
          className="text-xl md:text-2xl font-satoshi-regular text-white max-w-2xl mb-8 drop-shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          Unparalleled youth program designed to develop leadership, communication, and character through wisdom from
          Swami Mukundananda Ji&apos;s teachings
        </motion.p>
        <motion.div
          className="flex flex-wrap justify-center gap-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <motion.div
            className="flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Users className="w-5 h-5 text-primary" />
            <span className="font-satoshi-medium text-primary-text">Ages 13+</span>
          </motion.div>
          <motion.div
            className="flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Calendar className="w-5 h-5 text-primary" />
            <span className="font-satoshi-medium text-primary-text">Weekend Classes</span>
          </motion.div>
        </motion.div>
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <motion.a
            href="#register"
            className="bg-primary text-white px-8 py-4 rounded-full font-satoshi-medium text-lg hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Register Now
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
