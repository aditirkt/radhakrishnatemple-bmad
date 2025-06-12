import { Mic, Users, Brain, Star, Target, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const highlights = [
  {
    icon: Mic,
    title: 'Overcome Stage Fright',
    description: 'Build self-confidence and learn to speak with poise in any situation',
  },
  {
    icon: Users,
    title: 'Peer Learning',
    description: 'Learn from and support fellow students in a collaborative environment',
  },
  {
    icon: Brain,
    title: 'Critical Thinking',
    description: 'Develop the ability to think quickly and respond effectively',
  },
  {
    icon: Star,
    title: 'Leadership Skills',
    description: 'Learn to lead meetings and mentor younger speakers',
  },
  {
    icon: Target,
    title: 'Structured Progress',
    description: 'Follow a clear progression from novice to proficient speaker',
  },
  {
    icon: Award,
    title: 'Professional Growth',
    description: 'Develop skills that will benefit you throughout your academic and professional life',
  },
];

export default function HighlightsSection() {
  return (
    <section className="py-24 bg-primaryDark relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-marcellus text-white mb-4 drop-shadow-lg">
            What Will Students Learn in This RKT Toastmasters Club?
          </h2>
          <p className="text-lg text-primaryLight font-satoshi-regular max-w-2xl mx-auto mb-6">
            We offer a safe, fun, and structured environment where middle and high school students (Grades 6 to 12)
            learn to speak with confidence and leadership skills
          </p>
        </motion.div>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {highlights.map((item, idx) => (
              <motion.div
                key={item.title}
                className="group bg-gradient-to-br from-primary/10 to-primaryDark rounded-3xl p-8 flex flex-col items-center text-center shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 relative overflow-hidden border border-primary/20"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ scale: 1.04 }}
              >
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center bg-primary/20 group-hover:bg-primary transition-colors duration-300 shadow-lg">
                    <item.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300 drop-shadow" />
                  </div>
                  <div className="absolute -inset-2 rounded-full bg-primary/20 opacity-0 group-hover:opacity-60 blur-lg transition-opacity duration-500" />
                </div>
                <h3 className="text-xl font-satoshi-bold text-white mb-2 group-hover:text-primary transition-colors duration-300 drop-shadow">
                  {item.title}
                </h3>
                <p className="text-primaryLight font-satoshi-regular text-base group-hover:text-white transition-colors duration-300">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
