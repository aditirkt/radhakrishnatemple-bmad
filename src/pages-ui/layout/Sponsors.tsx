'use client';
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const SponsorsSection: React.FC = () => {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Example sponsor logos
  const sponsors = [
    {
      id: 1,
      name: 'Patel Brothers',
      src: `${process.env.NEXT_PUBLIC_IMAGE_URL}/sponsors/Patel-brothers.png`,
    },
    {
      id: 2,
      name: 'India Bazaar',
      src: `${process.env.NEXT_PUBLIC_IMAGE_URL}/sponsors/indiabazaar.png`,
    },
    {
      id: 3,
      name: 'DFW ICS',
      src: `${process.env.NEXT_PUBLIC_IMAGE_URL}/sponsors/DFWICS-logo.jpg`,
    },
    {
      id: 4,
      name: 'SB International',
      src: `${process.env.NEXT_PUBLIC_IMAGE_URL}/sponsors/SB-International-logo.jpg`,
    },
    {
      id: 5,
      name: 'Gupta Agarwal',
      src: `${process.env.NEXT_PUBLIC_IMAGE_URL}/sponsors/Gupta-Agarwal-Charity.jpg`,
    },
  ];

  // Calculate total width needed
  const totalWidth = sponsors.length * (180 + 48); // 180px width + 48px for space-x-12

  useEffect(() => {
    if (isPaused) return;

    let animationId: number;
    const speed = 1.5; // Much faster speed (10x the previous slow value)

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
  }, [isPaused, totalWidth]);

  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-16 overflow-hidden">
      <div className="container mx-auto px-4 mb-12">
        <h2 className="text-4xl font-bold text-center mb-12 tracking-tight text-primaryDark">
          SPONSORS & COMMUNITY PARTNERS
        </h2>

        {/* Carousel container */}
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
              <div
                key={sponsor.id}
                className="flex-shrink-0 relative transition-transform hover:scale-105 duration-300 bg-white rounded-lg p-4 shadow-sm hover:shadow-md"
                style={{ width: '180px', height: '100px' }}
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  <Image
                    src={sponsor.src}
                    alt={`${sponsor.name} logo`}
                    width={150}
                    height={80}
                    className="object-contain max-h-full"
                  />
                </div>
              </div>
            ))}

            {/* Second set of sponsors for continuous effect */}
            {sponsors.map((sponsor) => (
              <div
                key={`repeat-${sponsor.id}`}
                className="flex-shrink-0 relative transition-transform hover:scale-105 duration-300 bg-white rounded-lg p-4 shadow-sm hover:shadow-md"
                style={{ width: '180px', height: '100px' }}
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  <Image
                    src={sponsor.src}
                    alt={`${sponsor.name} logo`}
                    width={150}
                    height={80}
                    className="object-contain max-h-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SponsorsSection;
