'use client';

import React, { useState } from 'react';

const faqs = [
  {
    question: 'What is Janmashtami?',
    answer:
      'Janmashtami is the celebration of the birth of Lord Krishna, observed with devotional singing, dancing, and festivities.',
  },
  {
    question: 'Is there a registration fee?',
    answer: 'Entry is free for all, but registration is required for certain activities and competitions.',
  },
  {
    question: 'How can I participate in the Fancy Dress competition?',
    answer: 'Register online using the Fancy Dress Registration link above.',
  },
  {
    question: 'Will the event be streamed online?',
    answer: 'Yes, the event will be broadcast live. See the Online Broadcast section for details.',
  },
];

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-16 bg-white50">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-marcellus text-primary text-center mb-10">FAQs</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-primary/10 rounded-2xl bg-white shadow">
              <button
                className="w-full px-6 py-4 text-left flex items-center justify-between font-marcellus text-lg text-primary focus:outline-none"
                onClick={() => toggle(idx)}
              >
                {faq.question}
                <span className="ml-4 text-primary">{openIndex === idx ? '-' : '+'}</span>
              </button>
              {openIndex === idx && (
                <div className="px-6 pb-4 text-primary font-satoshi-regular animate-fade-in">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
