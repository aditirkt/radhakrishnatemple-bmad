'use client';
import React, { useState } from 'react';

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs = [
    {
      question: 'What is Life Transformation Program (LTP)?',
      answer:
        "The JKYog Life Transformation Program is a holistic event designed to inspire and guide individuals on their path to personal growth, spirituality, and well-being. Led by the renowned spiritual leader Swami Mukundananda, this program offers a unique blend of practical wisdom, yoga, and meditation techniques aimed at transforming your life. It's scheduled to take place at the Radha Krishna Temple of Dallas from August 3rd to August 9th.",
    },
    {
      question: 'Is there any age limit for participating in Life Transformation Program?',
      answer:
        'People of all ages and all mobility levels are welcome to attend LTP. People from 7 years to 80+ years have attended these programs and have derived benefits from the techniques taught in this program.',
    },
    {
      question: 'Do I need to pay any fee to attend Life Transformation Program?',
      answer:
        'No. LTP programs are completely free for everyone and hence there is no fee involved. Donations are welcome and can be paid online or by cash/Check (addressed to JKYog or credit card at the venue)',
    },
    {
      question: 'Do you need to register for LTP?',
      answer:
        'Yes. Registration is mandated for this program. You can register online OR you can register on the spot at the event. We recommend registering online to avoid long lines at the venue. This will also help the organizers plan the logistics effectively.',
    },
    {
      question: 'How long does LTP go for?',
      answer:
        'LTP is mostly a week long program (might vary in certain cities) and typically starts on a Saturday and ends on the subsequent Friday. The program spans for 3 hours every day except on Friday (last day) when it spans for 2 hrs.',
    },
  ];

  return (
    <section className="bg-whiteBeige p-8" id="faq">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row">
          {/* Left side - FAQs heading */}
          <div className="w-full md:w-1/3 mb-8 md:mb-0">
            <h2 className="text-5xl md:text-6xl font-bold font-marcellus text-brightGold">FAQs</h2>
            <p className="text-xl md:text-2xl text-gray-600 mt-2">Life Transformation Program</p>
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

export default FAQSection;
