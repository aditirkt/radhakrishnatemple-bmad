import { motion } from 'framer-motion';
import { ArrowRight, GraduationCap, Users, Mic, Star, ChevronRight } from 'lucide-react';

const levels = [
  {
    title: 'Level 1: Foundations',
    subtitle: 'Beginner',
    description: 'Perfect for new speakers and shy communicators',
    icon: GraduationCap,
    focusAreas: [
      'Deliver your first icebreaker speech',
      'Learn to overcome stage fright',
      'Make confident eye contact',
      'Understand basic speech structure',
    ],
    eligibility: 'No prior experience required',
    goal: 'Build confidence and comfort in front of an audience',
  },
  {
    title: 'Level 2: Emerging Communicators',
    subtitle: 'Intermediate',
    description: 'Perfect for students ready to organize and present ideas',
    icon: Users,
    focusAreas: [
      'Learn to structure a compelling speech',
      'Use voice and body language effectively',
      'Introduction to peer evaluations',
      'Practice with simple impromptu speaking',
    ],
    eligibility:
      'Must have completed Level 1 (Foundations) in the RKT Toastmasters Junior Gavel Club or an equivalent foundational course',
    goal: 'Begin crafting speeches with clarity and expression',
  },
  {
    title: 'Level 3: Confident Speakers',
    subtitle: 'Advanced',
    description: 'Perfect for confident speakers ready to refine and shine',
    icon: Mic,
    focusAreas: [
      'Master narrative and thematic speeches',
      'Develop advanced storytelling techniques',
      'Strengthen vocal projection and pacing',
      'Refine stage presence and body language',
      'Explore varied speech formats',
      'Give and receive peer evaluations',
      'Present speeches of 3+ minutes with polish and power',
    ],
    eligibility:
      'Must have completed 1 year of the Advanced Middle School or 1 year of the Advanced High School Batch in the RKT Toastmasters Junior Gavel Club',
    goal: 'Become a dynamic, audience-ready communicator',
  },
];

export default function LevelsSection() {
  return (
    <section className="py-24 bg-primaryLight relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <Star className="w-5 h-5 text-primary" />
            <span className="font-satoshi-medium text-primary">Skill Progression</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-marcellus text-heading mb-6">Levels for Academic Year 2025-26</h2>
          <p className="text-primary-text font-satoshi-regular max-w-2xl mx-auto text-lg mb-4">
            Our public speaking program is designed as a progressive journey. Each level builds on the skills from the
            previous, turning timid talkers into confident communicators.
          </p>
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-2 text-primary-text font-satoshi-regular">
              <span className="text-primary font-satoshi-medium">4-Level Progression:</span>
              <span>Novice → Emerging → Competent → Proficient</span>
            </div>
            <p className="text-lg text-primaryDark">There are 2 Beginners classes, 1 Intermediate, and 1 Advanced</p>
          </div>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {levels.map((level, index) => (
              <motion.div
                key={index}
                className="group relative bg-white rounded-[30px] p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <div className="absolute top-0 left-0 w-full h-2 bg-primary rounded-t-[30px] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <level.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-marcellus text-heading group-hover:text-primary transition-colors duration-300">
                      {level.title}
                    </h3>
                    <p className="text-sm font-satoshi-medium text-primary">{level.subtitle}</p>
                  </div>
                </div>

                <p className="text-primary-text font-satoshi-regular mb-6">{level.description}</p>

                <div className="space-y-6">
                  <div>
                    <h4 className="font-satoshi-medium text-primary mb-3">Key Focus Areas:</h4>
                    <ul className="space-y-3">
                      {level.focusAreas.map((area, areaIndex) => (
                        <motion.li
                          key={areaIndex}
                          className="group/item flex items-start gap-3 text-primary-text font-satoshi-regular hover:text-primary transition-colors duration-300"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: areaIndex * 0.1 }}
                        >
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-primary group-hover/item:scale-150 transition-transform duration-300" />
                            <ChevronRight className="w-4 h-4 text-primary opacity-0 group-hover/item:opacity-100 transition-opacity duration-300" />
                          </div>
                          <span className="group-hover/item:translate-x-1 transition-transform duration-300">
                            {area}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-gray-100">
                    <div className="mb-3">
                      <h4 className="font-satoshi-medium text-primary mb-1">Eligibility:</h4>
                      <p className="text-primary-text font-satoshi-regular text-sm group-hover:text-primary transition-colors duration-300">
                        {level.eligibility}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-satoshi-medium text-primary mb-1">Goal:</h4>
                      <p className="text-primary-text font-satoshi-regular text-sm group-hover:text-primary transition-colors duration-300">
                        {level.goal}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowRight className="w-6 h-6 text-primary" />
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-primary-text font-satoshi-regular text-lg">
              By the end of the program, your child won&apos;t just be a better speaker, but a stronger thinker,
              listener, and leader.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
