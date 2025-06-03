import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const notes = [
  {
    text: 'A renewal discount of $25 is available for old students if they register for the program and pay in full by June 10th, 2024.',
    isHighlighted: false,
  },
  {
    text: 'If you are enrolling more than one child, you are eligible for a sibling discount of $25. Please ',
    link: {
      text: 'submit it here',
      href: 'https://www.radhakrishnatemple.net/balmukund-questions',
    },
    textAfter: ' to receive the voucher code. Eligible only when you register both kids in the same order/enrollment.',
    isHighlighted: false,
  },
  {
    text: 'RECOMMENDED for at least one parent to be present in the temple campus at all times, they will have the opportunity to volunteer in Balmukund classes/Canteen/Prayer hall/Adult classes or absorb themselves in the Satsang. ',
    highlightText: 'Suggest that families volunteer 20 hours/year.',
    isHighlighted: true,
  },
  {
    text: 'Every class has a limited number of enrollments. Once the maximum number of kids in a class are enrolled, the enrollment for that class will be closed. The child will be placed on a waiting list',
    isHighlighted: false,
  },
];

export default function NotesSection() {
  return (
    <section className="py-24 bg-primaryDark relative overflow-hidden">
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
          <h2 className="text-4xl md:text-5xl font-marcellus text-white mb-6">Program Notes</h2>
          <p className="text-primaryLight font-satoshi-regular max-w-2xl mx-auto text-lg">
            Please review these important points about the Bal Mukund program
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {notes.map((note, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group p-6 rounded-[30px] border transition-all duration-300 ${
                  note.isHighlighted
                    ? 'bg-primary border-primary/30 hover:border-primary/40 hover:shadow-lg'
                    : 'bg-white border-primary/10 hover:border-primary/20 hover:shadow-lg'
                }`}
              >
                <p
                  className={`text-black font-satoshi-regular leading-relaxed ${
                    note.isHighlighted ? 'text-white' : ''
                  }`}
                >
                  {note.text}
                  {note.link && (
                    <>
                      <Link
                        href={note.link.href}
                        className="text-primary hover:underline font-satoshi-medium"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {note.link.text}
                      </Link>
                      {note.textAfter}
                    </>
                  )}
                  {note.highlightText && (
                    <span className="font-satoshi-medium text-black block mt-2">{note.highlightText}</span>
                  )}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
