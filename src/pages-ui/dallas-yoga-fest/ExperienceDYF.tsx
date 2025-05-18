'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ExperienceDYFSection = () => {
  // State to track which accordion item is open (only one at a time)
  const [openItem, setOpenItem] = useState<string | null>(null);

  // Toggle accordion item
  const toggleItem = (id: string) => {
    setOpenItem((prev) => (prev === id ? null : id));
  };

  // List of experience tips
  const experienceTips = [
    {
      id: 'arrive-early',
      title: 'Arrive Early',
      tip: 'Since parking is on a first-come, first-serve basis, arriving early ensures you get a good spot and allows you to attend the opening and all sessions especially on Saturday (June 22) without rushing.',
    },
    {
      id: 'comfortable-clothing',
      title: 'Wear Comfortable Clothing',
      tip: 'Dress comfortably in yoga attire suitable for indoor and outdoor yoga sessions (on June 22nd and 23rd). Layers are a good idea to adapt to changing weather conditions or temperature changes inside and outside the buildings.',
    },
    {
      id: 'footwear',
      title: 'Comfortable Footwear',
      tip: 'Wear comfortable shoes that are easy to slip on and off as you move between indoor and outdoor events from one room to another in the same building. Some buildings require you to leave your shoes outside. You can keep them in the shoe room across from the main entrance.',
    },
    {
      id: 'yoga-mat',
      title: 'Bring a Yoga Mat',
      tip: 'Feel free to bring your yoga mat to ensure you start sessions on time. In case you forget, no worries, mats will be available for sale!',
    },
    {
      id: 'hydrate',
      title: 'Stay Hydrated',
      tip: 'Bring a reusable water bottle to keep yourself hydrated throughout the day. Water stations will be available to refill your water bottle.',
    },
    {
      id: 'plan-schedule',
      title: 'Plan Your Schedule',
      tip: `Register on the event website ahead of time, review the schedule, and plan which sessions, talks, and activities you want to attend to make the most of your time. Different days have different start and end times. Make sure you check each day's schedule to plan your day well.`,
    },
    {
      id: 'participate',
      title: 'Participate in Different Sessions',
      tip: 'Take advantage of the large variety of yoga, Pranayam, and meditation sessions offered. Try different styles and teachers to broaden your experience.',
    },
    {
      id: 'take-notes',
      title: 'Take Notes',
      tip: `Bring a notebook or use a note-taking app to jot down key points from talks by medical experts and doctors, Ayurvedic workshop, Swami Mukundananda ji's Keynote Address, healthy cooking recipes, the health fair, and other knowledge-based and insightful sessions.`,
    },
    {
      id: 'inner-healing',
      title: 'Use Opportunities for Inner Healing',
      tip: `Use special experiences like the Sound Healing Concert, meditations, Mahamantra Chanting, and Satsang with Swamiji to heal your inner self to seek peace, contentment, and harmony in life. These can provide unexpected benefits and enjoyment.`,
    },
    {
      id: 'community',
      title: 'Engage with the Community',
      tip: 'Take the time to meet new people and engage with fellow attendees. This can enrich your experience and provide a sense of community.',
    },
    {
      id: 'personal-space',
      title: 'Maintain and Respect Personal Space',
      tip: 'Yoga events can be crowded. Be mindful of personal space and practice etiquette in shared spaces to ensure everyone has a pleasant experience.',
    },
    {
      id: 'cuisine',
      title: 'Delightful Cuisine',
      tip: 'While visiting the Radha Krishna Temple of Dallas for this one-of-a-kind Yoga Fest, take advantage of the most amazing Indian cuisine at the Yugal Kunj Canteen. The taste of India to ignite your palate is available just for you!',
    },
  ];

  // Animation variants - optimized for performance and speed
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.03, // Faster staggering
        delayChildren: 0.1, // Less delay
      },
    },
  };

  const itemVariants = {
    hidden: { y: 5, opacity: 0 }, // Smaller y movement
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 10, duration: 0.3 }, // Faster spring
    },
  };

  const contentVariants = {
    hidden: { height: 0, opacity: 0 },
    visible: {
      height: 'auto',
      opacity: 1,
      transition: {
        height: {
          type: 'spring',
          stiffness: 150,
          damping: 15,
          duration: 0.15,
        },
        opacity: { duration: 0.1 },
      },
    },
  };

  return (
    <section id="experience-dyf" className="bg-primaryLight py-8 md:py-12 overflow-hidden relative isolate">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5 -z-10" aria-hidden="true" />

      <div className="container mx-auto px-3 md:px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header - More compact */}
          <div className="text-center mb-6 md:mb-8">
            <div className="relative w-12 md:w-16 h-1 bg-primary mb-3 md:mb-4 mx-auto">
              <div className="absolute -top-1.5 left-1/2 transform -translate-x-1/2 w-2 h-2 rounded-full bg-primary"></div>
            </div>
            <motion.h2
              className="font-[Marcellus] text-primaryDark text-2xl md:text-4xl lg:text-5xl mb-3 md:mb-4"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5 }}
            >
              How to <span className="text-primary">Experience DYF</span>
            </motion.h2>
            <motion.p
              className="text-xs md:text-base max-w-3xl mx-auto text-black mb-4 md:mb-6 px-2"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              You can have the best experience at this amazing Dallas Yoga Fest by keeping these simple but important
              things in mind:
            </motion.p>
          </div>

          {/* More compact two-column Accordion */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {experienceTips.map((tip) => (
              <motion.div
                key={tip.id}
                variants={itemVariants}
                className="bg-white rounded-lg shadow-sm overflow-hidden transition-all duration-200 h-fit"
                style={{
                  willChange: 'transform, opacity',
                  backfaceVisibility: 'hidden',
                }}
              >
                {/* Compact Accordion Header */}
                <button
                  onClick={() => toggleItem(tip.id)}
                  className="w-full p-2 md:p-3 flex items-center justify-between text-left hover:bg-primary/5 transition-colors duration-200"
                  aria-expanded={openItem === tip.id}
                  aria-controls={`content-${tip.id}`}
                >
                  <div className="flex items-center">
                    <div className="flex-shrink-0 mr-2 md:mr-3">
                      <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <TipIcon tipId={tip.id} />
                      </div>
                    </div>
                    <h3 className="text-xs md:text-sm font-semibold text-primary">{tip.title}</h3>
                  </div>
                  <div className="flex-shrink-0 ml-1">
                    <div
                      className={`transform transition-transform duration-200 ${openItem === tip.id ? 'rotate-180' : 'rotate-0'}`}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 md:h-5 md:w-5 text-primary"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </button>

                {/* Accordion Content */}
                <AnimatePresence>
                  {openItem === tip.id && (
                    <motion.div
                      id={`content-${tip.id}`}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      variants={contentVariants}
                      className="overflow-hidden"
                    >
                      <div className="px-3 pb-2 md:pb-3 pt-0 border-t border-gray-100">
                        <p className="text-xs md:text-sm pl-10 md:pl-12 text-gray-700 py-2">{tip.tip}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Custom Icon component based on tip type
const TipIcon = ({ tipId }: { tipId: string }) => {
  // Choose icon based on tip id - smaller icons for more compact design
  switch (tipId) {
    case 'arrive-early':
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4 md:h-5 md:w-5 text-primary"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    case 'comfortable-clothing':
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4 md:h-5 md:w-5 text-primary"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      );
    case 'footwear':
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 md:h-6 md:w-6 text-primary"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
          />
        </svg>
      );
    case 'yoga-mat':
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 md:h-6 md:w-6 text-primary"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
          />
        </svg>
      );
    case 'hydrate':
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 md:h-6 md:w-6 text-primary"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          />
        </svg>
      );
    case 'plan-schedule':
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 md:h-6 md:w-6 text-primary"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      );
    case 'participate':
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 md:h-6 md:w-6 text-primary"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      );
    case 'take-notes':
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 md:h-6 md:w-6 text-primary"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
          />
        </svg>
      );
    case 'inner-healing':
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 md:h-6 md:w-6 text-primary"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      );
    case 'community':
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 md:h-6 md:w-6 text-primary"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      );
    case 'personal-space':
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 md:h-6 md:w-6 text-primary"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      );
    case 'cuisine':
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 md:h-6 md:w-6 text-primary"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      );
    default:
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 md:h-6 md:w-6 text-primary"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      );
  }
};

export default ExperienceDYFSection;
