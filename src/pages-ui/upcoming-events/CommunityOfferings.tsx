"use client";

import Link from "next/link";
import Image from "next/image";

export const CommunityOfferings = () => {
  // Array of community offering events
  const communityEvents = [
    {
      id: 1,
      title: "Kirtans or Sunderkand at Home",
      dateText: "February 2024 - December 2025",
      dateRange: "05 - 31 Feb 2024 - Dec 2025",
      time: "(Mon) - (Wed) 09:00 am - 09:00 pm",
      location: "Radha Krishna Temple",
      address: "1450 N Watters Rd Allen, TX, 75013",
      link: "https://www.radhakrishnatemple.net/kirtan-at-home",
      image: "/images/kirtans.jpg",
      hasLink: true,
    },
    {
      id: 2,
      title: "Art Classes",
      dateText: "Every Sunday",
      dateRange: "Weekly",
      time: "1:30 pm - 2:30 pm",
      location: "Radha Krishna Temple",
      address: "1450 North Watters Road, Allen, TX 75013",
      link: "https://lp.constantcontactpages.com/ev/reg/fx2ut93",
      image: "/images/art-classes.jpg",
      hasLink: true,
    },
    {
      id: 3,
      title: "Bal Mukund Varshikotsav - Annual Day",
      dateText: "May 18, 2025",
      dateRange: "18 May 2025",
      time: "10:30 am - 12:30 pm",
      location: "Radha Krishna Temple",
      address: "1450 North Watters Road, Allen, TX 75013",
      image: "/images/varshikotsav.jpg",
      hasLink: false,
    },
  ];

  return (
    <>
      <section
        id="Community_Offerings"
        className="bg-white50 py-12 md:py-14 lg:py-10 relative text-[#2c2c2]"
      >
        <h2
          data-aos="fade-up"
          className="font-[Marcellus] text-[32px] md:text-[40px] lg:text-[45px] leading-tight text-center mb-10"
        >
          Community{" "}
          <span className="text-[#c99b24] md:text-[#c99b24] underline italic">
            Offerings
          </span>
        </h2>

        <div className="max-w-7xl mx-auto px-4">
          {communityEvents.map((event, index) => (
            <div
              key={event.id}
              data-aos="fade-up"
              data-aos-delay={(index + 1) * 100}
              className="flex flex-col md:flex-row items-start justify-between mb-12 pb-12 border-b border-gold"
            >
              <div className="md:w-1/2 pr-8">
                {/* Enhanced Event Title with decorative elements */}
                <h3 className="text-3xl font-bold text-[#2c2c2c] mb-5 relative pl-4 border-l-4 border-[#c99b24]">
                  <span className="block transform transition-all duration-300 hover:translate-x-1">
                    {event.title}
                  </span>
                </h3>

                {/* Enhanced Date Display */}
                <div className="flex items-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-[#c99b24] mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <p className="text-xl text-[#c99b24] font-medium">
                    {event.dateText}
                  </p>
                </div>

                {/* Enhanced Location and Time Display */}
                <div className="mb-6">
                  <div className="flex items-start mb-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-[#c99b24] mr-2 mt-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <div>
                      <p className="font-medium">{event.time}</p>
                    </div>
                  </div>

                  <div className="flex items-start mb-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-[#c99b24] mr-2 mt-1"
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
                    <div>
                      <p className="font-medium">{event.location}</p>
                      <p className="text-gray-600 mt-1 pl-1 border-l-2 border-gold">
                        {event.address}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Registration Button - Only show if event has a link */}
                {event.hasLink && event.link && (
                  <Link
                    href={event.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-[#c99b24] text-white py-2 px-6 rounded-md hover:bg-[#2c2c2] transition-colors duration-300 font-medium"
                  >
                    Learn More →
                  </Link>
                )}
              </div>

              {/* Event Image with consistent height and hover effect */}
              <div className="w-full md:w-1/2 mt-6 md:mt-0 overflow-hidden rounded-lg shadow-md">
                <div className="relative w-full h-64 md:h-80 transform transition-all duration-700 ease-out hover:scale-105">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority={index === 0}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};
