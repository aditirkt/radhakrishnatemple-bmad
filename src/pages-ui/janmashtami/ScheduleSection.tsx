'use client';

import React from 'react';

const scheduleData = [
  {
    day: 'Thursday',
    date: 'Aug 14',
    sessions: [
      {
        time: '5:30 PM - 8:00 PM',
        title: 'Fancy Dress Competition, Kids Kirtans, Jhankis & Games',
        location: '',
        type: 'In Person',
      },
    ],
  },
  {
    day: 'Friday',
    date: 'Aug 15',
    sessions: [
      {
        time: '6:00 PM - 8:00 PM',
        title: 'Kids Workshop',
        location: '',
        type: 'In Person',
      },
      {
        time: '7:00 PM - 8:00 PM',
        title: 'Krishna Leela Cultural Program',
        location: '',
        type: 'In Person',
      },
      {
        time: '7:00 PM - 8:00 PM',
        title: 'Bhajan Sandhya',
        location: '',
        type: 'In Person',
      },
      {
        time: '7:00 PM - 8:00 PM',
        title: 'Jhankis & Games',
        location: '',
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
        location: 'Zoom',
        type: 'Online',
      },
      {
        time: '10:00 AM - 11:00 AM',
        title: 'Krishna Abhishek',
        location: 'Prayer Hall',
        type: 'In Person',
      },
      {
        time: '2:00 PM - 5:00 PM',
        title: 'Open Stage',
        location: '',
        type: 'In Person',
      },
      {
        time: '6:00 PM - 7:00 PM',
        title: 'Kirtans',
        location: 'Prayer Hall',
        type: 'In Person',
      },
      {
        time: '6:00 PM - 7:00 PM',
        title: 'Bhakti Beats',
        location: 'CICE',
        type: 'In Person',
      },
      {
        time: '7:00 PM - midnight',
        title:
          'Kirtans, Jhoolan, Midnight Celebration with Cake Cutting, Abhishek (7:30 PM), Midnight Aarti & Archana, Cultural Programs & Leelas',
        location: 'Prayer Hall',
        type: 'In Person',
      },
    ],
  },
  {
    day: 'Sunday',
    date: 'Aug 17',
    sessions: [
      {
        time: '10:30 AM - 12:30 PM',
        title: 'Satsang with Swamiji',
        location: 'Prayer Hall',
        type: 'In Person',
      },
      {
        time: '6:30 PM - 7:15 PM',
        title: 'Cultural Program, Flash Mob, Bhakti Beats & Winner Announcements',
        location: '',
        type: 'In Person',
      },
      {
        time: '7:30 PM',
        title: 'Dahi Handi',
        location: '',
        type: 'In Person',
      },
    ],
  },
];

const scheduleImage = `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/schedule.jpg`;

const badgeClass = (type: string) =>
  type === 'Online'
    ? 'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-primaryLight text-primaryDark border border-primary/30 ml-2'
    : 'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gold/20 text-gold border border-gold/40 ml-2';

const ScheduleSection = () => (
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
        className="flex flex-col lg:flex-row items-stretch overflow-hidden gap-4"
      >
        {/* Left: All days and sessions */}
        <div className="flex-1 p-2 lg:p-3 flex flex-col justify-center space-y-3">
          {scheduleData.map((day, dayIdx) => (
            <div
              key={day.day}
              data-animate="fadeInLeft"
              data-delay={`${0.6 + dayIdx * 0.2}`}
              data-duration="0.8"
              className="bg-white rounded-[30px] shadow-md p-2 lg:p-3 border border-gold/20 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="mb-1">
                <span className="block text-base md:text-lg lg:text-xl font-marcellus text-primaryDark mb-0.5">
                  {day.day}
                </span>
                <span className="block text-xs text-primary font-satoshi-regular">{day.date}</span>
              </div>
              <div className="divide-y divide-dashed divide-gold/60">
                {day.sessions.map((session, idx) => (
                  <div
                    key={idx}
                    data-animate="fadeInUp"
                    data-delay={`${0.8 + dayIdx * 0.2 + idx * 0.1}`}
                    data-duration="0.6"
                    className="py-1.5 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-1"
                  >
                    <div className="flex-1">
                      <div className="text-primary font-satoshi-regular text-xs mb-0.5">{session.time}</div>
                      <div className="font-marcellus text-xs md:text-sm text-gray-800 mb-0.5 leading-tight">
                        {session.title}
                      </div>
                      <div className="text-xs text-gray-500 flex items-center justify-between">
                        <span>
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
                        </span>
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
          ))}
        </div>
        {/* Right: One large vertical image */}
        <div
          data-animate="fadeInRight"
          data-delay="0.6"
          data-duration="1.0"
          className="lg:w-2/5 flex items-center justify-center bg-primaryLight order-first lg:order-last"
        >
          <img
            src={scheduleImage}
            alt="Janmashtami Schedule"
            className="rounded-[30px] object-cover object-top w-full max-w-sm h-64 md:h-80 lg:h-[600px] m-3 lg:m-4 shadow-lg"
          />
        </div>
      </div>
    </div>
  </section>
);

export default ScheduleSection;
