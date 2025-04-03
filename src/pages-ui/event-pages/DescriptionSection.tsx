'use client';

import Image from 'next/image';
import { motion, useTransform, useScroll } from 'framer-motion';
import { ReactNode, useEffect, useRef } from 'react';
import { useMediaQuery } from 'react-responsive';
import { format } from 'date-fns';
import gsap from 'gsap';
import Link from 'next/link';

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return format(date, 'EEE do MMMM, yyyy - h a');
};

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
    Content?: Array<any>;
  };
  eventSlug?: string;
}

const MobileDescriptionSection = () => {
  return (
    <div className="flex gap-4">
      <div className="rounded-lg overflow-hidden shadow-lg w-1/2">
        <Image
          src={process.env.NEXT_PUBLIC_IMAGE_URL + `/images/description-section-1.jpg`}
          alt="Speaker"
          width={288}
          height={384}
          objectFit="cover"
          priority
        />
      </div>
      <div className="rounded-lg overflow-hidden shadow-lg w-1/2">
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

const DescriptionSection: React.FC<DescriptionProps> = ({ eventData, eventSlug = '' }) => {
  const ref = useRef(null);
  const textRef = useRef<HTMLDivElement>(null);
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const rotateLeft = useTransform(scrollYProgress, [0, 1], [-10, 0]);
  const rotateRight = useTransform(scrollYProgress, [0, 1], [10, 0]);

  if (!eventData) {
    return <div className="text-center mt-8">Loading event description...</div>;
  }

  useEffect(() => {
    if (textRef.current) {
      gsap.fromTo(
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

  const isChaitraNavratri = eventSlug === 'chaitra-navratri';
  const bgImage = `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/chandi-havan.jpg`;

  return (
    <>
      <section ref={ref} className="bg-primaryLight py-16 px-6 flex justify-center" id="about">
        <div className="max-w-6xl flex flex-col md:flex-row items-center gap-14">
          {/* Left Image Section */}
          <div className="relative lg:w-60 lg:h-80 md:h-60 md:w-full">
            {isMobile ? (
              <MobileDescriptionSection />
            ) : (
              <div>
                <motion.div
                  className="absolute top-0 left-0 w-full h-full rounded-lg overflow-hidden shadow-lg"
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
                  className="absolute top-0 -left-14 w-full h-full rounded-lg overflow-hidden shadow-lg"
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
          <div className="text-center md:text-left flex-1">
            <h3 className="text-lg text-gold uppercase font-semibold">Join Us</h3>
            <h2 className="text-3xl font-bold text-gray-800 lg:my-2">{eventData.EventTitle}</h2>
            <div className="text-black font-sans">
              <div dangerouslySetInnerHTML={{ __html: eventData.EventDescription }} />
            </div>
          </div>

          {/* Right Image Section */}
          <div className="relative lg:w-60 lg:h-80 md:w-full md:h-60">
            {isMobile ? (
              <div className="flex gap-4">
                <div className="rounded-lg overflow-hidden shadow-lg w-1/2">
                  <Image
                    src={process.env.NEXT_PUBLIC_IMAGE_URL + `/images/description-section-3.jpg`}
                    alt="Speaker"
                    width={288}
                    height={384}
                    objectFit="cover"
                    priority
                  />
                </div>
                <div className="rounded-lg overflow-hidden shadow-lg w-1/2">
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
                  className="absolute top-0 left-0 w-full h-full rounded-lg overflow-hidden shadow-lg"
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
                  className="absolute top-0 left-14 w-full h-full rounded-lg overflow-hidden shadow-lg"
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
      <section className="bg-primaryLight text-center pb-16">
        <div className="max-w-3xl mx-auto px-6">
          <div className="bg-white p-6 shadow-lg rounded-2xl">
            <h3 className="text-2xl font-bold text-gray-800">
              <span className="font-semibold">{eventData.StartTime ? formatDate(eventData.StartTime) : 'TBD'} </span>{' '}
              {eventData.EndTime && (
                <>
                  <span className="text-[16px] text-primary"> to </span>
                  <span className="font-semibold">{formatDate(eventData.EndTime)}</span>
                </>
              )}
            </h3>
            <p className="text-lg text-gray-700 mt-2">
              Location:{' '}
              <a
                href={
                  eventData.Venue?.latitude && eventData.Venue?.longitude
                    ? `https://www.google.com/maps?q=${eventData.Venue.latitude},${eventData.Venue.longitude}`
                    : 'https://goo.gl/maps/WyM6GqFJLcZ7sG6f7'
                }
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline relative group"
              >
                {eventData.Venue?.address ?? 'Venue details coming soon'}

                <span className="absolute left-0 top-full w-max bg-white text-gray-800 text-sm px-2 py-1 rounded-md shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
                  Show on Google Maps
                </span>
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* CONDITIONAL RENDERING BASED ON EVENT TYPE */}
      {isChaitraNavratri ? (
        // Static Chaitra Navratri Content
        <>
          <section className="relative bg-white50 text-primaryDark pt-28 px-4 flex flex-col items-center">
            <div
              className="relative z-10 flex flex-col justify-center items-center text-center w-full max-w-4xl mx-auto px-4 mb-16"
              ref={textRef}
            >
              <h3 className="text-2xl md:text-3xl font-bold leading-tight mb-4 text-gold">What is Navchandi Havan?</h3>
              <p className="text-black md:text-xl opacity-90 mb-8 leading-relaxed">
                Navchandi Havan is a sacred Vedic fire ritual dedicated to Goddess Durga and her nine divine
                manifestations. The term "Nav" represents nine, while "Chandi" signifies Durga's fierce, transformative
                energy. This powerful spiritual ceremony invokes cosmic blessings through intricate mantras and sacred
                offerings. By connecting with the nine forms of divine feminine power, practitioners seek to remove
                life's obstacles and cultivate spiritual harmony. The ritual transcends traditional prayer, serving as a
                profound pathway to inner peace and cosmic alignment. Through this ceremony, devotees tap into the
                transformative energy of the goddess, attracting prosperity, protection, and spiritual growth.
              </p>
            </div>
            <div className="flex flex-col md:flex-row items-start text-center lg:text-end justify-between max-w-6xl">
              <div className="md:w-1/2 lg:pr-12">
                <h2 className="text-3xl md:text-5xl font-bold text-gray-900 relative">
                  <span className="block ">Navchandi Havan: </span>
                </h2>

                {/* Gold Text Animation */}
                <h2 className="text-3xl md:text-5xl font-bold text-gold relative">
                  <span className="block">A Sacred Vedic Ritual</span>
                </h2>

                <div className="my-12">
                  All are welcome to experience the divine energy of Navchandi Havan. Even if not participating, simply
                  being present brings peace, blessings, and spiritual harmony.
                </div>
                <Link
                  href="#navchandi-section"
                  className="mt-6 border border-white bg-primary text-white text-center uppercase tracking-wider rounded-md px-8 sm:px-12 py-3 font-marcellus text-base sm:text-lg transition duration-300 hover:bg-primaryLight hover:text-primary w-full sm:w-auto"
                >
                  Join Navchandi Havan
                </Link>
              </div>
              <div className="md:w-1/2 mt-6 md:mt-0 overflow-hidden rounded-[50px] group">
                <div className="relative w-full h-64 md:h-72 lg:h-96 transform transition-transform duration-700 ease-out group-hover:scale-105">
                  <Image
                    src={bgImage}
                    alt="Event 3"
                    layout="responsive"
                    width={640}
                    height={480}
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Conditional rendering for Open Stage / Cultural Program Section */}
          <section className="relative bg-white50 text-primaryDark py-28 px-4 flex flex-col items-center">
            <div className="flex flex-col md:flex-row items-start text-center lg:text-start justify-between max-w-6xl">
              <div className="md:w-1/2 mt-6 md:mt-0 overflow-hidden rounded-[50px] group">
                <div className="relative w-full h-64 md:h-72 lg:h-96 transform transition-transform duration-700 ease-out group-hover:scale-105">
                  <Image
                    src={process.env.NEXT_PUBLIC_IMAGE_URL + `/images/open-stage.jpg`}
                    alt="Event 3"
                    layout="responsive"
                    width={640}
                    height={480}
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="md:w-1/2 lg:pl-12">
                <h2 className="text-3xl md:text-5xl font-bold text-gray-900 relative">
                  <span className="block "> Open Stage</span>
                </h2>

                {/* Gold Text Animation */}
                <h2 className="text-3xl md:text-5xl font-bold text-gold relative">
                  <span className="block">Cultural Program</span>
                </h2>

                <p className="text-xl text-primary font-medium my-4">
                  "Celebrate our rich cultural heritage through music, dance, and artistic expressions"
                </p>

                <div className="mb-6">
                  <p className="mb-1">
                    Enjoy vibrant cultural performances and talent showcases by the community. This platform provides an
                    opportunity for artists of all ages to present their skills and celebrate our shared cultural
                    traditions.
                  </p>
                </div>
                <Link
                  href="https://forms.zohopublic.com/RKT_JKYog/form/RamNavamiOpenStage2025/formperma/6cJzGQYnVY-RZThx2F9PxhmbaGpp5Ld-OrAV1UD8gvo"
                  className="mt-6 border border-white bg-primary text-white text-center uppercase tracking-wider rounded-md px-8 sm:px-12 py-3 font-marcellus text-base sm:text-lg transition duration-300 hover:bg-primaryLight hover:text-primary w-full sm:w-auto"
                >
                  Register Here
                </Link>
              </div>
            </div>
          </section>
        </>
      ) : null}
    </>
  );
};

export default DescriptionSection;
