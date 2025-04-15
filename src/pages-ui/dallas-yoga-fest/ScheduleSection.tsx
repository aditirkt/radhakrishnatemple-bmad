'use client';

import React from 'react';

import { useState, useEffect, useMemo } from 'react';

import { motion, AnimatePresence } from 'framer-motion';

import useScheduleData from './scheduleData';

// Animation variants - kept the same for consistency
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      when: 'beforeChildren',
      staggerChildren: 0.15,
      duration: 0.5,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 300, damping: 24 },
  },
};

const sessionVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (custom: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: custom * 0.05,
      duration: 0.3,
      ease: 'easeOut',
    },
  }),
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2, ease: 'easeIn' },
  },
};

const DaySchedule = () => {
  // State for active tab
  const [activeTab, setActiveTab] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);

  // Get schedule data from the custom hook
  const schedule = useScheduleData();

  // Set the active tab based on the event date (starting June 21st, 2025)
  useEffect(() => {
    const currentDate = new Date();
    const yogaFestStartDate = new Date('2025-06-21'); // June 21st, 2025

    // Calculate which day of the fest we're on
    const dayDifference = Math.floor((currentDate.getTime() - yogaFestStartDate.getTime()) / (1000 * 60 * 60 * 24));

    // Simplified logic
    if (dayDifference < 0 || dayDifference >= 4) {
      setActiveTab('day1'); // Default to day 1
    } else {
      setActiveTab(`day${dayDifference + 1}`);
    }

    // Add a slight delay before showing animations to ensure smooth entrance
    setTimeout(() => {
      setIsLoaded(true);
    }, 100);
  }, []);

  const activeTabData = useMemo(() => schedule.find((day) => day.id === activeTab), [schedule, activeTab]);

  // Get default image for fallback
  const defaultImage = useMemo(() => '/dallas-yoga-fest/default-yoga.webp', []);

  // Function to scroll to current time slot
  const scrollToCurrentTimeSlot = () => {
    if (!activeTabData?.sessions || activeTabData.sessions.length === 0) return;

    const currentTime = new Date();
    const currentHour = currentTime.getHours();
    const currentMinutes = currentTime.getMinutes();

    // Format current time similar to the time format in sessions
    const currentTimeStr = `${currentHour > 12 ? currentHour - 12 : currentHour === 0 ? 12 : currentHour}:${currentMinutes.toString().padStart(2, '0')} ${currentHour >= 12 ? 'PM' : 'AM'}`;

    // Find the closest upcoming session
    let upcomingSessionIndex = -1;

    // Try to find the next upcoming session based on time
    for (let i = 0; i < activeTabData.sessions.length; i++) {
      const sessionTime = activeTabData.sessions[i].time;

      // Simple time comparison
      if (sessionTime >= currentTimeStr) {
        upcomingSessionIndex = i;
        break;
      }
    }

    // If no upcoming session found, scroll to the first session
    if (upcomingSessionIndex === -1 && activeTabData.sessions.length > 0) {
      upcomingSessionIndex = 0;
    }

    // Scroll to the session
    if (upcomingSessionIndex !== -1) {
      const sessionElement = document.getElementById(`session-${upcomingSessionIndex}`);
      if (sessionElement) {
        const container = document.getElementById('sessions-container');
        if (container) {
          container.scrollTo({
            top: sessionElement.offsetTop - 20,
            behavior: 'smooth',
          });
        }
      }
    }
  };

  // Auto-scroll to current time when tab changes, removed unnecessary dependencies
  useEffect(() => {
    // Small delay to ensure the DOM is updated
    const timeoutId = setTimeout(() => {
      scrollToCurrentTimeSlot();
    }, 300);

    // Clean up timeout to prevent memory leaks
    return () => clearTimeout(timeoutId);
  }, [activeTab]);

  // Check if a session is current
  const isCurrentSession = (sessionTime: string) => {
    const currentTime = new Date().toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
    return currentTime === sessionTime;
  };

  // Get session difficulty level (New feature to replace online/in-person)
  const getSessionLevel = (title: string, description: string = '') => {
    const content = (title + ' ' + description).toLowerCase();

    if (
      content.includes('beginner') ||
      content.includes('gentle') ||
      content.includes('all level') ||
      content.includes('for all')
    ) {
      return 'Beginner';
    } else if (
      content.includes('advanced') ||
      content.includes('power') ||
      content.includes('ashtanga') ||
      content.includes('kundalini')
    ) {
      return 'Advanced';
    } else {
      return 'Intermediate';
    }
  };

  // Get level color
  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return 'bg-green-100 text-green-800';
      case 'Intermediate':
        return 'bg-blue-100 text-blue-800';
      case 'Advanced':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <motion.section
      id="schedule"
      className="bg-primaryLight relative z-10 px-4 md:px-6 py-12 md:py-16 overflow-hidden"
      initial="hidden"
      animate={isLoaded ? 'visible' : 'hidden'}
      variants={containerVariants}
    >
      <div className="mx-auto max-w-5xl text-center px-1 md:px-0">
        {/* Decorative element */}
        <div className="relative w-24 h-1 bg-primary mb-6 mx-auto">
          <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-2 h-2 rounded-full bg-primary"></div>
        </div>

        {/* Heading & Subtitle */}
        <motion.h2
          className="font-[Marcellus] text-[32px] md:text-[40px] lg:text-[45px] leading-tight text-center mb-10 text-black"
          variants={itemVariants}
        >
          Dallas Yoga Fest 2025 Schedule
        </motion.h2>
        <motion.p className="text-sm md:text-base mb-4 md:mb-6 text-primary" variants={itemVariants}>
          Join us for transformative experiences designed to nourish your body, mind, and spirit.
        </motion.p>

        {/* Tabs Navigation - Mobile-friendly with all days visible */}
        <motion.div
          className="flex border-b border-gold mb-6 justify-center overflow-x-auto pb-1 whitespace-nowrap hide-scrollbar"
          variants={itemVariants}
        >
          {schedule.map((day) => (
            <motion.button
              key={day.id}
              onClick={() => setActiveTab(day.id)}
              className={`px-3 md:px-4 py-2 text-primaryDark font-medium relative text-sm md:text-xl snap-center ${
                activeTab === day.id ? 'text-gold font-bold' : 'hover:text-brightGold'
              }`}
              whileHover={{ y: -2 }}
              whileTap={{ y: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            >
              {day.label}
              {activeTab === day.id && (
                <motion.div
                  className="absolute bottom-0 left-0 w-full h-1 bg-gold"
                  layoutId="underline"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Content Display - Card Layout */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={imageVariants}
            className="rounded-lg overflow-hidden"
          >
            <div className="flex flex-col md:flex-row items-center">
              {/* Left side - Event details */}
              <div className="md:w-1/2 p-4 md:p-8 flex flex-col justify-center">
                <h2 className="text-3xl md:text-4xl text-gray-800 font-serif mb-2">{activeTabData?.fullName}</h2>

                <div id="sessions-container" className="my-4 pt-4 max-h-[500px] overflow-y-auto pr-2 clean-scroll">
                  {activeTabData?.sessions && activeTabData.sessions.length > 0 ? (
                    <div className="space-y-3">
                      {activeTabData.sessions.map((session, index) => {
                        const sessionLevel = getSessionLevel(session.title, session.description);
                        const levelColorClass = getLevelColor(sessionLevel);

                        return (
                          <motion.div
                            key={`${session.time}-${index}`}
                            custom={index}
                            variants={sessionVariants}
                            initial="hidden"
                            animate="visible"
                            id={`session-${index}`}
                            className={`p-3 md:p-4 border-b border-b-primary border-dashed ${
                              isCurrentSession(session.time) ? 'bg-gold/10' : ''
                            }`}
                          >
                            <div className="flex flex-col md:flex-row md:items-start justify-between font-marcellus">
                              <div className="mb-2 md:mb-0 text-left">
                                <p className="text-primary-text text-xs md:text-sm font-bold">{session.time}</p>
                                <h4 className="font-medium text-primaryDark text-sm md:text-base">{session.title}</h4>
                                <p className="text-gray-600 text-xs">
                                  {session.location.startsWith('http') ? (
                                    <a
                                      href={session.location}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="underline hover:text-primary transition-colors"
                                    >
                                      View Link
                                    </a>
                                  ) : (
                                    session.location
                                  )}
                                </p>
                                {session.description && (
                                  <p className="text-gray-700 text-xs mt-1 line-clamp-2">{session.description}</p>
                                )}
                                {session.speaker && (
                                  <div className="mt-1 text-xs text-gray-600">
                                    <span className="font-medium text-primary italic">{session.speaker.name}</span>
                                    {session.speaker.title && <span> - {session.speaker.title}</span>}
                                  </div>
                                )}
                              </div>

                              <div className="flex items-center mt-2 md:mt-0">
                                <div className="flex items-center">
                                  <span
                                    className={`inline-flex items-center px-2 md:px-2.5 py-0.5 rounded-full text-xs font-medium ${levelColorClass}`}
                                  >
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      className="h-3 w-3 md:h-4 md:w-4 mr-1"
                                      fill="none"
                                      viewBox="0 0 24 24"
                                      stroke="currentColor"
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M13 10V3L4 14h7v7l9-11h-7z"
                                      />
                                    </svg>
                                    <span className="text-xs">{sessionLevel}</span>
                                  </span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-gray-500 italic">No sessions scheduled for this day.</p>
                  )}
                </div>
              </div>

              {/* Right side - Image with max height */}
              <div className="w-full md:w-1/2 mt-4 md:mt-0 relative flex items-center justify-center">
                <div className="relative rounded-[20px] md:rounded-[30px] overflow-hidden">
                  <img
                    src={activeTabData?.image || defaultImage}
                    alt={`${activeTabData?.fullName} Yoga Session`}
                    className="max-h-[400px] w-full md:w-auto object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Custom styles to handle scrolling without backgrounds */}
      <style jsx>{`
        /* Hide scrollbar but keep functionality */
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }

        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
          scroll-snap-type: x mandatory;
        }

        .snap-center {
          scroll-snap-align: center;
        }

        /* Clean scroll styles without backgrounds */
        .clean-scroll::-webkit-scrollbar {
          width: 5px;
        }

        .clean-scroll::-webkit-scrollbar-thumb {
          background: rgba(189, 155, 96, 0.4);
          border-radius: 10px;
          transition: background 0.3s;
        }

        .clean-scroll::-webkit-scrollbar-thumb:hover {
          background: rgba(189, 155, 96, 0.7);
        }

        .clean-scroll::-webkit-scrollbar-track {
          background: transparent;
        }

        /* Mobile optimizations */
        @media (max-width: 768px) {
          .clean-scroll::-webkit-scrollbar {
            width: 2px;
          }
        }
      `}</style>
    </motion.section>
  );
};

export default DaySchedule;
