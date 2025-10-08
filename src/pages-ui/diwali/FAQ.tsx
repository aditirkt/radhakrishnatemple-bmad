'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs = [
    {
      question: 'What is Diwali Mahotsav at Radha Krishna Temple?',
      answer:
        "Diwali Mahotsav is our grand celebration of the Festival of Lights, featuring traditional poojas, cultural programs, 11,111 diya lighting, fireworks displays, and community festivities. It's a unique blend of spirituality, culture, and community celebration that brings together families from all backgrounds.",
    },
    {
      question: 'When is the Diwali Mahotsav celebration?',
      answer:
        'The main Diwali Mahotsav runs from October 17-21, 2025, with special events including 24-Hour Akhand Ramayan Paath on October 11 and Govardhan Pooja on October 26. Each day features unique activities, poojas, and cultural programs.',
    },
    {
      question: 'Do I need to register to attend Diwali Mahotsav?',
      answer:
        'General attendance is free and open to all. However, registration is recommended for special activities, priority seating, and to receive updates about the celebration. Registration also helps us plan better for the community.',
    },
    {
      question: "What are the special highlights of this year's celebration?",
      answer:
        "This year features 11,111 diya lighting, fireworks displays (Oct 17-20), Govardhan Pooja, cultural performances including Ram Leela, food festival with authentic Indian delicacies, vendor booths, and special children's activities.",
    },
    {
      question: 'How can I participate in the 11,111 Diya Lighting?',
      answer:
        "You can sponsor a diya for $5 each, and we'll light it during the special ceremony. You can also participate by lighting diyas in person during the ceremony. All sponsored diyas will be lit with your name or intention.",
    },
    {
      question: 'What should I wear to the Diwali celebration?',
      answer:
        "Traditional Indian attire is encouraged but not required. Please dress modestly and comfortably as you'll be participating in poojas and cultural activities. Avoid revealing clothing and consider the weather for outdoor activities.",
    },
    {
      question: 'Is parking available at the temple?',
      answer:
        'Yes, free parking is available on temple grounds. We also have overflow parking arrangements for busy days. Registered attendees will receive priority parking information.',
    },
    {
      question: 'Can children participate in all activities?',
      answer:
        "Yes! We have special children's workshops, arts and crafts, face painting, games, and cultural performances designed for kids. There's also a dedicated children's area with supervised activities.",
    },
    {
      question: 'How can I volunteer or contribute to the celebration?',
      answer:
        "We welcome volunteers for various seva opportunities including decoration, food preparation, event coordination, children's activities, and cleanup. You can also sponsor specific aspects like fireworks, cultural programs, or Govardhan Pooja offerings.",
    },
    {
      question: 'Will there be food available during the celebration?',
      answer:
        "Yes! We're hosting a food festival with authentic Indian delicacies and a variety of cuisines. Traditional vegetarian meals will be served, and there will be vendor booths offering various food options.",
    },
  ];

  return (
    <section className="py-24 bg-primaryLight">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-marcellus text-heading mb-4">Frequently Asked Questions</h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-primary to-gold mx-auto mb-6"></div>
          <p className="text-lg text-primary-text max-w-2xl mx-auto">
            Find answers to common questions about Diwali Mahotsav 2025
          </p>
        </motion.div>

        {/* FAQ Grid */}
        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="mb-4"
            >
              <motion.button
                className="w-full text-left bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-sm hover:shadow-md border border-white/50 transition-all duration-300 group"
                onClick={() => toggleAccordion(index)}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-satoshi-medium text-heading pr-4 group-hover:text-primary transition-colors duration-300">
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0">
                    <motion.div
                      animate={{ rotate: activeIndex === index ? 45 : 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="w-8 h-8 rounded-full bg-gradient-to-r from-primary/10 to-gold/10 flex items-center justify-center group-hover:from-primary/20 group-hover:to-gold/20 transition-all duration-300"
                    >
                      {activeIndex === index ? (
                        <Minus className="w-4 h-4 text-primary" />
                      ) : (
                        <Plus className="w-4 h-4 text-primary" />
                      )}
                    </motion.div>
                  </div>
                </div>
              </motion.button>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <motion.div
                      initial={{ y: -10 }}
                      animate={{ y: 0 }}
                      exit={{ y: -10 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                      className="bg-white/60 backdrop-blur-sm rounded-b-2xl px-6 pb-6 border-l-4 border-primary/20"
                    >
                      <p className="text-primary-text font-satoshi-regular leading-relaxed pt-4">{faq.answer}</p>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto border border-white/50">
            <h3 className="text-xl font-marcellus text-heading mb-3">Still have questions?</h3>
            <p className="text-primary-text mb-6">Contact us for more information about Diwali Mahotsav 2025</p>
            <a
              href="mailto:info@radhakrishnatemple.net"
              className="inline-flex items-center bg-gradient-to-r from-primary to-gold text-white px-6 py-3 rounded-lg font-satoshi-medium hover:shadow-lg transition-all duration-300"
            >
              Contact Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
