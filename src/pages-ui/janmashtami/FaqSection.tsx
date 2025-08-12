'use client';

import React, { useState } from 'react';

const faqs = [
  {
    question: 'What is Janmashtami?',
    answer:
      'Janmashtami is the celebration of the birth of Lord Krishna, observed with devotional singing, dancing, and festivities.',
  },
  {
    question: 'When is Janmashtami celebrated at the Radha Krishna Temple of Dallas?',
    answer:
      'Janmashtami at the Radha Krishna Temple of Dallas is observed as a multi‑day Mahotsav featuring cultural programs, devotional events, and midnight aarti. Recent and upcoming dates include: Janmashtami Mahotsav 2025: August 14–17, 2025, including midnight celebration on August 16–17, plus Dahi Handi on Sunday, August 17',
  },
  {
    question: 'Where can I park at the Radha Krishna Temple during Janmashtami celebrations?',
    answer:
      'Due to the large gathering expected for Janmashtami Mahotsav, parking at the temple may be limited. Attendees may need to park in designated areas across the street from the temple. It is recommended to arrive early to secure parking and settle in comfortably for the celebrations. Volunteers will be available to guide you to the appropriate parking spots.',
  },
  {
    question: 'What special events take place during the Janmashtami celebrations at Radha Krishna Temple?',
    answer:
      "The temple hosts a variety of spiritually enriching events such as Krishna Janmotsav, Bhagavad Gita chanting, cultural dance and drama by children and youth, Dahi Handi, Radha Krishna Jhulan, and devotional singing leading up to the midnight celebration of Lord Krishna's birth.",
  },
  {
    question: 'Is there any dress code or cultural attire recommended for attending the Janmashtami event?',
    answer:
      'While there is no mandatory dress code, traditional Indian attire is encouraged to honor the cultural and spiritual essence of Janmashtami. Many attendees wear colorful festive clothes, especially children who enjoy dressing up as Radha or Krishna.',
  },
  {
    question: 'Are there any volunteer opportunities during the Janmashtami festival?',
    answer:
      'Yes, Radha Krishna Temple offers several seva (volunteer) opportunities during Janmashtami for individuals and families. Volunteers can help with decorations, food service, event coordination, parking, and crowd management, gaining spiritual merit through selfless service. Sign-up at: https://www.radhakrishnatemple.net/volunteer',
  },
  {
    question: 'Can I make a donation for Janmashtami celebrations?',
    answer:
      'Absolutely. Devotees can sponsor various parts of the celebration such as the Krishna Abhishek, Jhulan, aarti, prasadam, or cultural programs. For donations visit: https://www.radhakrishnatemple.net/janmashtami/#sevas',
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
                      <p className="text-gray-700">
                        {faq.answer.split(' ').map((word, wordIndex) => {
                          if (word.startsWith('http')) {
                            return (
                              <a
                                key={wordIndex}
                                href={word}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-brightGold hover:text-primary underline"
                              >
                                {word}
                              </a>
                            );
                          }
                          return word + ' ';
                        })}
                      </p>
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
