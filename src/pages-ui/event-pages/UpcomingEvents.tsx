"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { usePathname } from "next/navigation"; // Import to get current path

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Define types for the API response
interface EventVenue {
  city: string;
  address: string;
  country: {
    name: string;
    shortName: string;
  };
  latitude: number;
  longitude: number;
}

interface EventAttributes {
  WebsiteURL: string;
  ImageURL: string | null;
  BannerURL: string | null;
  EventTitle: string;
  EventSubtitle: string;
  EventDescription: string;
  StartTime: string;
  EndTime: string | null;
  EventLocation: string;
  EventType: string[];
  EventPlatform: string[];
  PricingType: string;
  IsRegistration: boolean;
  EventURLSlug: string | null;
  Venue: EventVenue;
}

interface Event {
  id: number;
  attributes: EventAttributes;
}

export const UpcomingEvents = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const pathname = usePathname(); // Get current path

  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Extract the current event slug from the URL path
  const getCurrentEventSlug = () => {
    // Extract the last part of the URL path
    const pathParts = pathname?.split("/").filter(Boolean);
    return pathParts?.length ? pathParts[pathParts.length - 1] : null;
  };

  useEffect(() => {
    // Initialize refs array
    cardsRef.current = cardsRef.current.slice(0, 3);
  }, []);

  useEffect(() => {
    const fetchUpcomingEvents = async () => {
      try {
        const currentDate = new Date().toISOString();

        // Start with the base URL
        const apiUrl = "https://prod-strapi.jkyog.org/api/appevents";

        // Add query parameters using standard format
        const queryParams = new URLSearchParams({
          populate: "*", // Populate all relations if needed
          sort: "StartTime:asc",
        });

        // Add platform filter
        queryParams.append("filters[EventPlatform][$containsi]", "RKT");

        // Add date filter for events with StartTime in the future or past but EndTime in the future
        queryParams.append("filters[$or][0][StartTime][$gte]", currentDate);
        queryParams.append("filters[$or][1][EndTime][$gte]", currentDate);

        const fullUrl = `${apiUrl}?${queryParams.toString()}`;
        console.log("Fetching from:", fullUrl);

        const response = await fetch(fullUrl);

        if (!response.ok) {
          throw new Error(
            `Failed to fetch upcoming events: ${response.status}`
          );
        }

        const responseData = await response.json();

        // Handle different possible response structures
        let eventsData: Event[] = [];

        if (Array.isArray(responseData)) {
          eventsData = responseData;
        } else if (responseData.data && Array.isArray(responseData.data)) {
          eventsData = responseData.data;
        } else {
          console.error("Unexpected API response structure:", responseData);
          throw new Error("Invalid API response structure");
        }

        // Additional client-side filtering
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        // Get current event slug
        const currentEventSlug = getCurrentEventSlug();

        const filteredEvents = eventsData.filter((event) => {
          // Must have RKT in platform
          const hasRKTPlatform =
            event.attributes?.EventPlatform &&
            Array.isArray(event.attributes.EventPlatform) &&
            event.attributes.EventPlatform.includes("RKT");

          if (!hasRKTPlatform) return false;

          // Check if this event is the current page event
          if (currentEventSlug) {
            // Check if the event URL contains the current slug
            if (event.attributes.EventURLSlug === currentEventSlug)
              return false;

            // Also check the WebsiteURL for the current slug
            if (
              event.attributes.WebsiteURL &&
              event.attributes.WebsiteURL.includes(currentEventSlug)
            ) {
              return false;
            }
          }

          const startTime = event.attributes.StartTime
            ? new Date(event.attributes.StartTime)
            : null;
          const endTime = event.attributes.EndTime
            ? new Date(event.attributes.EndTime)
            : null;
          const now = new Date();

          // Case 1: Has end time and it's in the future
          if (endTime && endTime > now) return true;

          // Case 2: No end time (ongoing event) but has a start time
          if (!endTime && startTime) {
            // Include if start time is in the future or within the last 30 days
            return startTime > thirtyDaysAgo;
          }

          // Case 3: Future start time
          if (startTime && startTime > now) return true;

          return false;
        });

        // Sort by StartTime
        const sortedEvents = filteredEvents.sort(
          (a, b) =>
            new Date(a.attributes.StartTime).getTime() -
            new Date(b.attributes.StartTime).getTime()
        );

        // Get only the top 3 events
        const topThreeEvents = sortedEvents.slice(0, 3);

        setEvents(topThreeEvents);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching events:", err);
        setError(
          err instanceof Error ? err.message : "An unknown error occurred"
        );
        setLoading(false);
      }
    };

    fetchUpcomingEvents();
  }, [pathname]); // Re-fetch when pathname changes

  // Animation setup
  useEffect(() => {
    // Ensure DOM elements are available
    if (
      !sectionRef.current ||
      !headingRef.current ||
      cardsRef.current.some((card) => !card)
    ) {
      return;
    }

    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];

    const ctx = gsap.context(() => {
      // Animate heading
      gsap.fromTo(
        headingRef.current,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      // Animate cards with stagger
      gsap.fromTo(
        cards,
        {
          y: 100,
          opacity: 0,
          scale: 0.95,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.2,
          duration: 1,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert(); // Clean up animations
  }, [events]);

  // Helper functions
  const formatDate = (startDate: string, endDate: string | null): string => {
    const start = new Date(startDate);

    const formatOptions: Intl.DateTimeFormatOptions = {
      month: "long",
      day: "numeric",
      year: "numeric",
    };

    if (!endDate) {
      return new Date(startDate).toLocaleDateString("en-US", formatOptions);
    }

    const end = new Date(endDate);

    if (
      start.getMonth() === end.getMonth() &&
      start.getFullYear() === end.getFullYear()
    ) {
      return `${start.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
      })} - ${end.toLocaleDateString("en-US", {
        day: "numeric",
        year: "numeric",
      })}`;
    }

    return `${start.toLocaleDateString(
      "en-US",
      formatOptions
    )} - ${end.toLocaleDateString("en-US", formatOptions)}`;
  };

  // Function to determine if venue address is available
  const hasValidAddress = (venue?: EventVenue): boolean => {
    return !!(venue && venue.address && venue.address.trim() !== "");
  };

  // Function to truncate text
  const truncateText = (text: string, maxLength: number): string => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  // Card ref callback
  const setCardRef = (el: HTMLDivElement | null, index: number) => {
    if (index < 3) {
      cardsRef.current[index] = el;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="Upcoming_Events"
      className="bg-primaryDark py-16 relative text-white"
    >
      <div className="max-w-7xl mx-auto px-4">
        <h2
          ref={headingRef}
          className="font-marcellus font-semibold text-4xl md:text-5xl leading-tight text-center mb-16 text-primary"
        >
          Upcoming Events
        </h2>

        {loading ? (
          <div className="text-center py-12 text-gray-400">
            Loading events...
          </div>
        ) : error ? (
          <div className="text-center py-12 text-red-500">
            Error loading events: {error}
          </div>
        ) : events.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event, index) => (
              <div
                key={event.id}
                ref={(el) => setCardRef(el, index)}
                className="flex flex-col overflow-hidden rounded-lg bg-[#2A1F18] h-full"
              >
                {/* Event Image */}
                <div className="relative w-full h-48">
                  <Image
                    src={
                      event.attributes.BannerURL ||
                      event.attributes.ImageURL ||
                      "/images/event-placeholder.jpg"
                    }
                    alt={event.attributes.EventTitle}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    unoptimized={true}
                  />
                </div>

                {/* Event Content */}
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-white mb-3 line-clamp-2">
                    {event.attributes.EventTitle}
                  </h3>

                  {/* Date */}
                  <div className="flex items-center mb-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-[#c99b24] mr-2 flex-shrink-0"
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
                    <span className="text-[#c99b24] text-sm">
                      {formatDate(
                        event.attributes.StartTime,
                        event.attributes.EndTime
                      )}
                    </span>
                  </div>

                  {/* Description - Only show on larger screens */}
                  <p className="text-gray-300 mb-4 text-sm line-clamp-8">
                    {event.attributes.EventDescription
                      ? truncateText(
                          event.attributes.EventDescription.replace(
                            /<[^>]*>?/gm,
                            ""
                          ),
                          500
                        )
                      : event.attributes.EventSubtitle
                      ? truncateText(event.attributes.EventSubtitle, 80)
                      : ""}
                  </p>

                  {/* Location Type */}
                  <div className="flex items-center mt-auto">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-[#c99b24] mr-2 flex-shrink-0"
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
                    <span className="text-[#c99b24] text-sm">
                      {event.attributes.EventLocation === "Both"
                        ? "Online & Temple"
                        : event.attributes.EventLocation === "Online"
                        ? "Online"
                        : "Temple"}
                    </span>

                    {/* Learn More Icon - Right aligned */}
                    <div className="ml-auto">
                      {event.attributes.WebsiteURL ? (
                        <Link
                          href={event.attributes.WebsiteURL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary hover:bg-brightGold transition-colors"
                          aria-label="Learn more about this event"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M14 5l7 7m0 0l-7 7m7-7H3"
                            />
                          </svg>
                        </Link>
                      ) : (
                        <button
                          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary hover:bg-brightGold transition-colors"
                          aria-label="Learn more about this event"
                          disabled
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M14 5l7 7m0 0l-7 7m7-7H3"
                            />
                          </svg>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-400">
            No upcoming events found.
          </div>
        )}
      </div>
    </section>
  );
};

export default UpcomingEvents;
