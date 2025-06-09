import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'What is the age requirement for Bal Mukund classes?',
      answer: 'The program is designed for children between the ages of 5-15 years.',
    },
    {
      question: 'What is included in the registration fee?',
      answer: 'The registration fee includes Balmukund bag, t-shirt, folder, pencil pouch, printed material etc.',
    },
    {
      question: 'What are the class timings?',
      answer:
        'Classes are held every Saturday from 10:00 AM - 12:00 PM and Sunday with two sessions: Session 1 from 9:00 AM to 10:45 AM and Session 2 from 11:00 AM to 1:00 PM. You can choose your preferred session during registration.',
    },

    {
      question: 'Can I transfer to a different batch?',
      answer:
        'Yes, you can change during re-enrollment (May to July). There are 3 batches open for registration during that time and you may choose any class that better suits your schedule. All three classes are aligned to the BalMukund vision and have the same objectives. Each batch is ~ 2 hours long on:\n• Saturday 10:00 AM - 12:00 PM\n• Sunday 9:00 - 10:45 AM\n• Sunday 11:00-1:00 PM\n\nOnce the student joins a batch, we do not encourage a change to avoid disruption for the program and to ensure continuity for the student.',
    },
    {
      question: 'How does a student get promoted to the next class?',
      answer:
        "We monitor students' attendance, engagement, participation in class, shloka recitation, knowledge of the vedic knowledge, and general attitude to learning. We recognize such students at the end of the year during Varshik Utsav. We also hold parent conferences to share student's progress if requested.",
    },
    {
      question: 'Is the Registration fee refundable?',
      answer:
        'The registration fee is not refundable. Parents are encouraged to attend the orientation session to understand the program details, talk to the instructors before enrolling, or take a trial class. However, if unavoidable reasons arise, such as moving, or schedule conflicts, please contact our enrollment coordinator for options.',
    },
    {
      question: 'Is there any discount if a child enrolls in multiple paid classes in the temple?',
      answer: (
        <div>
          <p>
            If the student is enrolled in any other RKT Youth class, a discount code of $50 can be applied for Hindi
            Class during registration. Submit your questions here:
          </p>
          <a
            href="https://www.radhakrishnatemple.net/balmukund-questions"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80 transition-colors"
          >
            Balmukund Questions Form
          </a>
        </div>
      ),
    },
  ];

  return (
    <section className="py-24 bg-primaryLight relative overflow-hidden">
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
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            {/* Left Image */}
            <motion.div
              className="w-full lg:w-1/3 relative h-[400px] lg:h-[600px] rounded-[50px] overflow-hidden"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/balmukund/FAQ.jpeg`}
                alt="Bal Mukund Students"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </motion.div>

            {/* FAQ Accordion */}
            <div className="w-full lg:w-2/3">
              <motion.h2
                className="text-4xl md:text-5xl font-marcellus text-heading mb-12"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                Frequently Asked Questions
              </motion.h2>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="border border-dashed border-primary/10 rounded-[30px] overflow-hidden bg-white"
                  >
                    <button
                      onClick={() => setOpenIndex(openIndex === index ? null : index)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-primary/5 transition-colors duration-300"
                    >
                      <h3 className="text-xl font-marcellus text-heading pr-4">{faq.question}</h3>
                      <motion.div animate={{ rotate: openIndex === index ? 180 : 0 }} transition={{ duration: 0.3 }}>
                        <ChevronDown className="w-6 h-6 text-primary flex-shrink-0" />
                      </motion.div>
                    </button>
                    <AnimatePresence>
                      {openIndex === index && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 py-4 text-primary-text font-satoshi-regular">{faq.answer}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
