'use client';
import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

interface YogaSession {
  time: string;
  title: string;
  instructor: string;
  location: string;
  isOnline: boolean;
}

interface DaySchedule {
  id: string;
  label: string;
  fullName: string; // Added full name
  sessions: YogaSession[];
  dayIndex: number;
  image: string;
}

// Animation variants - defined outside component to prevent re-creation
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

const WeeklySchedule: React.FC = () => {
  // State for active tab
  const [activeTab, setActiveTab] = useState<string>('');
  const [isLoaded, setIsLoaded] = useState(false);

  // Define schedule data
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
            instructor: 'Dale Rafferty',
            location: 'Prem Yoga & Wellness',
            isOnline: true,
          },
          {
            time: '9:00am CDT',
            title: 'Yoga Level 2/3 (ONLINE)',
            instructor: 'Devi',
            location: 'Prem Yoga & Wellness',
            isOnline: true,
          },
          {
            time: '4:30pm CDT',
            title: 'Yoga Level 2/3 (IN PERSON)',
            instructor: 'Devi',
            location: 'Prem Yoga & Wellness',
            isOnline: false,
          },
          {
            time: '5:30pm CDT',
            title: 'Yoga for All (ONLINE)',
            instructor: 'Prakruti Chelluri',
            location: 'Prem Yoga & Wellness',
            isOnline: true,
          },
          {
            time: '6:00pm CDT',
            title: 'Yoga for All (IN PERSON)',
            instructor: 'Alternate Teacher',
            location: 'Prem Yoga & Wellness',
            isOnline: false,
          },
        ],
      },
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
            instructor: 'Alternate Teacher',
            location: 'Prem Yoga & Wellness',
            isOnline: true,
          },
          {
            time: '5:30pm CDT',
            title: 'Yoga for All (ONLINE)',
            instructor: 'Anu Huang',
            location: 'Prem Yoga & Wellness',
            isOnline: true,
          },
          {
            time: '6:00pm CDT',
            title: 'Yoga for All (IN PERSON)',
            instructor: 'Alternate Teacher',
            location: 'Prem Yoga & Wellness',
            isOnline: false,
          },
        ],
      },
      {
        id: 'wednesday',
        label: 'WED',
        fullName: 'Wednesday',
        dayIndex: 3,
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/prem-yoga-images/wednesday-yoga.webp`,
        sessions: [
          {
            time: '6:00am CDT',
            title: 'Yoga for All (ONLINE)',
            instructor: 'Mrinal Desai',
            location: 'Prem Yoga & Wellness',
            isOnline: true,
          },
          {
            time: '9:00am CDT',
            title: 'Yoga Level 2/3 (ONLINE)',
            instructor: 'Devi',
            location: 'Prem Yoga & Wellness',
            isOnline: true,
          },
          {
            time: '5:30pm CDT',
            title: 'Yoga for All (ONLINE)',
            instructor: 'Komala Gopalakrishnan',
            location: 'Prem Yoga & Wellness',
            isOnline: true,
          },
          {
            time: '6:00pm CDT',
            title: 'Yoga for All (IN PERSON)',
            instructor: 'Alternate Teacher',
            location: 'Prem Yoga & Wellness',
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
            instructor: 'Arti Mahajan',
            location: 'Prem Yoga & Wellness',
            isOnline: true,
          },
          {
            time: '5:30pm CDT',
            title: 'Yoga for All (ONLINE)',
            instructor: 'Anu Huang',
            location: 'Prem Yoga & Wellness',
            isOnline: true,
          },
          {
            time: '6:00pm CDT',
            title: 'Yoga for All (IN PERSON)',
            instructor: 'Alternate Teacher',
            location: 'Prem Yoga & Wellness',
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
            instructor: 'Maruti',
            location: 'Prem Yoga & Wellness',
            isOnline: true,
          },
          {
            time: '9:00am CDT',
            title: 'Yoga Level 2/3 (ONLINE)',
            instructor: 'Devi',
            location: 'Prem Yoga & Wellness',
            isOnline: true,
          },
          {
            time: '4:30pm CDT',
            title: 'Yoga Level 2/3 (IN PERSON)',
            instructor: 'Devi',
            location: 'Prem Yoga & Wellness',
            isOnline: false,
          },
          {
            time: '5:30pm CDT',
            title: 'Yoga for All (ONLINE)',
            instructor: 'Sumit Banerjee',
            location: 'Prem Yoga & Wellness',
            isOnline: true,
          },
          {
            time: '6:00pm CDT',
            title: 'Yoga for All (IN PERSON)',
            instructor: 'Alternate Teacher',
            location: 'Prem Yoga & Wellness',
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
            instructor: 'Alternate Teacher',
            location: 'Prem Yoga & Wellness',
            isOnline: true,
          },
          {
            time: '9:00am CDT',
            title: 'Yoga for All (IN PERSON)',
            instructor: 'Shilpa Oswal',
            location: 'Prem Yoga & Wellness',
            isOnline: false,
          },
          {
            time: '9:00am CDT',
            title: 'Yoga for All (ONLINE)',
            instructor: 'Anu Huang',
            location: 'Prem Yoga & Wellness',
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
            instructor: 'Alternate Teacher',
            location: 'Prem Yoga & Wellness',
            isOnline: true,
          },
          {
            time: '9:00am CDT',
            title: 'Yoga for All (IN PERSON)',
            instructor: 'Devi',
            location: 'Prem Yoga & Wellness',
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
  const defaultImage = useMemo(() => `${process.env.NEXT_PUBLIC_IMAGE_URL}/prem-yoga-images/default-yoga.webp`, []);

  // Function to get current month and day
  const getCurrentMonthDay = () => {
    const currentDate = new Date();
    const month = currentDate.toLocaleString('en-US', { month: 'long' }).toUpperCase();
    const day = currentDate.getDate();
    return `${month} ${day}`;
  };

  return (
    <motion.section
      id="schedule"
      className="bg-primaryLight relative z-10 px-4 md:px-6 py-8 md:py-16 overflow-hidden"
      initial="hidden"
      animate={isLoaded ? 'visible' : 'hidden'}
      variants={containerVariants}
    >
      <div className="mx-auto max-w-5xl  text-center px-1 md:px-0">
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
          Join our temple's yoga and wellness sessions for physical and spiritual well-being.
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
            <div className="flex flex-col md:flex-row">
              {/* Left side - Image */}

              <div className="md:w-1/2 p-8 flex flex-col justify-center">
                <h2 className="text-4xl text-gray-800 font-serif mb-2">{activeTabData?.fullName}</h2>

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
                            </div>

                            <div className="flex items-center">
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
              {/* Right side - Event details */}
              <div className="md:w-1/2 rounded-[30px]">
                <Image
                  src={activeTabData?.image || defaultImage}
                  alt={`${activeTabData?.fullName} Session`}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover rounded-[30px]"
                  priority={activeTab === schedule[0].id}
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Decorative background elements for webflow-like effect */}
      <motion.div
        className="absolute top-10 right-10 w-16 h-16 rounded-full bg-gold opacity-20 hidden md:block"
        animate={{
          y: [0, 15, 0],
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
      />
      <motion.div
        className="absolute bottom-20 left-10 w-12 h-12 rounded-full bg-gold opacity-10 hidden md:block"
        animate={{
          y: [0, -20, 0],
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          repeatType: 'reverse',
          delay: 1,
        }}
      />
    </motion.section>
  );
};

export default WeeklySchedule;
