import {
  MessageSquare,
  Award,
  Heart,
  Briefcase,
  Shield,
  Clock,
  Users,
  Sun,
  Zap,
  BookOpen,
  Mic,
  Target,
  HandHeart,
  Sparkles,
} from 'lucide-react';
import { motion } from 'framer-motion';

const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_IMAGE_URL || '';

const programHighlights = [
  {
    icon: Award,
    text: '4 Pillars for Holistic Development',
    image: `${IMAGE_BASE_URL}/youthclub/holistic-development.webp`,
    description: 'Comprehensive development through leadership, excellence, service, and career exploration',
  },
  {
    icon: BookOpen,
    text: 'Wisdom from Swami Mukundananda Ji',
    image: `${IMAGE_BASE_URL}/youthclub/swamiji-wisdom.webp`,
    description: 'Learn from the profound teachings and spiritual wisdom of our revered spiritual leader',
  },
  {
    icon: Mic,
    text: 'Expert Speakers',
    image: `${IMAGE_BASE_URL}/youthclub/expert-speakers.webp`,
    description: 'Interactive sessions with industry professionals and spiritual mentors',
  },
  {
    icon: Target,
    text: 'Capstone Project',
    image: `${IMAGE_BASE_URL}/youthclub/capstone.webp`,
    description: 'Apply your learning through meaningful real-world projects',
  },
  {
    icon: HandHeart,
    text: 'Community Service Opportunities',
    image: `${IMAGE_BASE_URL}/youthclub/community-service.webp`,
    description: 'Make a positive impact through various community service initiatives',
  },
  {
    icon: Zap,
    text: 'Special Workshops',
    image: `${IMAGE_BASE_URL}/youthclub/workshop.jpg`,
    description: 'Enhance skills through specialized workshops and practical training',
  },
];

const fourPillars = [
  {
    icon: MessageSquare,
    text: 'Leadership & Communication',
    description:
      'Develop essential leadership skills, public speaking abilities, and effective communication techniques for personal and professional success.',
  },
  {
    icon: Award,
    text: 'Human Excellence',
    description:
      'Cultivate character, integrity, and excellence in all aspects of life through wisdom from timeless teachings and modern applications.',
  },
  {
    icon: Heart,
    text: 'Service Mindset',
    description:
      'Learn the importance of selfless service, community involvement, and making positive contributions to society.',
  },
  {
    icon: Briefcase,
    text: 'Career Exploration',
    description:
      'Explore various career paths, including entrepreneurship, develop professional skills, and gain insights into different industries and opportunities.',
  },
];

const specialWorkshops = [
  {
    icon: Shield,
    text: 'Self Defense',
    description: 'Learn practical self-defense techniques and build confidence in personal safety.',
  },
  {
    icon: Clock,
    text: 'Time Management',
    description: 'Master the art of time management and productivity for academic and personal success.',
  },
  {
    icon: Users,
    text: 'Leadership',
    description: 'Advanced leadership training with real-world applications and team-building exercises.',
  },
  {
    icon: Sun,
    text: 'Yoga',
    description: 'Physical and mental wellness through traditional yoga practices and mindfulness.',
  },
];

