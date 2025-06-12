import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'What is the RKT Toastmasters Junior Gavel Club?',
      answer:
        'It is a youth public speaking and leadership program affiliated with Toastmasters International, designed for children and teens to develop communication and leadership skills in a supportive environment.',
    },
    {
      question: 'Who can join the Junior Gavel Club?',
      answer:
        'The program is open to all children and teens who want to improve their public speaking, critical thinking, and leadership skills. No prior experience is required for beginners.',
    },
    {
      question: 'How are the classes structured?',
      answer:
        'Classes are divided by skill level (Beginner, Intermediate, Advanced) and follow a progressive curriculum. Each session includes prepared speeches, impromptu speaking, and constructive feedback.',
    },
    {
      question: 'What is the schedule for the 2025-26 academic year?',
      answer:
        'There are 2 Beginners classes, 1 Intermediate, and 1 Advanced. Each class meets twice a month on Saturdays. See the schedule section for details.',
    },
    {
      question: 'How do I register my child?',
      answer: 'Registration is available online through the RKT website. For questions, email classes@jkyog.org.',
    },
    {
      question: 'Is there a refund policy?',
      answer: 'The fee is non-refundable. Please ensure you enroll in the appropriate class for your child.',
    },
  ];

  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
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
                src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/toastmasters/faq.webp`}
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
