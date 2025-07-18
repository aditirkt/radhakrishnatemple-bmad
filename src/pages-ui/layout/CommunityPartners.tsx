'use client';

import React, { useEffect, useRef, useState } from 'react';

const CommunityPartnersSection: React.FC = () => {
  // Community partners including DFWMM for Janmashtami page
  const partnerOrganizations = [
    {
      itemId: 1,
      title: 'AKM',
      imagePath: `${process.env.NEXT_PUBLIC_IMAGE_URL}/community-partners/AKM Logo2.png`,
    },
    {
      itemId: 2,
      title: 'Allen ISD',
      imagePath: `${process.env.NEXT_PUBLIC_IMAGE_URL}/community-partners/allen isd.png`,
    },
    {
      itemId: 3,
      title: 'DFW Konkani Samaj',
      imagePath: `${process.env.NEXT_PUBLIC_IMAGE_URL}/community-partners/DFW Konkani Samaj.jpeg`,
    },
    {
      itemId: 4,
      title: 'DFWMM',
      imagePath: `${process.env.NEXT_PUBLIC_IMAGE_URL}/community-partners/DFWMM.png`,
    },
    {
      itemId: 5,
      title: 'Gujarati Samaj',
      imagePath: `${process.env.NEXT_PUBLIC_IMAGE_URL}/community-partners/Gujarati Samaj.png`,
    },
    {
      itemId: 6,
      title: 'Heartfulness',
      imagePath: `${process.env.NEXT_PUBLIC_IMAGE_URL}/community-partners/Heartfulness.jpg`,
    },
    {
      itemId: 7,
      title: 'HSS Logo',
      imagePath: `${process.env.NEXT_PUBLIC_IMAGE_URL}/community-partners/HSS Logo.jpg`,
    },
    {
      itemId: 8,
      title: 'IANT',
      imagePath: `${process.env.NEXT_PUBLIC_IMAGE_URL}/community-partners/IANT.png`,
    },
    {
      itemId: 9,
      title: 'VT Seva',
      imagePath: `${process.env.NEXT_PUBLIC_IMAGE_URL}/community-partners/IMG-20231018-WA0006.jpg`,
    },
    {
      itemId: 10,
      title: 'JET USA',
      imagePath: `${process.env.NEXT_PUBLIC_IMAGE_URL}/community-partners/JET USA.jpg`,
    },
    {
      itemId: 11,
      title: 'Lions Club',
      imagePath: `${process.env.NEXT_PUBLIC_IMAGE_URL}/community-partners/Lions Club.jpg`,
    },
    {
      itemId: 12,
      title: 'Mallige Kannada',
      imagePath: `${process.env.NEXT_PUBLIC_IMAGE_URL}/community-partners/Mallige Kannada.jpeg`,
    },
    {
      itemId: 13,
      title: 'RCAS',
      imagePath: `${process.env.NEXT_PUBLIC_IMAGE_URL}/community-partners/RCAS_Simple_Above & Below (2).png`,
    },
    {
      itemId: 14,
      title: 'Sangeeta Bharati',
      imagePath: `${process.env.NEXT_PUBLIC_IMAGE_URL}/community-partners/Sangeeta Bharati.png`,
    },
    {
      itemId: 15,
      title: 'Sanskrita Bharati',
      imagePath: `${process.env.NEXT_PUBLIC_IMAGE_URL}/community-partners/SanskritaBharati - Logo.jpg`,
    },
    {
      itemId: 16,
      title: 'Sewa USA',
      imagePath: `${process.env.NEXT_PUBLIC_IMAGE_URL}/community-partners/Sewa USA.jpg`,
    },
    {
      itemId: 17,
      title: 'Shubham Foundation',
      imagePath: `${process.env.NEXT_PUBLIC_IMAGE_URL}/community-partners/Shubham Foundation.png`,
    },
    {
      itemId: 18,
      title: 'Tapas',
      imagePath: `${process.env.NEXT_PUBLIC_IMAGE_URL}/community-partners/Tapas logo.jpg`,
    },
    {
      itemId: 19,
      title: 'USICOC',
      imagePath: `${process.env.NEXT_PUBLIC_IMAGE_URL}/community-partners/USICOC-Logo-PNG.png`,
    },
    {
      itemId: 20,
      title: 'VSNA',
      imagePath: `${process.env.NEXT_PUBLIC_IMAGE_URL}/community-partners/VSNA logo.png`,
    },
    {
      itemId: 21,
      title: 'Ministry of Ayush',
      imagePath: `${process.env.NEXT_PUBLIC_IMAGE_URL}/community-partners/ministry of ayush.png`,
    },
  ];

  // Calculate dimensions for responsive layout
  const itemWidth = 220; // Increased from 180
  const itemGap = 32;
  const singleSetWidth = partnerOrganizations.length * (itemWidth + itemGap);

  const sliderRef = useRef<HTMLDivElement | null>(null);
  const isFirstRenderRef = useRef(true);
  const [offsetX, setOffsetX] = useState(-singleSetWidth);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isFirstRenderRef.current) {
      setOffsetX(-singleSetWidth);
      isFirstRenderRef.current = false;
    }

    if (isHovered) return;

    let frameId: number;
    const scrollSpeed = 1.5;
    let lastTimestamp: number;

    const updateAnimation = (timestamp: number) => {
      if (!lastTimestamp) lastTimestamp = timestamp;
      const elapsed = timestamp - lastTimestamp;
      lastTimestamp = timestamp;

      setOffsetX((prevOffset) => {
        const newOffset = prevOffset + scrollSpeed * (elapsed / 16); // Normalize to 60fps
        if (newOffset >= 0) {
          return -singleSetWidth;
        }
        return newOffset;
      });

      frameId = requestAnimationFrame(updateAnimation);
    };

    frameId = requestAnimationFrame(updateAnimation);

    return () => {
      cancelAnimationFrame(frameId);
    };
  }, [isHovered, singleSetWidth]);

  return (
    <section className="bg-primary py-16 w-full overflow-hidden">
      <div className="max-w-8xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-marcellus font-bold text-center mb-4 tracking-tight text-primaryDark">
          Community Partners
        </h2>

        {/* Slider container with improved masking */}
        <div
          ref={sliderRef}
          className="relative w-full overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)',
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div
            className="flex items-center space-x-8 py-6"
            style={{
              transform: `translateX(${offsetX}px)`,
              width: `${singleSetWidth * 2}px`,
              willChange: 'transform',
            }}
          >
            {/* First set of partner organizations */}
            {partnerOrganizations.map((org) => (
              <div
                key={org.itemId}
                className="flex-shrink-0 relative transition-transform hover:scale-105 duration-300 rounded-lg p-4"
                style={{ width: `${itemWidth}px`, height: '120px' }}
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  <img
                    src={org.imagePath}
                    alt={`${org.title} logo`}
                    width={200}
                    height={100}
                    className="object-contain max-h-[100px] max-w-full"
                  />
                </div>
              </div>
            ))}

            {/* Second set of partner organizations for continuous effect */}
            {partnerOrganizations.map((org) => (
              <div
                key={`duplicate-${org.itemId}`}
                className="flex-shrink-0 relative transition-transform hover:scale-105 duration-300 rounded-lg p-4"
                style={{ width: `${itemWidth}px`, height: '120px' }}
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  <img
                    src={org.imagePath}
                    alt={`${org.title} logo`}
                    width={200}
                    height={100}
                    className="object-contain max-h-[100px] max-w-full"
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

export default CommunityPartnersSection;
