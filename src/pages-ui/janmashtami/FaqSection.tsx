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
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-whiteBeige p-8">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row">
          {/* Left side - FAQs heading */}
          <div className="w-full md:w-1/3 mb-8 md:mb-0">
            <h2 className="text-5xl md:text-6xl font-bold font-marcellus text-brightGold">FAQs</h2>
            <p className="text-xl md:text-2xl text-gray-600 mt-2">Janmashtami Celebration</p>
          </div>

          {/* Right side - Accordion */}
          <div className="w-full md:w-2/3">
            {faqs.map((faq, index) => (
              <div key={index} className="mb-6">
                <div className="bg-white rounded-3xl shadow-md p-8">
                  <button onClick={() => toggleAccordion(index)} className="flex items-start w-full text-left">
                    <div className="mr-4 mt-1 bg-whiteBeige rounded-full p-1">
                      <svg
                        className="w-6 h-6 text-brightGold"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d={activeIndex === index ? 'M20 12H4' : 'M12 4v16m8-8H4'}
                        />
                      </svg>
                    </div>
                    <h3 className="text-xl md:text-3xl font-bold font-marcellus text-primary">{faq.question}</h3>
                  </button>

                  {activeIndex === index && (
                    <div className="mt-4 pl-10">
                      <p className="text-gray-700">{faq.answer}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
