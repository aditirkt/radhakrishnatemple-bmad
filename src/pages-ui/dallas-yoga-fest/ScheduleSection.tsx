'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';

import { motion, AnimatePresence } from 'framer-motion';

import ImageModal from '@/components/modal/ImageModal';

import useScheduleData from './scheduleData';

// Animation variants - memoized to prevent recreation
const animations = {
  containerVariants: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: 'beforeChildren',
        staggerChildren: 0.08, // Further reduced from 0.1
        duration: 0.3, // Further reduced from 0.4
      },
    },
  },
  itemVariants: {
    hidden: { y: 10, opacity: 0 }, // Further reduced from 15
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 400, damping: 22 }, // Adjusted for snappier animations
    },
  },
  sessionVariants: {
    hidden: { opacity: 0, y: 3 }, // Further reduced from 5
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: custom * 0.02, // Further reduced from 0.03
        duration: 0.15, // Further reduced from 0.2
        ease: 'easeOut',
      },
    }),
  },
  imageVariants: {
    hidden: { opacity: 0, scale: 0.99 }, // Adjusted from 0.98 for faster appear
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.25, ease: 'easeOut' }, // Reduced from 0.3
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.15, ease: 'easeIn' }, // Reduced from 0.2
    },
  },
};

const DaySchedule = () => {
  // State for active tab
  const [activeTab, setActiveTab] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeSessionIndex, setActiveSessionIndex] = useState(-1);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);

  // Get schedule data from the custom hook - this should be memoized in the hook
  const schedule = useScheduleData();

  // Default image - now truly memoized as it doesn't depend on any variables
  const defaultImage = '/dallas-yoga-fest/default-yoga.webp';

  // Set the active tab based on the event date (starting June 21st, 2025)
  useEffect(() => {
    const currentDate = new Date();
    const yogaFestStartDate = new Date('2025-06-21'); // June 21st, 2025

    // Calculate which day of the fest we're on
    const dayDifference = Math.floor((currentDate.getTime() - yogaFestStartDate.getTime()) / (1000 * 60 * 60 * 24));

    // Simplified logic
    setActiveTab(dayDifference < 0 || dayDifference >= 4 ? 'day1' : `day${dayDifference + 1}`);

    // Add a slight delay before showing animations to ensure smooth entrance
    // Using requestAnimationFrame for better timing with browser rendering
    requestAnimationFrame(() => {
      setIsLoaded(true);
    });
  }, []);

  // Memoized active tab data to prevent recalculation
  const activeTabData = useMemo(() => schedule.find((day) => day.id === activeTab), [schedule, activeTab]);

  // Memoized function for checking current session
  const isCurrentSession = useCallback((sessionTime: string) => {
    const currentTime = new Date().toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
    return currentTime === sessionTime;
  }, []);

  // Function to scroll to current time slot - now uses useCallback
  const scrollToCurrentTimeSlot = useCallback(() => {
    if (!activeTabData?.sessions || activeTabData.sessions.length === 0 || activeTab === 'day1') return;

    const currentTime = new Date();
    const currentHour = currentTime.getHours();
    const currentMinutes = currentTime.getMinutes();

    // Format current time similar to the time format in sessions
    const currentTimeStr = `${currentHour > 12 ? currentHour - 12 : currentHour === 0 ? 12 : currentHour}:${currentMinutes
      .toString()
      .padStart(2, '0')} ${currentHour >= 12 ? 'PM' : 'AM'}`;

    // Find the closest upcoming session
    let upcomingSessionIndex = -1;

    // Try to find the next upcoming session based on time
    for (let i = 0; i < activeTabData.sessions.length; i++) {
      if (activeTabData.sessions[i].time >= currentTimeStr) {
        upcomingSessionIndex = i;
        break;
      }
    }

    // If no upcoming session found, scroll to the first session
    if (upcomingSessionIndex === -1 && activeTabData.sessions.length > 0) {
      upcomingSessionIndex = 0;
    }

    setActiveSessionIndex(upcomingSessionIndex);

    // Scroll to the session - Using requestAnimationFrame for smoother scrolling
    if (upcomingSessionIndex !== -1) {
      requestAnimationFrame(() => {
        const sessionElement = document.getElementById(`session-${upcomingSessionIndex}`);
        const container = document.getElementById('sessions-container');
        if (sessionElement && container) {
          // Calculate the position to center the element in the viewport
          const containerHeight = container.clientHeight;
          const elementHeight = sessionElement.clientHeight;
          const elementTop = sessionElement.offsetTop;
          const scrollPosition = elementTop - containerHeight / 2 + elementHeight / 2;

          container.scrollTo({
            top: Math.max(0, scrollPosition),
            behavior: 'smooth',
          });
        }
      });
    }
  }, [activeTabData, activeTab]);

  // Auto-scroll to current time when tab changes
  useEffect(() => {
    if (!activeTabData || activeTab === 'day1') return; // Skip for day1 or if no data

    // Using requestAnimationFrame instead of setTimeout
    const frameId = requestAnimationFrame(() => {
      scrollToCurrentTimeSlot();
    });

    // Clean up
    return () => cancelAnimationFrame(frameId);
  }, [activeTabData, scrollToCurrentTimeSlot, activeTab]);

  // Handle session click - toggle active state and scroll to session
  const handleSessionClick = useCallback((index: number) => {
    setActiveSessionIndex((prevIndex) => (prevIndex === index ? -1 : index));

    // Scroll to the clicked session after state update
    requestAnimationFrame(() => {
      const sessionElement = document.getElementById(`session-${index}`);
      const container = document.getElementById('sessions-container');
      if (sessionElement && container) {
        // Calculate the position to center the element in the viewport
        const containerHeight = container.clientHeight;
        const elementHeight = sessionElement.clientHeight;
        const elementTop = sessionElement.offsetTop;
        const scrollPosition = elementTop - containerHeight / 2 + elementHeight / 2;

        container.scrollTo({
          top: Math.max(0, scrollPosition),
          behavior: 'smooth',
        });
      }
    });
  }, []);

  // Memoize the tab buttons rendering to prevent unnecessary recalculation
  const tabButtons = useMemo(
    () =>
      schedule.map((day) => {
        // Extract date from day data
        const dateStr = day.fullName ? day.fullName.match(/\b(\w+ \d+)/i)?.[0] : '';

        return (
          <motion.button
            key={day.id}
            onClick={() => setActiveTab(day.id)}
            className={`px-2.5 md:px-3.5 py-1.5 text-primaryDark font-medium relative text-sm md:text-base snap-center ${
              activeTab === day.id ? 'text-gold font-bold' : 'hover:text-brightGold'
            }`}
            whileHover={{ y: -2 }}
            whileTap={{ y: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
          >
            <div className="flex flex-col">
              <span>{day.label}</span>
              {dateStr && <span className="text-xs text-gray-600">{dateStr}</span>}
            </div>
            {activeTab === day.id && (
              <motion.div
                className="absolute bottom-0 left-0 w-full h-1 bg-gold"
                layoutId="underline"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
          </motion.button>
        );
      }),
    [schedule, activeTab, setActiveTab],
  );

  // Memoized sessions rendering to prevent unnecessary recalculation
  const sessionsList = useMemo(() => {
    if (!activeTabData?.sessions || activeTabData.sessions.length === 0) {
      return (
        <div className="text-center py-8">
          {activeTab === 'day1' ? (
            <div className="space-y-3">
              <p className="text-primary font-medium italic">Stay tuned for the schedule!</p>
              <p className="text-gray-500 text-sm">Check back for exciting sessions and presenters.</p>
            </div>
          ) : (
            <p className="text-gray-500 italic">No sessions scheduled for this day.</p>
          )}
        </div>
      );
    }

    return (
      <div className="space-y-1.5">
        {activeTabData.sessions.map((session, index) => {
          // Only show expand state when clicked (activeSessionIndex)
          const isActive = activeSessionIndex === index;

          // Only show highlighted current time sessions for days other than Day 1
          const isCurrentTimeSession = activeTab !== 'day1' && isCurrentSession(session.time);

          return (
            <motion.div
              key={`${session.time}-${index}`}
              custom={index}
              variants={animations.sessionVariants}
              initial="hidden"
              animate="visible"
              id={`session-${index}`}
              onClick={() => handleSessionClick(index)}
              className={`relative p-2 md:p-3 border-b border-b-primary border-dashed transition-colors duration-200 cursor-pointer hover:bg-primary/5 ${
                isCurrentTimeSession ? 'bg-gold/10' : ''
              } ${isActive && activeTab !== 'day1' ? 'bg-primary/10' : ''} ${
                session.isSpecial ? 'border-l-4 border-l-gold bg-gold/5' : ''
              }`}
            >
              {session.isSpecial && (
                <div className="absolute -top-2 -left-2 bg-gold text-white text-xs px-3 py-1 rounded-full shadow-md font-medium">
                  Featured Event
                </div>
              )}
              <div className="flex flex-col justify-between font-marcellus">
                <div className="mb-1 text-left">
                  <div className="flex justify-between items-center">
                    <p className={`font-bold text-base md:text-lg ${session.isSpecial ? 'text-gold' : 'text-primary'}`}>
                      {session.time}
                    </p>
                    <div
                      className={`text-xs px-2 py-0.5 rounded ${
                        session.isSpecial ? 'bg-gold/20 text-gold' : 'bg-primary/10 text-primary'
                      }`}
                    >
                      {session.location.startsWith('http') ? 'Online' : session.location}
                    </div>
                  </div>
                  <h4
                    className={`text-sm md:text-base font-bold mt-1 ${
                      session.isSpecial ? 'text-gold' : 'text-primaryDark'
                    }`}
                  >
                    {session.title}
                  </h4>

                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="mt-2"
                    >
                      {session.description && (
                        <p
                          className={`text-xs md:text-sm mt-1 ${session.isSpecial ? 'text-gold/90' : 'text-gray-700'}`}
                        >
                          {session.description}
                        </p>
                      )}

                      {session.location.startsWith('http') && (
                        <a
                          href={session.location}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-block mt-2 text-xs md:text-sm underline transition-colors ${
                            session.isSpecial ? 'text-gold hover:text-gold/80' : 'text-primary hover:text-primary/80'
                          }`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          Join Online Session
                        </a>
                      )}

                      {session.speaker && (
                        <div className="mt-2 text-xs md:text-sm text-gray-600">
                          <span className={`font-medium italic ${session.isSpecial ? 'text-gold' : 'text-primary'}`}>
                            {session.speaker.name}
                          </span>
                          {session.speaker.title && <span> - {session.speaker.title}</span>}
                        </div>
                      )}
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    );
  }, [activeTabData, isCurrentSession, activeSessionIndex, handleSessionClick, activeTab]);

  return (
    <motion.section
      id="schedule"
      className="bg-primaryLight relative z-10 px-3 md:px-4 py-8 md:py-12 overflow-hidden"
      initial="hidden"
      animate={isLoaded ? 'visible' : 'hidden'}
      variants={animations.containerVariants}
    >
      <div className="mx-auto max-w-5xl text-center px-1 md:px-0">
        {/* Decorative element */}
        <div className="relative w-20 h-0.5 bg-primary mb-4 mx-auto">
          <div className="absolute -top-1.5 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-primary"></div>
        </div>

        {/* Heading & Subtitle */}
        <motion.h2
          className="font-[Marcellus] text-[32px] md:text-[38px] lg:text-[42px] leading-tight text-center mb-6 text-black"
          variants={animations.itemVariants}
        >
          Dallas Yoga Fest 2025 Schedule
        </motion.h2>
        <motion.p className="text-sm md:text-base mb-3 md:mb-4 text-primary" variants={animations.itemVariants}>
          Join us for transformative experiences designed to nourish your body, mind, and spirit.
        </motion.p>

        {/* Schedule Image Button */}
        <motion.div className="flex justify-center mb-4" variants={animations.itemVariants}>
          <button
            onClick={() => setIsImageModalOpen(true)}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-gold text-white rounded-lg hover:bg-gold/90 transition-colors font-medium shadow-md hover:shadow-lg"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
              />
            </svg>
            <span>Download Schedule</span>
          </button>
        </motion.div>

        {/* Tabs Navigation - Memoized */}
        <motion.div
          className="flex border-b border-gold mb-4 justify-center overflow-x-auto pb-1 whitespace-nowrap hide-scrollbar snap-x"
          variants={animations.itemVariants}
        >
          {tabButtons}
        </motion.div>

        {/* Content Display - Card Layout */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={animations.imageVariants}
            className="rounded-lg overflow-hidden"
          >
            <div className="flex flex-col md:flex-row items-center">
              {/* Left side - Event details */}
              <div className="md:w-3/5 p-3 md:p-5 flex flex-col justify-center">
                <h2 className="text-xl md:text-2xl text-gray-800 font-serif mb-2">{activeTabData?.fullName}</h2>

                <div className="relative">
                  <div
                    id="sessions-container"
                    className="my-2 pt-2 max-h-[600px] overflow-y-auto pr-2 fancy-scroll relative"
                  >
                    {/* Top scroll arrow - Only show if not day1 */}
                    {activeTab !== 'day1' && (
                      <div className="sticky top-0 w-full flex justify-center z-10 pointer-events-none">
                        <div
                          className="bg-primaryLight/80 rounded-full p-1 shadow-sm opacity-70 pointer-events-auto cursor-pointer"
                          onClick={() => {
                            const container = document.getElementById('sessions-container');
                            if (container) {
                              container.scrollBy({ top: -200, behavior: 'smooth' });
                            }
                          }}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4 text-primary"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.5}
                              d="M5 10l7-7m0 0l7 7m-7-7v18"
                            />
                          </svg>
                        </div>
                      </div>
                    )}

                    {sessionsList}

                    {/* Bottom scroll arrow - Only show if not day1 */}
                    {activeTab !== 'day1' && (
                      <div className="sticky bottom-0 w-full flex justify-center z-10 pointer-events-none">
                        <div
                          className="bg-primaryLight/80 rounded-full p-1 shadow-sm opacity-70 pointer-events-auto cursor-pointer"
                          onClick={() => {
                            const container = document.getElementById('sessions-container');
                            if (container) {
                              container.scrollBy({ top: 200, behavior: 'smooth' });
                            }
                          }}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4 text-primary"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.5}
                              d="M19 14l-7 7m0 0l-7-7m7 7V3"
                            />
                          </svg>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Scroll indicators - gradient overlays - Only show if not day1 */}
                  {activeTab !== 'day1' && (
                    <>
                      <div className="absolute top-0 left-0 w-full h-6 bg-gradient-to-b from-primaryLight to-transparent pointer-events-none"></div>
                      <div className="absolute bottom-0 left-0 w-full h-6 bg-gradient-to-t from-primaryLight to-transparent pointer-events-none"></div>
                    </>
                  )}
                </div>

                {/* Scroll helper buttons - Only show if not day1 */}
                {activeTab !== 'day1' && (
                  <div className="flex justify-center space-x-2 mt-3">
                    <button
                      onClick={() => {
                        const container = document.getElementById('sessions-container');
                        if (container) {
                          container.scrollBy({ top: -200, behavior: 'smooth' });
                        }
                      }}
                      className="p-1 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
                      aria-label="Scroll up"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                      </svg>
                    </button>
                    <button
                      onClick={scrollToCurrentTimeSlot}
                      className="px-2 py-1 text-xs rounded-full bg-gold/20 hover:bg-gold/30 text-gold transition-colors"
                      aria-label="Scroll to current time"
                    >
                      Current Time
                    </button>
                    <button
                      onClick={() => {
                        const container = document.getElementById('sessions-container');
                        if (container) {
                          container.scrollBy({ top: 200, behavior: 'smooth' });
                        }
                      }}
                      className="p-1 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
                      aria-label="Scroll down"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>

              {/* Right side - Image with increased height, centered vertically */}
              <div className="w-full md:w-2/5 mt-3 md:mt-0 relative flex items-center justify-center md:h-full">
                <div className="relative rounded-[20px] md:rounded-[50px] overflow-hidden w-full max-w-xs mx-auto my-auto">
                  <div className="aspect-[3/4] w-full relative max-h-[450px]">
                    <img
                      src={activeTabData?.image || defaultImage}
                      alt={`${activeTabData?.fullName || 'Yoga'} Session`}
                      className="absolute inset-0 w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Optimized CSS */}
      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }

        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
          scroll-snap-type: x mandatory;
          overscroll-behavior-x: contain;
        }

        .snap-center {
          scroll-snap-align: center;
        }

        .snap-x {
          scroll-snap-type: x mandatory;
        }

        .fancy-scroll {
          scrollbar-width: thin;
          scrollbar-color: rgba(189, 155, 96, 0.5) transparent;
          scroll-behavior: smooth;
          overscroll-behavior: contain;
          position: relative;
        }

        .fancy-scroll::-webkit-scrollbar {
          width: 6px;
        }

        .fancy-scroll::-webkit-scrollbar-thumb {
          background: rgba(189, 155, 96, 0.5);
          border-radius: 10px;
          transition: all 0.3s;
        }

        .fancy-scroll::-webkit-scrollbar-thumb:hover {
          background: rgba(189, 155, 96, 0.8);
        }

        .fancy-scroll::-webkit-scrollbar-track {
          background: rgba(189, 155, 96, 0.1);
          border-radius: 10px;
        }

        @media (max-width: 768px) {
          .fancy-scroll::-webkit-scrollbar {
            width: 4px;
          }
        }

        /* Scroll progress - smooth transition */
        .fancy-scroll::-webkit-scrollbar-thumb {
          box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.1);
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% {
            box-shadow: 0 0 0 0 rgba(189, 155, 96, 0.4);
          }
          70% {
            box-shadow: 0 0 0 5px rgba(189, 155, 96, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(189, 155, 96, 0);
          }
        }

        /* For more responsive layout on different screen sizes */
        @media (max-width: 768px) {
          .fancy-scroll::-webkit-scrollbar {
            width: 4px;
          }

          .fancy-scroll {
            padding-right: 4px;
          }

          .sticky > div {
            transform: scale(0.9);
          }
        }

        @media (max-width: 640px) {
          .hide-scrollbar {
            padding-bottom: 2px;
          }

          .sticky > div {
            transform: scale(0.8);
          }
        }

        /* Fade in/out effect for scroll arrows */
        .fancy-scroll .sticky > div {
          transition:
            opacity 0.3s ease,
            transform 0.2s ease;
        }

        .fancy-scroll .sticky > div:hover {
          opacity: 0.9;
          transform: scale(1.1);
        }
      `}</style>

      {/* Schedule Image Modal */}
      <ImageModal
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        imageSrc={`${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/dyf-schedule.jpeg`}
        imageAlt="Dallas Yoga Fest 2025 Full Schedule"
        title="Dallas Yoga Fest 2025 - Complete Schedule"
      />
    </motion.section>
  );
};

export default React.memo(DaySchedule);
