import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'Can I transfer to a different class?',
      answer:
        'Yes, you can change during re-enrollment. There are 3 classes open for registration now and you may choose any class that better suits your schedule. All batches are aligned to the four pillars of RKT Youth Club and have the same objectives. Each class is conducted by the following instructors:\n\n• Saturday 2:30-4:00 PM: Madhan Thirukonda\n• Sunday 10:30-12:00 PM: Ajay Arora\n• Friday 6:30-8:00 PM: Srinivas Sripada\n\nOnce the student joins a class, we do not encourage a change to avoid disruption for the program and to ensure continuity for the student. Please feel free to call one of the above instructors if you have any questions.',
    },
    {
      question: "Will the next year's program be a repeat of the current one?",
      answer:
        "No. RKT Youth Club is a multi-year program designed to cater to your children's evolving needs, providing them with continuous growth and development opportunities. The curriculum is progressive and has enough variety that it won't be boring for students.\n\nNew students may join during enrollment windows, and they can continue with existing students. If a handful of topics must be repeated, that would be an opportunity to revise and apply in real life. The instructors focus on applying the concepts rather than pure theory, and the students tend to learn more when repetition occurs.",
    },
    {
      question: 'How is RKT Youth Club different from RKT Toastmasters?',
      answer:
        "Students benefit from attending RKT Youth Club and RKT Toastmasters Junior Gavel Club, depending on where they want to focus on development.\n\nRKT Youth Club is a holistic program for well-rounded development. Leadership and Communication are one of the four pillars. Students receive coaching on presentation skills and are able to make presentations. More information is available at https://www.radhakrishnatemple.net/youthclub.\n\nJunior Gavel Club follows the Toastmaster's structure and focuses on presentation skills at the core. More information is available at https://www.radhakrishnatemple.net/toastmasters-youth.\n\nWe have some students who join both sessions and enjoy learning from both. It all depends on the student's goal/interest and schedule.",
    },
    {
      question: "How do you measure student's success in the program?",
      answer:
        "We monitor students' attendance, engagement including presentations, participation in volunteering activities, and general attitude to learning. We recognize such students at the end of every term (Fall and Spring). We will also hold parent conferences to share student's progress.",
    },
    {
      question: 'Is the registration fee refundable?',
      answer:
        'The registration fee is not refundable. Parents are encouraged to attend the orientation session to understand the program details and talk to the instructors before enrolling. However, if unavoidable reasons arise, such as schedule conflicts, please contact our enrollment coordinator for options.',
    },
    {
      question: 'Will the children receive volunteering opportunities?',
      answer:
        'Yes! We offer a variety of volunteering opportunities; all coordinated under one roof, to inspire children to serve the community and grow through meaningful experiences.',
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
                src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/youthclub/youth-club-faq.JPG`}
                alt="RKT Youth Club FAQ"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </motion.div>

            {/* FAQ Content */}
            <motion.div
              className="w-full lg:w-2/3"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-center lg:text-left mb-12">
                <h2 className="text-4xl md:text-5xl font-marcellus text-heading mb-6">Frequently Asked Questions</h2>
                <p className="text-lg text-primary-text font-satoshi-regular">
                  Find answers to common questions about the RKT Youth Club program
                </p>
              </div>

              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <motion.div
                    key={index}
                    className="bg-white rounded-[25px] shadow-lg border border-primary/10 overflow-hidden"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <button
                      className="w-full p-6 text-left flex items-center justify-between hover:bg-primaryLight/50 transition-colors duration-300"
                      onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    >
                      <h3 className="text-lg font-marcellus text-heading pr-4">{faq.question}</h3>
                      <ChevronDown
                        className={`w-6 h-6 text-primary transition-transform duration-300 ${
                          openIndex === index ? 'rotate-180' : ''
                        }`}
                      />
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
                          <div className="px-6 pb-6">
                            <div className="text-primary-text font-satoshi-regular leading-relaxed whitespace-pre-line">
                              {faq.answer.split('\n').map((line, lineIndex) => {
                                // Check if line contains URLs and make them clickable
                                const urlRegex = /(https?:\/\/[^\s]+)/g;
                                const parts = line.split(urlRegex);

                                return (
                                  <div key={lineIndex}>
                                    {parts.map((part, partIndex) => {
                                      if (urlRegex.test(part)) {
                                        return (
                                          <a
                                            key={partIndex}
                                            href={part}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-primary hover:text-primary-dark underline transition-colors duration-300"
                                          >
                                            {part}
                                          </a>
                                        );
                                      }
                                      return part;
                                    })}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
