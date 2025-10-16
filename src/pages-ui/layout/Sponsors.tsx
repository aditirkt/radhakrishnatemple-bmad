'use client';
import React, { useEffect, useRef, useState, useMemo } from 'react';

interface Sponsor {
  id: number;
  name: string;
  src: string;
  events?: string[]; // Optional: if specified, sponsor only shows for these events
}

interface SponsorsSectionProps {
  event?: string; // Optional: event name to filter sponsors by
}

const SponsorsSection: React.FC<SponsorsSectionProps> = ({ event }) => {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Example sponsor logos
  const allSponsors: Sponsor[] = [
    /*{
      id: 1,
      name: 'Patel Brothers',
      src: `${process.env.NEXT_PUBLIC_IMAGE_URL || ''}/sponsors/Patel-brothers.png`,
    },
    {
      id: 2,
      name: 'India Bazaar',
      src: `${process.env.NEXT_PUBLIC_IMAGE_URL || ''}/sponsors/indiabazaar.png`,
    },*/
    {
      id: 3,
      name: 'DFW ICS',
      src: `${process.env.NEXT_PUBLIC_IMAGE_URL || ''}/sponsors/DFWICS-logo.jpg`,
    },
    {
      id: 4,
      name: 'SB International',
      src: `${process.env.NEXT_PUBLIC_IMAGE_URL || ''}/sponsors/SB-International-logo.jpg`,
    },
    {
      id: 5,
      name: 'Gupta Agarwal',
      src: `${process.env.NEXT_PUBLIC_IMAGE_URL || ''}/sponsors/Gupta-Agarwal-Charity.jpg`,
    },
    {
      id: 6,
      name: 'UGD',
      src: `${process.env.NEXT_PUBLIC_IMAGE_URL || ''}/sponsors/UGD Logo.jpg`,
      events: ['diwali'], // Only show for Diwali event
    },
  ];

  // Filter sponsors based on event prop
  const sponsors = useMemo(() => {
    if (!event) {
      // If no event specified, show sponsors without event restrictions
      return allSponsors.filter((sponsor) => !sponsor.events);
    }
    // Show sponsors without event restrictions OR sponsors for this specific event
    return allSponsors.filter((sponsor) => !sponsor.events || sponsor.events.includes(event));
  }, [event]);

  // Memoize values to prevent dependency array changes
  const shouldShowCarousel = useMemo(() => sponsors.length > 4, [sponsors.length]);
  const totalWidth = useMemo(() => sponsors.length * (180 + 48), [sponsors.length]); // 180px width + 48px for space-x-12

  useEffect(() => {
    if (!shouldShowCarousel || isPaused) return;

    let animationId: number;
    const speed = 2; // Much faster speed (10x the previous slow value)

    const animate = () => {
      setPosition((prev) => {
        // Reset position when we've gone through all logos
        if (prev >= totalWidth) {
          return 0;
        }
        return prev + speed;
      });

      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [isPaused, totalWidth, shouldShowCarousel]);

  const SponsorCard: React.FC<{ sponsor: Sponsor }> = ({ sponsor }) => (
    <div
      className="flex-shrink-0 relative transition-transform hover:scale-105 duration-300 bg-white rounded-lg p-4 shadow-sm hover:shadow-md"
      style={{ width: '180px', height: '100px' }}
    >
      <div className="relative w-full h-full flex items-center justify-center">
        <img
          src={sponsor.src}
          alt={`${sponsor.name} logo`}
          width={150}
          height={80}
          className="object-contain max-h-full"
        />
      </div>
    </div>
  );

  return (
    <section className="bg-white50 py-16 overflow-hidden">
      <div className="container mx-auto px-4 mb-12">
        <h2 className="text-4xl font-marcellus font-bold text-center mb-12 tracking-tight text-primaryDark">
          SPONSORS
        </h2>

        {shouldShowCarousel ? (
          /* Carousel container for more than 4 sponsors */
          <div
            ref={carouselRef}
            className="relative overflow-hidden w-full"
            style={{
              maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
            }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div
              className="flex items-center space-x-12 py-4"
              style={{
                transform: `translateX(-${position % totalWidth}px)`,
                width: `${totalWidth * 2}px`, // Make it twice as wide to ensure continuous scrolling
              }}
            >
              {/* First set of sponsors */}
              {sponsors.map((sponsor) => (
                <SponsorCard key={sponsor.id} sponsor={sponsor} />
              ))}

              {/* Second set of sponsors for continuous effect */}
              {sponsors.map((sponsor) => (
                <SponsorCard key={`repeat-${sponsor.id}`} sponsor={sponsor} />
              ))}
            </div>
          </div>
        ) : (
          /* Static grid layout for 4 or fewer sponsors */
          <div className="flex flex-wrap justify-center items-center gap-8 py-4">
            {sponsors.map((sponsor) => (
              <SponsorCard key={sponsor.id} sponsor={sponsor} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default SponsorsSection;
