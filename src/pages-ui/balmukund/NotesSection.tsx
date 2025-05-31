import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const notes = [
  'A renewal discount of $25 is available for old students if they register for the program and pay in full by June 10th, 2024.',
  'If you are enrolling more than one child, you are eligible for a sibling discount of $25. Please submit it here to receive the voucher code. Eligible only when you register both kids in the same order/enrollment.',
  'RECOMMENDED for at least one parent to be present in the temple campus at all times, they will have the opportunity to volunteer in Balmukund classes/Canteen/Prayer hall/Adult classes or absorb themselves in the Satsang.',
  'Every class has a limited number of enrollments. Once the maximum number of kids in a class are enrolled, the enrollment for that class will be closed. The child will be placed on a waiting list',
];

export default function NotesSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-primaryLight to-milky relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 right-20 w-40 h-40 rounded-full bg-primary/5"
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
          className="absolute bottom-1/4 left-20 w-32 h-32 rounded-full bg-gold/5"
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
            <span className="font-satoshi-medium text-primary">Important Information</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-marcellus text-heading mb-6">Program Notes</h2>
          <p className="text-primary-text font-satoshi-regular max-w-2xl mx-auto text-lg">
            Please review these important points about the Bal Mukund program
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="space-y-6">
            {notes.map((note, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white p-6 rounded-[30px] border border-primary/10 hover:border-primary/20 hover:shadow-lg transition-all duration-300"
              >
                <p className="text-primary-text font-satoshi-regular leading-relaxed">{note}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
