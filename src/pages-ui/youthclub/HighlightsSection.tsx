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

// Get the base image URL from environment variable, fallback to empty string for local development
const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_IMAGE_URL || '';

const programHighlights = [
  {
    icon: Award,
    text: '4 Pillars for Holistic Development',
    image: `${IMAGE_BASE_URL}/youthclub/holistic-development.webp`,
    description: 'Comprehensive development through leadership, excellence, service, and career exploration',
    iconBg: 'bg-primary',
  },
  {
    icon: BookOpen,
    text: 'Wisdom from Swami Mukundananda Ji',
    image: `${IMAGE_BASE_URL}/youthclub/swamiji-wisdom.webp`,
    description: 'Learn from the profound teachings and spiritual wisdom of our revered spiritual leader',
    iconBg: 'bg-primary',
  },
  {
    icon: Mic,
    text: 'Expert Speakers',
    image: `${IMAGE_BASE_URL}/youthclub/expert-speakers.webp`,
    description: 'Interactive sessions with industry professionals and spiritual mentors',
    iconBg: 'bg-primary',
  },
  {
    icon: Target,
    text: 'Capstone Project',
    image: `${IMAGE_BASE_URL}/youthclub/capstone.webp`,
    description: 'Apply your learning through meaningful real-world projects',
    iconBg: 'bg-primary',
  },
  {
    icon: HandHeart,
    text: 'Community Service Opportunities',
    image: `${IMAGE_BASE_URL}/youthclub/community-service.webp`,
    description: 'Make a positive impact through various community service initiatives',
    iconBg: 'bg-primary',
  },
  {
    icon: Zap,
    text: 'Special Workshops',
    image: `${IMAGE_BASE_URL}/youthclub/workshop.jpg`,
    description: 'Enhance skills through specialized workshops and practical training',
    iconBg: 'bg-primary',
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
      'Cultivate character, integrity, and excellence in all aspects of life through wisdom from ancient teachings and modern applications.',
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
      'Explore various career paths, develop professional skills, and gain insights into different industries and opportunities.',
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
      {/* Subtle background elements */}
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

      <div className="container mx-auto px-4 relative">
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
            <Sparkles className="w-5 h-5 text-gold" />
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
            <span className="block text-gold">Program Special</span>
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-20 max-w-6xl mx-auto">
          {programHighlights.map((highlight, index) => (
            <motion.div
              key={index}
              className="group relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
            >
              {/* Card Container */}
              <div className="relative bg-white/95 rounded-xl shadow-lg overflow-hidden group-hover:shadow-xl transition-all duration-300 group-hover:scale-[1.02] group-hover:-translate-y-1">
                {/* Image Section */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={highlight.image}
                    alt={highlight.text}
                    width={400}
                    height={300}
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Enhanced filter overlay for better readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />

                  {/* Icon Badge */}
                  <div className="absolute top-3 left-3">
                    <div
                      className={`w-10 h-10 ${highlight.iconBg} rounded-lg flex items-center justify-center shadow-lg`}
                    >
                      <highlight.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  {/* Title Overlay */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="text-white font-marcellus text-base leading-tight drop-shadow-lg">
                      {highlight.text}
                    </h3>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-4">
                  <p className="text-primary-text font-satoshi-regular text-sm leading-relaxed">
                    {highlight.description}
                  </p>
                </div>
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
            <Award className="w-5 h-5 text-gold" />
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
            <span className="block text-gold">Holistic Development</span>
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
              className="group relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <div className="bg-white/95 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105 group-hover:-translate-y-1">
                <div className="flex flex-col items-center text-center">
                  <motion.div
                    className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center mb-4 shadow-md"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <pillar.icon className="w-7 h-7 text-white" />
                  </motion.div>

                  <h3 className="text-lg font-marcellus text-heading mb-3 leading-tight">{pillar.text}</h3>

                  <p className="text-primary-text font-satoshi-regular text-sm leading-relaxed">{pillar.description}</p>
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
            <Zap className="w-5 h-5 text-gold" />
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
            <span className="block text-gold">Workshops</span>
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
              className="group relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <div className="bg-white/95 p-5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105 group-hover:-translate-y-1">
                <div className="flex flex-col items-center text-center">
                  <motion.div
                    className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-3 shadow-md"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <workshop.icon className="w-6 h-6 text-white" />
                  </motion.div>

                  <h3 className="text-base font-marcellus text-heading mb-2 leading-tight">{workshop.text}</h3>

                  <p className="text-primary-text font-satoshi-regular text-sm leading-relaxed">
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
