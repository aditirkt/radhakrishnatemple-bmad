'use client';

import React from 'react';

import { ReactNode, useEffect, useRef } from 'react';
import { useMediaQuery } from 'react-responsive';
import Image from 'next/image';
import { motion, useTransform, useScroll } from 'framer-motion';
import { format } from 'date-fns';
// Import as GsapAnimation to fix import/no-named-as-default warning
import GsapAnimation from 'gsap';

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return format(date, 'EEE do MMMM, yyyy - h a');
};

// Define a more specific type for Content items
interface ContentItem {
  __component: string;
  Title: string;
  [key: string]: unknown;
}

interface DescriptionProps {
  eventData: {
    EventTitle: ReactNode;
    EventDescription: string;
    StartTime?: string;
    EndTime?: string | null;
    Venue?: {
      city: string;
      address: string;
      country: {
        name: string;
        shortName: string;
      };
      latitude: number;
      longitude: number;
    };
    Content?: Array<ContentItem>;
  };
  eventSlug?: string;
}

const MobileDescriptionSection = () => {
  return (
    <div className="flex gap-4">
      <div className="w-1/2 overflow-hidden rounded-lg shadow-lg">
        <Image
          src={process.env.NEXT_PUBLIC_IMAGE_URL + `/images/description-section-1.jpg`}
          alt="Speaker"
          width={288}
          height={384}
          objectFit="cover"
          priority
        />
      </div>
      <div className="w-1/2 overflow-hidden rounded-lg shadow-lg">
        <Image
          src={process.env.NEXT_PUBLIC_IMAGE_URL + `/images/description-section-2.JPG`}
          alt="Speaker"
          width={288}
          height={384}
          objectFit="cover"
          priority
        />
      </div>
    </div>
  );
};

const DescriptionSection: React.FC<DescriptionProps> = ({ eventData }) => {
  const ref = useRef(null);
  const textRef = useRef<HTMLDivElement>(null);
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const rotateLeft = useTransform(scrollYProgress, [0, 1], [-10, 0]);
  const rotateRight = useTransform(scrollYProgress, [0, 1], [10, 0]);

  useEffect(() => {
    if (textRef.current) {
      GsapAnimation.fromTo(
        textRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 2.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        },
      );
    }
  }, []);

  if (!eventData) {
    return <div className="mt-8 text-center">Loading event description...</div>;
  }

  return (
    <>
      <section ref={ref} className="flex justify-center bg-primaryLight px-6 py-16" id="about">
        <div className="flex max-w-6xl flex-col items-center gap-14 md:flex-row">
          {/* Left Image Section */}
          <div className="relative md:h-60 md:w-full lg:h-80 lg:w-60">
            {isMobile ? (
              <MobileDescriptionSection />
            ) : (
              <div>
                <motion.div
                  className="absolute left-0 top-0 h-full w-full overflow-hidden rounded-lg shadow-lg"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, ease: 'easeInOut' }}
                >
                  <Image
                    src={process.env.NEXT_PUBLIC_IMAGE_URL + `/images/description-section-1.jpg`}
                    alt="Speaker"
                    width={288}
                    height={384}
                    objectFit="cover"
                    priority
                  />
                </motion.div>

                <motion.div
                  className="absolute -left-14 top-0 h-full w-full overflow-hidden rounded-lg shadow-lg"
                  style={{ rotate: rotateLeft }}
                  transition={{ duration: 0.8, ease: 'easeInOut' }}
                >
                  <Image
                    src={process.env.NEXT_PUBLIC_IMAGE_URL + `/images/description-section-2.JPG`}
                    alt="Speaker"
                    width={288}
                    height={384}
                    objectFit="cover"
                    priority
                  />
                </motion.div>
              </div>
            )}
          </div>

          {/* Text Content */}
          <div ref={textRef} className="flex-1 text-center md:text-left">
            <h3 className="text-lg font-semibold uppercase text-gold">Join Us</h3>
            <h2 className="text-3xl font-bold text-gray-800 lg:my-2">{eventData.EventTitle}</h2>
            <div className="font-sans text-black">
              <div dangerouslySetInnerHTML={{ __html: eventData.EventDescription }} />
            </div>
          </div>

          {/* Right Image Section */}
          <div className="relative md:h-60 md:w-full lg:h-80 lg:w-60">
            {isMobile ? (
              <div className="flex gap-4">
                <div className="w-1/2 overflow-hidden rounded-lg shadow-lg">
                  <Image
                    src={process.env.NEXT_PUBLIC_IMAGE_URL + `/images/description-section-3.jpg`}
                    alt="Speaker"
                    width={288}
                    height={384}
                    objectFit="cover"
                    priority
                  />
                </div>
                <div className="w-1/2 overflow-hidden rounded-lg shadow-lg">
                  <Image
                    src={process.env.NEXT_PUBLIC_IMAGE_URL + `/images/description-section-4.jpg`}
                    alt="Speaker"
                    width={288}
                    height={384}
                    objectFit="cover"
                    priority
                  />
                </div>
              </div>
            ) : (
              <>
                <motion.div
                  className="absolute left-0 top-0 h-full w-full overflow-hidden rounded-lg shadow-lg"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, ease: 'easeInOut' }}
                >
                  <Image
                    src={process.env.NEXT_PUBLIC_IMAGE_URL + `/images/description-section-3.jpg`}
                    alt="Speaker"
                    width={288}
                    height={384}
                    objectFit="cover"
                    priority
                  />
                </motion.div>

                <motion.div
                  className="absolute left-14 top-0 h-full w-full overflow-hidden rounded-lg shadow-lg"
                  style={{ rotate: rotateRight }}
                  transition={{ duration: 0.8, ease: 'easeInOut' }}
                >
                  <Image
                    src={process.env.NEXT_PUBLIC_IMAGE_URL + `/images/description-section-4.jpg`}
                    alt="Speaker"
                    width={288}
                    height={384}
                    objectFit="cover"
                    priority
                  />
                </motion.div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Event Info Section */}
      <section className="bg-primaryLight pb-16 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <div className="rounded-2xl bg-white p-6 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800">
              <span className="font-semibold">{eventData.StartTime ? formatDate(eventData.StartTime) : 'TBD'} </span>{' '}
              {eventData.EndTime && (
                <>
                  <span className="text-[16px] text-primary"> to </span>
                  <span className="font-semibold">{formatDate(eventData.EndTime)}</span>
                </>
              )}
            </h3>
            <p className="mt-2 text-lg text-gray-700">
              Location:{' '}
              <a
                href={
                  eventData.Venue?.latitude && eventData.Venue?.longitude
                    ? `https://www.google.com/maps?q=${eventData.Venue.latitude},${eventData.Venue.longitude}`
                    : 'https://goo.gl/maps/WyM6GqFJLcZ7sG6f7'
                }
                target="_blank"
                rel="noopener noreferrer"
                className="relative group text-primary hover:underline"
              >
                {eventData.Venue?.address ?? 'Venue details coming soon'}

                <span className="absolute left-0 top-full w-max rounded-md bg-white px-2 py-1 text-sm text-gray-800 shadow-md opacity-0 transition-opacity group-hover:opacity-100">
                  Show on Google Maps
                </span>
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default DescriptionSection;
