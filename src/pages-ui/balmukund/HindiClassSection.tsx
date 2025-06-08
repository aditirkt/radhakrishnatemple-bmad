import { BookOpen, Clock, Users, GraduationCap, Calendar, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const levels = [
  {
    title: "Beginner's Hindi Class",
    description:
      'Kids will learn to read, speak and write Swar (vowels), Vyanjan (consonants), matras (vowel signs), Sankhya (numbers) from 1 through 50, colors in Hindi, days of the week, names of fruits, simple words and simple phrases.',
    highlights: [
      'Kids will learn to introduce themselves in Hindi',
      'Fun based activities like nursery rhymes',
      'Kids will be encouraged to speak in Hindi during the class',
      'Work books, coloring sheets and flash cards will be used to help them learn quickly',
    ],
    prerequisites: 'None. Students who have no previous knowledge of written or spoken Hindi can enroll in this class.',
    icon: <BookOpen className="w-6 h-6" />,
  },
  {
    title: 'Intermediate Hindi Class',
    description: 'Kids will learn to recognize, pronounce and write and speak in sentences.',
    highlights: [
      'Matras in Hindi',
      'Sankhya (numbers) up to 100',
      'Writing words',
      'Names of months',
      'Festival names',
      'Names of vegetables',
      'Names of household items',
      'Work books, coloring sheets and flash cards will be used to help them learn quickly',
    ],
    prerequisites: 'Students will need to pass the beginner-level tests.',
    icon: <GraduationCap className="w-6 h-6" />,
  },
  {
    title: 'Advanced Hindi Class',
    description:
      'Kids will learn to recognize, pronounce and write and speak fluently. This level is for students who are familiar with basic Hindi and have a basic knowledge of matra, with intermediate level knowledge of written and spoken Hindi. This means, the student is able to read sentences.',
    highlights: [
      'Reading short stories',
      'Writing words & sentences',
      'Speaking in Hindi fluently',
      'Counting up to 100 - 1000',
    ],
    prerequisites: 'Students will need to pass intermediate-level tests.',
    icon: <Users className="w-6 h-6" />,
  },
];

export default function HindiClassSection() {
  return (
    <section className="py-24 bg-white" id="hindi-class">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-marcellus text-heading mb-6">RKT Hindi Language Class</h2>
          <p className="text-primary-text font-satoshi-regular max-w-3xl mx-auto text-lg">
            Learn how to speak Hindi with our expert teachers! The Hindi language correlates with Hindu culture and
            practices and lets students get familiarized with the fundamentals of the Hindi language. Students will
            learn alphabets, matra and learn to speak the language.
          </p>
          <p className="text-primary-text font-satoshi-medium max-w-3xl mx-auto text-lg mt-4">
            Our goal is to link our students to the rich and diverse cultures of India by learning Hindi!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            className="relative h-[400px] rounded-[50px] overflow-hidden"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/balmukund/Hindi-min.jpg`}
              alt="Hindi Class at Radha Krishna Temple"
              className="object-cover w-full h-full"
            />
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 text-primary">
              <Clock className="w-6 h-6" />
              <div>
                <span className="font-satoshi-medium text-lg">Saturday 2:00 PM - 3:00 PM CST</span>
                <p className="text-primary-text text-sm mt-1">Sunday 2:00 PM - 3:00 PM CST</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-primary">
              <Calendar className="w-6 h-6" />
              <span className="font-satoshi-medium text-lg">Year long program from August, 2025 to May, 2026</span>
            </div>

            <div className="flex items-center gap-3 text-primary">
              <Calendar className="w-6 h-6" />
              <span className="font-satoshi-medium text-lg">Ages 6 and Up</span>
            </div>

            <div className="flex items-center gap-3 text-primary">
              <DollarSign className="w-6 h-6" />
              <div>
                <span className="font-satoshi-medium text-lg">Academic Year Fee: $200</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {levels.map((level, index) => (
            <motion.div
              key={index}
              className="bg-primaryLight p-6 rounded-[50px] border border-primary/10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4 text-primary">
                {level.icon}
              </div>
              <h3 className="text-xl font-marcellus text-heading mb-3">{level.title}</h3>
              <p className="text-primary-text font-satoshi-regular mb-4">{level.description}</p>

              <div className="space-y-3 mb-4">
                <h4 className="font-satoshi-medium text-primary">Highlights:</h4>
                <ul className="space-y-2">
                  {level.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span className="text-primary-text text-sm">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/50 p-3 rounded-[25px]">
                <p className="text-primary-text text-sm">
                  <span className="font-satoshi-medium">Prerequisites:</span> {level.prerequisites}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Link
            href="https://www.radhakrishnatemple.net/balmukund#Hindi"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-[50px] hover:bg-primary/90 transition-colors text-lg font-satoshi-medium"
          >
            Register Now
            <BookOpen className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
