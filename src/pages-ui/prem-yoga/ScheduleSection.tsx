'use client';
import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface YogaSession {
  time: string;
  title: string;
  location: string;
  isOnline: boolean;
}

interface DaySchedule {
  id: string;
  label: string;
  fullName: string;
  sessions: YogaSession[];
  dayIndex: number;
  image: string;
}

// Animation variants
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

const bubbleVariants = {
  hidden: { opacity: 0 },
  animate: {
    y: [0, -20, 0],
    scale: [1, 1.5, 1],
    opacity: [0.2, 0.5, 0.2],
    transition: {
      duration: 5,
      repeat: Infinity,
      repeatType: 'reverse' as const,
      ease: 'easeInOut',
    },
  },
};

const WeeklySchedule: React.FC = () => {
  // State for active tab
  const [activeTab, setActiveTab] = useState<string>('');
  const [isLoaded, setIsLoaded] = useState(false);

  // Define schedule data with properly handled image paths
  const schedule: DaySchedule[] = useMemo(
    () => [
      {
        id: 'monday',
        label: 'MON',
        fullName: 'Monday',
        dayIndex: 1,
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/prem-yoga-images/monday-yoga.webp`,
        sessions: [
          {
            time: '6:00am CDT',
            title: 'Yoga for All (ONLINE)',
            location: 'https://www.wellnessliving.com/rs/catalog-view.html?k_business=351406&id_sale=1&k_id=1707128',
            isOnline: true,
          },
          // Other sessions remain the same
          {
            time: '9:00am CDT',
            title: 'Yoga Level 2/3 (ONLINE)',
            location: 'https://www.wellnessliving.com/rs/catalog-view.html?k_business=351406&id_sale=1&k_id=1707128',
            isOnline: true,
          },
          {
            time: '4:30pm CDT',
            title: 'Yoga Level 2/3 (IN PERSON)',
            location: '1292 Bossy Boots Dr, Allen, TX 75013',
            isOnline: false,
          },
          {
            time: '5:30pm CDT',
            title: 'Yoga for All (ONLINE)',
            location: 'https://www.wellnessliving.com/rs/catalog-view.html?k_business=351406&id_sale=1&k_id=1707128',
            isOnline: true,
          },
          {
            time: '6:00pm CDT',
            title: 'Yoga for All (IN PERSON)',
            location: '1292 Bossy Boots Dr, Allen, TX 75013',
            isOnline: false,
          },
        ],
      },
      // Copy similar pattern for other days
      {
        id: 'tuesday',
        label: 'TUE',
        fullName: 'Tuesday',
        dayIndex: 2,
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/prem-yoga-images/tuesday-yoga.webp`,
        sessions: [
          {
            time: '6:00am CDT',
            title: 'Yoga for All (ONLINE)',
            location: 'https://www.wellnessliving.com/rs/catalog-view.html?k_business=351406&id_sale=1&k_id=1707128',
            isOnline: true,
          },
          {
            time: '5:30pm CDT',
            title: 'Yoga for All (ONLINE)',
            location: 'https://www.wellnessliving.com/rs/catalog-view.html?k_business=351406&id_sale=1&k_id=1707128',
            isOnline: true,
          },
          {
            time: '6:00pm CDT',
            title: 'Yoga for All (IN PERSON)',
            location: '1292 Bossy Boots Dr, Allen, TX 75013',
            isOnline: false,
          },
        ],
      },
      // Additional days follow the same pattern...
      {
        id: 'wednesday',
        label: 'WED',
        fullName: 'Wednesday',
        dayIndex: 3,
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/prem-yoga-images//wednesday-yoga.webp`,
        sessions: [
          {
            time: '6:00am CDT',
            title: 'Yoga for All (ONLINE)',
            location: 'https://www.wellnessliving.com/rs/catalog-view.html?k_business=351406&id_sale=1&k_id=1707128',
            isOnline: true,
          },
          {
            time: '9:00am CDT',
            title: 'Yoga Level 2/3 (ONLINE)',
            location: 'https://www.wellnessliving.com/rs/catalog-view.html?k_business=351406&id_sale=1&k_id=1707128',
            isOnline: true,
          },
          {
            time: '5:30pm CDT',
            title: 'Yoga for All (ONLINE)',
            location: 'https://www.wellnessliving.com/rs/catalog-view.html?k_business=351406&id_sale=1&k_id=1707128',
            isOnline: true,
          },
          {
            time: '6:00pm CDT',
            title: 'Yoga for All (IN PERSON)',
            location: '1292 Bossy Boots Dr, Allen, TX 75013',
            isOnline: false,
          },
        ],
      },
      {
        id: 'thursday',
        label: 'THU',
        fullName: 'Thursday',
        dayIndex: 4,
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/prem-yoga-images/thursday-yoga.webp`,
        sessions: [
          {
            time: '6:00am CDT',
            title: 'Yoga for All (ONLINE)',
            location: 'https://www.wellnessliving.com/rs/catalog-view.html?k_business=351406&id_sale=1&k_id=1707128',
            isOnline: true,
          },
          {
            time: '5:30pm CDT',
            title: 'Yoga for All (ONLINE)',
            location: 'https://www.wellnessliving.com/rs/catalog-view.html?k_business=351406&id_sale=1&k_id=1707128',
            isOnline: true,
          },
          {
            time: '6:00pm CDT',
            title: 'Yoga for All (IN PERSON)',
            location: '1292 Bossy Boots Dr, Allen, TX 75013',
            isOnline: false,
          },
        ],
      },
      {
        id: 'friday',
        label: 'FRI',
        fullName: 'Friday',
        dayIndex: 5,
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/prem-yoga-images/friday-yoga.webp`,
        sessions: [
          {
            time: '6:00am CDT',
            title: 'Yoga for All (ONLINE)',
            location: 'https://www.wellnessliving.com/rs/catalog-view.html?k_business=351406&id_sale=1&k_id=1707128',
            isOnline: true,
          },
          {
            time: '9:00am CDT',
            title: 'Yoga Level 2/3 (ONLINE)',
            location: 'https://www.wellnessliving.com/rs/catalog-view.html?k_business=351406&id_sale=1&k_id=1707128',
            isOnline: true,
          },
          {
            time: '4:30pm CDT',
            title: 'Yoga Level 2/3 (IN PERSON)',
            location: '1292 Bossy Boots Dr, Allen, TX 75013',
            isOnline: false,
          },
          {
            time: '5:30pm CDT',
            title: 'Yoga for All (ONLINE)',
            location: 'https://www.wellnessliving.com/rs/catalog-view.html?k_business=351406&id_sale=1&k_id=1707128',
            isOnline: true,
          },
          {
            time: '6:00pm CDT',
            title: 'Yoga for All (IN PERSON)',
            location: '1292 Bossy Boots Dr, Allen, TX 75013',
            isOnline: false,
          },
        ],
      },
      {
        id: 'saturday',
        label: 'SAT',
        fullName: 'Saturday',
        dayIndex: 6,
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/prem-yoga-images/saturday-yoga.webp`,
        sessions: [
          {
            time: '6:00am CDT',
            title: 'Yoga for All (ONLINE)',
            location: 'https://www.wellnessliving.com/rs/catalog-view.html?k_business=351406&id_sale=1&k_id=1707128',
            isOnline: true,
          },
          {
            time: '9:00am CDT',
            title: 'Yoga for All (IN PERSON)',
            location: '1292 Bossy Boots Dr, Allen, TX 75013',
            isOnline: false,
          },
          {
            time: '9:00am CDT',
            title: 'Yoga for All (ONLINE)',
            location: 'https://www.wellnessliving.com/rs/catalog-view.html?k_business=351406&id_sale=1&k_id=1707128',
            isOnline: true,
          },
        ],
      },
      {
        id: 'sunday',
        label: 'SUN',
        fullName: 'Sunday',
        dayIndex: 0,
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/prem-yoga-images/sunday-yoga.webp`,
        sessions: [
          {
            time: '6:00am CDT',
            title: 'Yoga for All (ONLINE)',
            location: 'https://www.wellnessliving.com/rs/catalog-view.html?k_business=351406&id_sale=1&k_id=1707128',
            isOnline: true,
          },
          {
            time: '9:00am CDT',
            title: 'Yoga for All (IN PERSON)',
            location: '1292 Bossy Boots Dr, Allen, TX 75013',
            isOnline: false,
          },
        ],
      },
    ],
    [],
  );

  // Set the active tab based on the current day when component mounts
  useEffect(() => {
    const currentDate = new Date();
    const currentDayIndex = currentDate.getDay(); // Returns 0-6 (Sunday is 0)

    // Find the day that matches the current day
    const currentDay = schedule.find((day) => day.dayIndex === currentDayIndex);

    // Set the active tab to the current day, or default to the first day
    setActiveTab(currentDay ? currentDay.id : schedule[0].id);

    // Add a slight delay before showing animations to ensure smooth entrance
    setTimeout(() => {
      setIsLoaded(true);
    }, 100);
  }, [schedule]);

  const activeTabData = useMemo(() => schedule.find((day) => day.id === activeTab), [schedule, activeTab]);

  // Get default image for fallback
  const defaultImage = useMemo(() => '/prem-yoga-images/default-yoga.webp', []);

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
          Weekly Yoga & Wellness Schedule
        </motion.h2>
        <motion.p className="text-sm md:text-base mb-4 md:mb-6 text-primary" variants={itemVariants}>
          Join our temple&apos;s yoga and wellness sessions for physical and spiritual well-being.
        </motion.p>

        {/* Tabs Navigation - Mobile-friendly with all days visible */}
        <motion.div
          className="flex border-b border-gold mb-6 justify-center overflow-x-auto pb-1 whitespace-nowrap"
          variants={itemVariants}
        >
          {schedule.map((day) => (
            <motion.button
              key={day.id}
              onClick={() => setActiveTab(day.id)}
              className={`px-3 md:px-4 py-2 text-primaryDark font-medium relative text-sm md:text-xl ${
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

                <div className="my-4 pt-4">
                  {activeTabData?.sessions && activeTabData.sessions.length > 0 ? (
                    <div className="space-y-3">
                      {activeTabData.sessions.map((session, index) => (
                        <motion.div
                          key={`${session.time}-${index}`}
                          custom={index}
                          variants={sessionVariants}
                          initial="hidden"
                          animate="visible"
                          className={`p-3 md:p-4 border-b border-b-primary border-dashed`}
                        >
                          <div className="flex flex-col md:flex-row md:items-center justify-between font-marcellus">
                            <div className="mb-2 md:mb-0 text-left">
                              <p className="text-primary-text text-xs md:text-sm">{session.time}</p>
                              <h4 className="font-medium text-primaryDark text-sm md:text-base">{session.title}</h4>
                              <p className="text-gray-600 text-xs">
                                {session.location.startsWith('http') ? (
                                  <a
                                    href={session.location}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline hover:text-primary transition-colors"
                                  >
                                    View Location/Link
                                  </a>
                                ) : (
                                  session.location
                                )}
                              </p>
                            </div>

                            <div className="flex items-center mt-2 md:mt-0">
                              <div className="flex items-center">
                                {session.isOnline ? (
                                  <span className="inline-flex items-center px-2 md:px-2.5 py-0.5 rounded-full text-xs font-medium bg-primaryLight text-primaryDark">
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
                                        d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                                      />
                                    </svg>
                                    <span className="text-xs">Online</span>
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center px-2 md:px-2.5 py-0.5 rounded-full text-xs font-medium bg-white50 text-gold">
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
                                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                      />
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                      />
                                    </svg>
                                    <span className="text-xs">In Person</span>
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 italic">No sessions scheduled for this day.</p>
                  )}
                </div>
              </div>

              {/* Right side - Image - Fixed for mobile */}
              <div className="w-full md:w-1/2 h-64 md:h-[400px] mt-4 md:mt-0 relative">
                {/* Using Next.js Image component with proper responsive setup */}
                <div className="w-full h-full relative rounded-lg md:rounded-3xl overflow-hidden">
                  <img
                    src={activeTabData?.image || defaultImage}
                    alt={`${activeTabData?.fullName} Yoga Session`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Decorative background elements - now properly sized for mobile */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        {/* Top right bubble */}
        <motion.div
          className="absolute top-10 right-10 md:right-20 w-16 md:w-20 h-16 md:h-20 rounded-full bg-gold/40 flex items-center justify-center z-10"
          variants={bubbleVariants}
          initial="hidden"
          animate="animate"
        >
          <span className="text-primaryDark text-xs md:text-sm font-medium">Breathe</span>
        </motion.div>

        {/* Bottom left bubble */}
        <motion.div
          className="absolute bottom-10 left-5 md:left-10 w-16 md:w-20 h-16 md:h-20 rounded-full bg-gold/80 flex items-center justify-center z-10"
          variants={bubbleVariants}
          initial="hidden"
          animate="animate"
        >
          <span className="text-primaryDark text-xs md:text-sm font-medium -z-1">Relax</span>
        </motion.div>

        {/* Additional bubbles - properly sized for mobile */}
        <motion.div
          className="absolute top-32 left-3 md:left-5 w-10 md:w-12 h-10 md:h-12 rounded-full bg-primaryDark flex items-center justify-center z-10"
          animate={{
            y: [0, 15, 0],
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            repeatType: 'reverse' as const,
            delay: 0.5,
          }}
        >
          <span className="text-primary text-xs md:text-sm font-medium -z-1">Mindful</span>
        </motion.div>

        <motion.div
          className="absolute bottom-40 right-3 md:right-5 w-12 md:w-14 h-12 md:h-14 rounded-full bg-primaryDark flex items-center justify-center z-10"
          animate={{
            y: [0, -10, 0],
            scale: [1, 1.3, 1],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            repeatType: 'reverse' as const,
            delay: 1.5,
          }}
        >
          <span className="text-white text-xs md:text-sm font-medium -z-1">Flow</span>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default WeeklySchedule;
