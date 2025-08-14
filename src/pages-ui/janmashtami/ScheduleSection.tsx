'use client';

import React from 'react';

const scheduleData = [
  {
    day: 'Thursday',
    date: 'Aug 14',
    sessions: [
      {
        time: '5:30 PM - 7:00 PM',
        title: 'Kids Fancy Dress Competition (Walk-ins only)',
        type: 'In Person',
      },
      {
        time: '7:00 PM - 8:00 PM',
        title: 'Kids Kirtan',
        type: 'In Person',
      },
      {
        time: '5:30 PM - 8:00 PM',
        title: 'Kids Games & Jhankis',
        type: 'In Person',
      },
    ],
  },
  {
    day: 'Friday',
    date: 'Aug 15',
    sessions: [
      {
        time: '5:00 PM - 6:00 PM and 6:00 PM - 7:00 PM',
        title: 'Krishna Jhoolan Making Workshop',
        type: 'In Person',
      },

      {
        time: '5:00 PM - 7:00 PM',
        title: 'Kids Games',
        type: 'In Person',
      },
      {
        time: '7:00 PM - 8:00 PM',
        title: 'Krishna Leela Cultural Program',
        type: 'In Person',
      },
    ],
  },
  {
    day: 'Saturday',
    date: 'Aug 16',
    sessions: [
      {
        time: '10:00 AM - 11:00 AM',
        title: 'Online Interactive Session',
        type: 'Online',
      },
      {
        time: '10:30 AM - 12:00 PM',
        title: 'Krishna Abhishek',
        type: 'In Person',
      },
      {
        time: '10:30 AM onwards',
        title: 'Group Kirtans',
        type: 'In Person',
      },
      {
        time: '1:00 PM - 4:00 PM',
        title: 'Janmashtami Special Open Stage',
        type: 'In Person',
      },
      {
        time: '5:00 PM - 9:00 PM',
        title: 'Janmashtami Family Corner - Kids Games, Jhankis, Food Stalls, etc.',
        type: 'In Person',
      },

      {
        time: '6 PM starts',
        title: 'Krishna Abhishek',
        type: 'In Person',
      },
      {
        time: '7:00 PM - midnight',
        title:
          'Special Janmashtami Celebration - Krishna Jhoolan, Kirtans, Midnight Celebration with Cake Cutting, Midnight Aarti & Archana, Cultural Program',
        type: 'In Person & Online',
      },
    ],
  },
  {
    day: 'Sunday',
    date: 'Aug 17',
    sessions: [
      {
        time: '10:30 AM - 12:30 PM',
        title: 'Janmashtami Special Sunday Satsang with Swami Mukundananda',
        type: 'In Person & Online',
      },
      {
        time: '6:00 PM starts',
        title: 'Cultural Program',
        type: 'In Person',
      },
      {
        time: '6:00 PM starts',
        title: 'Bhakti Beats',
        type: 'In Person',
      },
      {
        time: '7:00 PM',
        title: 'Dahi Handi Celebration',
        type: 'In Person',
      },

      {
        time: '8:00 PM',
        title: 'Fancy Dress results - Winner Announcements',
        type: 'In Person',
      },
    ],
  },
];

const badgeClass = (type: string) => {
  if (type === 'Online') {
    return 'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-primaryLight text-primaryDark border border-primary/30 ml-2';
  } else if (type === 'In Person & Online') {
    return 'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-primaryLight text-primaryDark border border-primary/30 ml-2';
  } else {
    return 'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gold/20 text-gold border border-gold/40 ml-2';
  }
};

