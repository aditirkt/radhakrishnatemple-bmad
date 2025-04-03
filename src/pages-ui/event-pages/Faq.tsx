"use client";
import React, { useState } from "react";

// Define the structure of a FAQ item
interface FAQItem {
  id?: number;
  Question: string;
  Answer: string;
}

interface FAQSectionProps {
  eventData: {
    FAQ?: FAQItem[];
    [key: string]: any; // Allow other properties in eventData
  };
  eventSlug?: string;
}

const FAQSection: React.FC<FAQSectionProps> = ({ eventData, eventSlug }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  };

  // Use the dynamic FAQ data from eventData, or fallback to empty array if not available
  const faqs: FAQItem[] = eventData?.FAQ || [];

  // If no FAQs, don't render the section
  if (!faqs || faqs.length === 0) {
    return null;
  }

  return (
    <section
      className="py-12 px-8 bg-white shadow-xl rounded-bl-3xl rounded-br-3xl -mb-10"
      id="faq"
    >
      <h2 className="text-4xl font-bold text-brightGold mb-8 text-center">
        FAQ&apos;s
      </h2>
      <div className="container px-6 py-10 mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:space-x-8">
          <div className="w-full md:w-2/5 flex justify-center">
            <img
              src={
                process.env.NEXT_PUBLIC_IMAGE_URL +
                "/images/section-image-1.JPG"
              }
              alt="Common Image for FAQs"
              className="w-full h-auto rounded-[50px]"
            />
          </div>
          <div className="w-full md:w-3/5 mt-6 md:mt-0">
            {faqs.map((faq: FAQItem, index: number) => (
              <div key={faq.id || index}>
                <button
                  onClick={() => toggleAccordion(index)}
                  className="flex items-center justify-between w-full focus:outline-none"
                >
                  <div className="flex items-center">
                    <svg
                      className={`flex-shrink-0 w-6 h-6 text-primary transform ${
                        activeIndex === index ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d={
                          activeIndex === index ? "M20 12H4" : "M12 4v16m8-8H4"
                        }
                      />
                    </svg>
                    <h1 className="mx-4 text-xl text-primary dark:text-primary text-start">
                      {faq.Question}
                    </h1>
                  </div>
                </button>

                {activeIndex === index && (
                  <div className="mt-4 pl-10">
                    <p className="text-primaryDark dark:text-primaryDark text-start">
                      {faq.Answer}
                    </p>
                  </div>
                )}
                <hr className="my-8 border-white50 dark:border-primaryLight" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
