import { BookOpen, Users, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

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
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0 },
};

export default function ClassesSection() {
  const classes = [
    {
      name: 'My Best Friend Krishna',
      years: 'Year 1 & Year 2',
      age: 'Ages 5-6 yrs',
      icon: <BookOpen className="w-8 h-8 text-primary" />,
    },
    {
      name: 'Ramayan',
      years: 'Year 1 & Year 2',
      age: 'Ages 7-8 yrs',
      icon: <BookOpen className="w-8 h-8 text-primary" />,
    },
    {
      name: '24 Avatars of Vishnu',
      years: 'Year 1 & Year 2',
      age: 'Ages 9-10 yrs',
      icon: <BookOpen className="w-8 h-8 text-primary" />,
    },
    {
      name: 'Mahabharat',
      years: 'Year 1 & Year 2',
      age: 'Ages 11-12 yrs',
      icon: <BookOpen className="w-8 h-8 text-primary" />,
    },
    {
      name: 'The Essence of Hinduism',
      years: 'Year 1',
      age: 'Age 13+ yrs',
      icon: <BookOpen className="w-8 h-8 text-primary" />,
    },
  ];

  return (
    <section className="py-16 bg-primaryLight">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl md:text-4xl font-marcellus text-heading text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Classes & Age Guidelines
        </motion.h2>
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="flex items-center justify-center gap-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.div
              className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Clock className="w-5 h-5 text-primary" />
              <span className="font-satoshi-medium text-primary-text">2 Year Program</span>
            </motion.div>
            <motion.div
              className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Users className="w-5 h-5 text-primary" />
              <span className="font-satoshi-medium text-primary-text">Ages 5-15</span>
            </motion.div>
          </motion.div>
          <motion.div
            className="grid md:grid-cols-2 gap-6"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {classes.map((classItem, index) => (
              <motion.div
                key={index}
                variants={item}
                className="bg-white p-6 rounded-xl border border-primary/10 hover:shadow-md transition-all duration-300"
                whileHover={{
                  scale: 1.02,
                  transition: { duration: 0.2 },
                }}
              >
                <div className="flex items-start gap-4">
                  <motion.div
                    className="w-12 h-12 bg-primaryLight rounded-full flex items-center justify-center flex-shrink-0"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    {classItem.icon}
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-marcellus text-heading mb-2">{classItem.name}</h3>
                    <p className="text-primary-text font-satoshi-regular">
                      {classItem.years}: {classItem.age}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