const ScheduleSection = () => {
  return (
    <section className="py-8 bg-primaryLight" id="schedule">
      <div className="container mx-auto px-2 max-w-6xl">
        <h2
          data-animate="fadeInUp"
          data-delay="0.2"
          data-duration="1.0"
          className="mb-8 text-center text-3xl font-bold text-primary md:text-6xl text-marcellus"
        >
          Event Schedule
        </h2>
        <div
          data-animate="fadeInUp"
          data-delay="0.4"
          data-duration="1.0"
          className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6"
        >
          {/* Thursday */}
          <div
            data-animate="fadeInLeft"
            data-delay="0.6"
            data-duration="0.8"
            className="bg-white rounded-[30px] shadow-md p-2 lg:p-3 border border-gold/20 hover:shadow-lg transition-shadow duration-300"
          >
            <div className="mb-3 pb-3 border-b border-gold/30">
              <div className="flex flex-col items-start">
                <span className="block text-lg md:text-xl lg:text-2xl font-marcellus text-primaryDark font-semibold tracking-wide mb-1">
                  {scheduleData[0].day}
                </span>
                <span className="block text-sm md:text-base text-primary font-satoshi-medium tracking-wider uppercase">
                  {scheduleData[0].date}
                </span>
              </div>
            </div>
            <div className="divide-y divide-dashed divide-gold/60">
              {scheduleData[0].sessions.map((session, idx) => (
                <div
                  key={idx}
                  data-animate="fadeInUp"
                  data-delay={`${0.8 + idx * 0.1}`}
                  data-duration="0.6"
                  className="py-1.5 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-1"
                >
                  <div className="flex-1">
                    <div className="text-primary font-satoshi-regular text-xs mb-0.5">{session.time}</div>
                    <div className="font-marcellus text-xs md:text-sm text-gray-800 mb-0.5 leading-tight">
                      {session.title}
                    </div>
                    <div className="text-xs text-gray-500 flex items-center justify-end">
                      <span className={badgeClass(session.type)}>
                        {session.type === 'Online' ? (
                          <>
                            <svg
                              className="inline w-3 h-3 mr-1"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                              />
                            </svg>
                            Online
                          </>
                        ) : session.type === 'In Person & Online' ? (
                          <>
                            <svg
                              className="inline w-3 h-3 mr-1"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                            </svg>
                            <svg
                              className="inline w-3 h-3 ml-1 mr-1"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                              />
                            </svg>
                            In Person & Online
                          </>
                        ) : (
                          <>
                            <svg
                              className="inline w-3 h-3 mr-1"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                            </svg>
                            In Person
                          </>
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Friday */}
          <div
            data-animate="fadeInRight"
            data-delay="0.6"
            data-duration="0.8"
            className="bg-white rounded-[30px] shadow-md p-2 lg:p-3 border border-gold/20 hover:shadow-lg transition-shadow duration-300"
          >
            <div className="mb-3 pb-3 border-b border-gold/30">
              <div className="flex flex-col items-start">
                <span className="block text-lg md:text-xl lg:text-2xl font-marcellus text-primaryDark font-semibold tracking-wide mb-1">
                  {scheduleData[1].day}
                </span>
                <span className="block text-sm md:text-base text-primary font-satoshi-medium tracking-wider uppercase">
                  {scheduleData[1].date}
                </span>
              </div>
            </div>
            <div className="divide-y divide-dashed divide-gold/60">
              {scheduleData[1].sessions.map((session, idx) => (
                <div
                  key={idx}
                  data-animate="fadeInUp"
                  data-delay={`${0.8 + idx * 0.1}`}
                  data-duration="0.6"
                  className="py-1.5 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-1"
                >
                  <div className="flex-1">
                    <div className="text-primary font-satoshi-regular text-xs mb-0.5">{session.time}</div>
                    <div className="font-marcellus text-xs md:text-sm text-gray-800 mb-0.5 leading-tight">
                      {session.title}
                    </div>
                    <div className="text-xs text-gray-500 flex items-center justify-end">
                      <span className={badgeClass(session.type)}>
                        {session.type === 'Online' ? (
                          <>
                            <svg
                              className="inline w-3 h-3 mr-1"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                              />
                            </svg>
                            Online
                          </>
                        ) : session.type === 'In Person & Online' ? (
                          <>
                            <svg
                              className="inline w-3 h-3 mr-1"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                            </svg>
                            <svg
                              className="inline w-3 h-3 ml-1 mr-1"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                              />
                            </svg>
                            In Person & Online
                          </>
                        ) : (
                          <>
                            <svg
                              className="inline w-3 h-3 mr-1"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                            </svg>
                            In Person
                          </>
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Saturday */}
          <div
            data-animate="fadeInLeft"
            data-delay="0.8"
            data-duration="0.8"
            className="bg-white rounded-[30px] shadow-md p-2 lg:p-3 border border-gold/20 hover:shadow-lg transition-shadow duration-300"
          >
            <div className="mb-3 pb-3 border-b border-gold/30">
              <div className="flex flex-col items-start">
                <span className="block text-lg md:text-xl lg:text-2xl font-marcellus text-primaryDark font-semibold tracking-wide mb-1">
                  {scheduleData[2].day}
                </span>
                <span className="block text-sm md:text-base text-primary font-satoshi-medium tracking-wider uppercase">
                  {scheduleData[2].date}
                </span>
              </div>
            </div>
            <div className="divide-y divide-dashed divide-gold/60">
              {scheduleData[2].sessions.map((session, idx) => (
                <div
                  key={idx}
                  data-animate="fadeInUp"
                  data-delay={`${1.0 + idx * 0.1}`}
                  data-duration="0.6"
                  className="py-1.5 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-1"
                >
                  <div className="flex-1">
                    <div className="text-primary font-satoshi-regular text-xs mb-0.5">{session.time}</div>
                    <div className="font-marcellus text-xs md:text-sm text-gray-800 mb-0.5 leading-tight">
                      {session.title}
                    </div>
                    <div className="text-xs text-gray-500 flex items-center justify-end">
                      <span className={badgeClass(session.type)}>
                        {session.type === 'Online' ? (
                          <>
                            <svg
                              className="inline w-3 h-3 mr-1"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                              />
                            </svg>
                            Online
                          </>
                        ) : session.type === 'In Person & Online' ? (
                          <>
                            <svg
                              className="inline w-3 h-3 mr-1"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                            </svg>
                            <svg
                              className="inline w-3 h-3 ml-1 mr-1"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                              />
                            </svg>
                            In Person & Online
                          </>
                        ) : (
                          <>
                            <svg
                              className="inline w-3 h-3 mr-1"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                            </svg>
                            In Person
                          </>
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sunday */}
          <div
            data-animate="fadeInRight"
            data-delay="0.8"
            data-duration="0.8"
            className="bg-white rounded-[30px] shadow-md p-2 lg:p-3 border border-gold/20 hover:shadow-lg transition-shadow duration-300"
          >
            <div className="mb-3 pb-3 border-b border-gold/30">
              <div className="flex flex-col items-start">
                <span className="block text-lg md:text-xl lg:text-2xl font-marcellus text-primaryDark font-semibold tracking-wide mb-1">
                  {scheduleData[3].day}
                </span>
                <span className="block text-sm md:text-base text-primary font-satoshi-medium tracking-wider uppercase">
                  {scheduleData[3].date}
                </span>
              </div>
            </div>
            <div className="divide-y divide-dashed divide-gold/60">
              {scheduleData[3].sessions.map((session, idx) => (
                <div
                  key={idx}
                  data-animate="fadeInUp"
                  data-delay={`${1.0 + idx * 0.1}`}
                  data-duration="0.6"
                  className="py-1.5 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-1"
                >
                  <div className="flex-1">
                    <div className="text-primary font-satoshi-regular text-xs mb-0.5">{session.time}</div>
                    <div className="font-marcellus text-xs md:text-sm text-gray-800 mb-0.5 leading-tight">
                      {session.title}
                    </div>
                    <div className="text-xs text-gray-500 flex items-center justify-end">
                      <span className={badgeClass(session.type)}>
                        {session.type === 'Online' ? (
                          <>
                            <svg
                              className="inline w-3 h-3 mr-1"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                              />
                            </svg>
                            Online
                          </>
                        ) : session.type === 'In Person & Online' ? (
                          <>
                            <svg
                              className="inline w-3 h-3 mr-1"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                            </svg>
                            <svg
                              className="inline w-3 h-3 ml-1 mr-1"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                              />
                            </svg>
                            In Person & Online
                          </>
                        ) : (
                          <>
                            <svg
                              className="inline w-3 h-3 mr-1"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                            </svg>
                            In Person
                          </>
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScheduleSection;