export default function HighlightsSection() {
  return (
    <section className="py-20 bg-primaryDark relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-10 right-10 w-64 h-64 rounded-full bg-primary/5"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-10 left-10 w-56 h-56 rounded-full bg-primary/5"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative max-w-7xl">
        {/* Header Section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-3 bg-primary/20 px-6 py-3 rounded-full mb-6"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Sparkles className="w-5 h-5 text-brightGold" />
            <span className="font-satoshi-medium text-white">Program Highlights</span>
          </motion.div>

          <motion.h2
            className="text-4xl md:text-6xl font-marcellus text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            What Makes Our
            <span className="block text-brightGold">Program Special</span>
          </motion.h2>

          <motion.p
            className="text-primaryLight font-satoshi-regular max-w-2xl mx-auto text-lg leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Discover the unique features that set our youth development program apart and create lasting impact
          </motion.p>
        </motion.div>

        {/* Program Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {programHighlights.map((highlight, index) => (
            <motion.div
              key={index}
              className="group relative h-full"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
            >
              <div className="relative bg-gradient-to-br from-white via-white to-cream-light rounded-2xl shadow-xl overflow-hidden group-hover:shadow-2xl transition-all duration-500 group-hover:scale-[1.03] group-hover:-translate-y-2 h-full flex flex-col">
                {/* Decorative corner accent */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-primary/20 to-transparent rounded-bl-full z-10" />

                {/* Image Section */}
                <div className="relative h-56 overflow-hidden flex-shrink-0">
                  <img
                    src={highlight.image}
                    alt={highlight.text}
                    width={400}
                    height={300}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

                  {/* Icon Badge */}
                  <div className="absolute top-4 left-4 z-20">
                    <motion.div
                      className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-lg border-2 border-white/30 backdrop-blur-sm"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <highlight.icon className="w-6 h-6 text-white" />
                    </motion.div>
                  </div>

                  {/* Title Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 z-20">
                    <h3 className="text-white font-marcellus text-lg leading-tight drop-shadow-lg mb-2">
                      {highlight.text}
                    </h3>
                    <div className="w-12 h-0.5 bg-brightGold rounded-full" />
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 relative flex-grow flex flex-col">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-50" />
                  <div className="relative z-10 flex-grow">
                    <p className="text-primary-text font-satoshi-regular text-sm leading-relaxed">
                      {highlight.description}
                    </p>
                  </div>
                </div>

                {/* Hover glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* 4 Pillars Section */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-3 bg-primary/20 px-6 py-3 rounded-full mb-6"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Award className="w-5 h-5 text-brightGold" />
            <span className="font-satoshi-medium text-white">Core Foundation</span>
          </motion.div>

          <motion.h2
            className="text-3xl md:text-5xl font-marcellus text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            4 Pillars for
            <span className="block text-brightGold">Holistic Development</span>
          </motion.h2>

          <motion.p
            className="text-primaryLight font-satoshi-regular max-w-2xl mx-auto text-base leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Our comprehensive program is built on four essential pillars that ensure complete development
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {fourPillars.map((pillar, index) => (
            <motion.div
              key={index}
              className="group relative h-full"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <div className="bg-white/95 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105 group-hover:-translate-y-1 h-full flex flex-col">
                <div className="flex flex-col items-center text-center flex-grow">
                  <motion.div
                    className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center mb-4 shadow-md flex-shrink-0"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <pillar.icon className="w-7 h-7 text-white" />
                  </motion.div>

                  <h3 className="text-lg font-marcellus text-heading mb-3 leading-tight">{pillar.text}</h3>
                  <p className="text-primary-text font-satoshi-regular text-sm leading-relaxed flex-grow">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Special Workshops Section */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-3 bg-primary/20 px-6 py-3 rounded-full mb-6"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Zap className="w-5 h-5 text-brightGold" />
            <span className="font-satoshi-medium text-white">Additional Skills</span>
          </motion.div>

          <motion.h2
            className="text-3xl md:text-5xl font-marcellus text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Special
            <span className="block text-brightGold">Workshops</span>
          </motion.h2>

          <motion.p
            className="text-primaryLight font-satoshi-regular max-w-2xl mx-auto text-base leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Enhance your skills with our specialized workshops designed for practical learning
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialWorkshops.map((workshop, index) => (
            <motion.div
              key={index}
              className="group relative h-full"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <div className="bg-white/95 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105 group-hover:-translate-y-1 h-full flex flex-col">
                <div className="flex flex-col items-center text-center flex-grow">
                  <motion.div
                    className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-3 shadow-md flex-shrink-0"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <workshop.icon className="w-6 h-6 text-white" />
                  </motion.div>

                  <h3 className="text-base font-marcellus text-heading mb-2 leading-tight">{workshop.text}</h3>
                  <p className="text-primary-text font-satoshi-regular text-sm leading-relaxed flex-grow">
                    {workshop.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
