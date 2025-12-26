'use client';

import { ChevronDown, X } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_URL || '';

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);

  const faqData = [
    {
      question: 'What is Sanskriti?',
      answer:
        "Sanskriti is a cultural extravaganza by JK-Yog's Bal Mukund and Youth Club. This is a great platform for youth of different age groups to showcase their talent.",
    },
    {
      question: 'When and how will Sanskriti RKT 2026 be conducted?',
      answer: (
        <div className="space-y-4">
          <ul className="space-y-2 ml-4 list-disc">
            <li>
              Sanskriti 2026 will be conducted in person, from <strong>January 23rd, 2026</strong> to{' '}
              <strong>January 25th, 2026</strong> at the Radha Krishna Temple of Dallas, Allen, TX.
            </li>
            <li>
              <strong>The award ceremony is on</strong> 31st Jan, 2026.
            </li>
            <li>
              View the{' '}
              <button
                onClick={() => setIsScheduleModalOpen(true)}
                className="text-primary hover:underline cursor-pointer font-satoshi-medium"
              >
                tentative schedule
              </button>
              . The final schedule will be posted in the third week of January, 2026.
            </li>
          </ul>
          <div className="mt-6">
            <button
              onClick={() => setIsScheduleModalOpen(true)}
              className="w-full cursor-pointer group relative overflow-hidden rounded-xl p-4"
            >
              <div className="text-center mb-2">
                <span className="text-heading text-lg md:text-xl font-satoshi-bold">TENTATIVE SCHEDULE</span>
              </div>
              <img
                src={`${IMAGE_BASE_PATH}/sanskriti/schedule.png`}
                alt="TENTATIVE SCHEDULE"
                className="w-full h-auto rounded-xl transition-all duration-300 object-contain max-h-[400px] mx-auto group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white text-sm font-satoshi-medium bg-black/60 px-4 py-2 rounded-full backdrop-blur-sm">
                  Click to view full size
                </span>
              </div>
            </button>
          </div>
        </div>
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
          <div className="mt-4 p-4 bg-primary/10 rounded-md">
            <h4 className="font-satoshi-bold text-heading mb-3">
              Discounted Bundle Packages (Register under the specific Bundle Package to get the discount)
            </h4>
            <ul className="space-y-2 ml-4 list-disc">
              <li>
                <strong>BUNDLE PACKAGE 1:</strong> 10% discount if register for any 3 contests for the same participant
              </li>
              <li>
                <strong>BUNDLE PACKAGE 2:</strong> 15% discount if register for any 5 contests for the same participant
              </li>
              <li>
                <strong>BUNDLE PACKAGE 3:</strong> 20% discount if register for any 7 contests for the same participant
              </li>
            </ul>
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

      {/* Schedule Modal */}
      {isScheduleModalOpen && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-3 sm:p-4 backdrop-blur-sm"
          onClick={() => setIsScheduleModalOpen(false)}
        >
          <div
            className="relative bg-white max-w-5xl w-full max-h-[95vh] overflow-hidden rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsScheduleModalOpen(false)}
              className="absolute top-3 right-3 sm:top-5 sm:right-5 z-20 w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center bg-white/95 text-heading hover:bg-white shadow-lg rounded-full transition-all duration-200 border border-dark-beige/20"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 sm:w-5 sm:h-5" />
            </button>

            {/* Image Container */}
            <div className="w-full max-h-[95vh] overflow-auto">
              <img
                src={`${IMAGE_BASE_PATH}/sanskriti/schedule.png`}
                alt="TENTATIVE SCHEDULE"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
