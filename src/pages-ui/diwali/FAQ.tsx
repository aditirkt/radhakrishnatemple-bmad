'use client';
import React, { useState } from 'react';

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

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
        'The main Diwali Mahotsav runs from October 17-21, 2025, with special events including 24-Hour Akhand Ramayan Paath on October 11 and Govardhan Pooja and Annakut on October 26. Each day features unique activities, poojas, and cultural programs.',
    },
    {
      question: 'Do I need to register to attend Diwali Mahotsav?',
      answer:
        'General attendance is free and open to all. However, registration is recommended for special activities, priority seating, and to receive updates about the celebration. Registration also helps us plan better for the community.',
    },
    {
      question: "What are the special highlights of this year's celebration?",
      answer:
        "This year features 11,111 diya lighting, daily fireworks displays, Govardhan Pooja (first time during Diwali), cultural performances including Ram Leela, food festival with authentic Indian delicacies, vendor booths, and special children's activities.",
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
        "We welcome volunteers for various seva opportunities including decoration, food preparation, event coordination, children's activities, and cleanup. You can also sponsor specific aspects like fireworks, cultural programs, or Annakut offerings.",
    },
    {
      question: 'Will there be food available during the celebration?',
      answer:
        "Yes! We're hosting a food festival with authentic Indian delicacies and a variety of cuisines. Traditional vegetarian meals will be served, and there will be vendor booths offering various food options.",
    },
  ];

  return (
    <section className="py-16 bg-primaryLight">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-marcellus text-heading text-center mb-12">
          Frequently Asked Questions
        </h2>

        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <div key={index} className="mb-4">
              <button
                className="w-full text-left bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
                onClick={() => toggleAccordion(index)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-marcellus text-heading pr-4">{faq.question}</h3>
                  <div className="flex-shrink-0">
                    <svg
                      className={`w-5 h-5 text-primary transition-transform duration-300 ${
                        activeIndex === index ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  activeIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="bg-white rounded-b-lg px-6 pb-6 shadow-md">
                  <p className="text-primary-text font-satoshi-regular leading-relaxed pt-4">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-primary-text font-satoshi-regular mb-6">
            Still have questions? We&apos;re here to help!
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6">
            <a
              href="tel:5551234567"
              className="bg-primary text-white px-6 py-3 rounded-md font-marcellus hover:bg-opacity-80 transition duration-300"
            >
              Call Us: (555) 123-4567
            </a>
            <a
              href="mailto:diwali@radhakrishnatemple.net"
              className="bg-gold text-white px-6 py-3 rounded-md font-marcellus hover:bg-opacity-80 transition duration-300"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
