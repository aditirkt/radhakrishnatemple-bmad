'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqData = [
    {
      question: 'What is Sanskriti?',
      answer:
        "Sanskriti is a cultural extravaganza by JK-Yog's Bal Mukund and Youth Club. This is a great platform for youth of different age groups to showcase their talent.",
    },
    {
      question: 'When and how will Sanskriti RKT 2026 be conducted?',
      answer: (
        <ul className="space-y-2 ml-4 list-disc">
          <li>
            Sanskriti 2026 will be conducted in person, from <strong>January 23rd, 2026</strong> to{' '}
            <strong>January 25th, 2026</strong> at the Radha Krishna Temple of Dallas, Allen, TX.
          </li>
          <li>
            <strong>The award ceremony is on</strong> 31st Jan, 2026.
          </li>
          <li>The final schedule will be posted in the third week of January, 2026.</li>
        </ul>
      ),
    },
    {
      question: 'Where could we get access to the lists of contests?',
      answer: (
        <span>
          To get access to the list of contests, kindly visit{' '}
          <a href="#contests" className="text-primary hover:underline">
            List of Contest
          </a>
          .
        </span>
      ),
    },
    {
      question: 'What are the highlights of Sanskriti?',
      answer: (
        <span>
          <ul className="space-y-2 ml-4 list-disc">
            <li>Special trophies & medals for winners in each category.</li>
            <li>Certificates will be given for participation.</li>
            <li>Kids can participate in more than one contest.</li>
            <li>Food is available for purchase at Yugal Kunj for all three days.</li>
            <li>All proceeds support the charitable activities of JKYog & Radha Krishna Temple.</li>
          </ul>
        </span>
      ),
    },
    {
      question: 'Where could we get access to the rules of the contests?',
      answer: (
        <span>
          To get the access to the rules of the contests, kindly visit the{' '}
          <Link
            href="https://www.radhakrishnatemple.net/sanskriti-all-rules"
            prefetch={true}
            className="text-primary hover:underline"
          >
            Sanskriti contest rules page
          </Link>
          .
        </span>
      ),
    },
    {
      question: 'Where could we check for the registration fee for the different age groups?',
      answer: (
        <span>
          <ul className="space-y-2 ml-4 list-disc">
            <li>
              <strong>Onstage Solo Contest</strong> – $25 per participant per contest
            </li>
            <li>
              <strong>All other contests</strong> – $15 per participant per contest
            </li>
            <li>
              <strong>Entry Fee</strong>: $5 for each accompanying guest (children above 5 yrs, youth, and adults) for
              Onstage contest
            </li>
            <li>
              <strong>Group Contest</strong> (Dance & Singing Contest) - $20 per participant in the Group
            </li>
          </ul>
          <div className="mt-4 p-3 bg-primary/10 rounded-md">
            <strong className="text-primary">20% Early Bird Discount until Dec 20, 2025</strong>
          </div>
        </span>
      ),
    },
    {
      question: 'What are the contact details that would help in getting further details about Sanskriti?',
      answer: (
        <span>
          Call 469-795-9130 or fill out the{' '}
          <a
            href="https://www.radhakrishnatemple.net/balmukund-questions"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            Bal-Mukund contact form
          </a>
          .
        </span>
      ),
    },
    {
      question: 'Where could we go through the terms and conditions of the different contests of Sanskriti?',
      answer: (
        <span>
          To get access to the terms and conditions of the contests, kindly visit{' '}
          <Link href="/sanskriti/terms-and-conditions" prefetch={true} className="text-primary hover:underline">
            Terms And Conditions
          </Link>
          .
        </span>
      ),
    },
    {
      question: 'How can I help / volunteer?',
      answer: (
        <span>
          Fill out the volunteer form:{' '}
          <a
            href="https://forms.gle/2PQmTtxtWLRV4qbp7"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            Volunteer Opportunity Form
          </a>
        </span>
      ),
    },
  ];

  const handleToggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-white50">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-5xl md:text-6xl font-marcellus text-heading text-center mb-16 tracking-tight">FAQs</h1>
        <div className="space-y-4">
          {faqData.map((faq, index) => (
            <div key={index} className="border-b border-primary/10 pb-4">
              <button
                onClick={() => handleToggle(index)}
                className="w-full py-4 flex items-center justify-between text-left hover:text-primary transition-colors duration-300 group"
              >
                <span className="text-lg font-satoshi-medium text-heading pr-8">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-primary flex-shrink-0 transition-transform duration-300 ${
                    activeIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {activeIndex === index && (
                <div className="pt-2 pb-4">
                  <div className="text-primary-text font-satoshi-regular leading-relaxed">{faq.answer}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
