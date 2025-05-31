import { Sparkles, Users, Calendar } from 'lucide-react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Link from 'next/link';

// Hero Section Component
export default function HeroSection() {
  return (
    <section className="relative min-h-[80vh] w-full overflow-hidden bg-primaryLight pt-24">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-gold/20 z-10" />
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
      <Image
        src="/images/balmukund-hero.jpg"
        alt="Bal Mukund Classes"
        fill
        className="object-cover mix-blend-overlay"
        priority
      />
      <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
        <motion.div
          className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm text-primary px-4 py-2 rounded-full text-sm font-satoshi-medium my-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Sparkles className="w-4 h-4" />
          Character Building Program
        </motion.div>
        <motion.h1
          className="text-4xl md:text-6xl font-marcellus text-heading mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Bal Mukund
          <span className="block text-primary">Classes</span>
        </motion.h1>
        <motion.p
          className="text-xl md:text-2xl font-satoshi-regular text-primary-text max-w-2xl mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          Enroll your child in our character-building program specially tailored for personality development
        </motion.p>
        <motion.div
          className="flex flex-wrap justify-center gap-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <motion.div
            className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Users className="w-5 h-5 text-primary" />
            <span className="font-satoshi-medium text-primary-text">Ages 5-15</span>
          </motion.div>
        </motion.div>

        {/* Session Buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <a href="https://www.tickettailor.com/events/balmukund/1693655" target="_blank" rel="noopener noreferrer">
            <motion.button
              className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-satoshi-medium hover:bg-primary/90 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Calendar className="w-5 h-5" />
              Saturday Session (10 AM - 12 Noon)
            </motion.button>
          </a>
          <a href="http://tickettailor.com/events/balmukund/1661553" target="_blank" rel="noopener noreferrer">
            <motion.button
              className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-satoshi-medium hover:bg-primary/90 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Calendar className="w-5 h-5" />
              Sunday Session 1 (9 AM - 10:45 AM)
            </motion.button>
          </a>
          <a href="https://app.tickettailor.com/events/balmukund/1661549" target="_blank" rel="noopener noreferrer">
            <motion.button
              className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-satoshi-medium hover:bg-primary/90 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Calendar className="w-5 h-5" />
              Sunday Session 2 (11 AM - 1 PM)
            </motion.button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
