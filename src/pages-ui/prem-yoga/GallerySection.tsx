'use client';
import React, { useState, useCallback, useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

export function Gallery() {
  // Predefined list of known image filenames
  const galleryImages = [
    'Gallery-1.webp',
    'Gallery-2.webp',
    'Gallery-3.webp',
    'Gallery-4.webp',
    'Gallery-5.webp',
    'Gallery-6.webp',
    'Gallery-7.webp',
    'Gallery-8.webp',
    'Gallery-9.webp',
    'Gallery-10.webp',
    'Gallery-11.webp',
    'Gallery-12.webp',
  ];

  // State for tracking current slide
  const [currentSlide, setCurrentSlide] = useState(0);

  // Carousel configuration
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'center',
      dragFree: true,
      containScroll: 'trimSnaps',
      inViewThreshold: 0.7,
    },
    [
      Autoplay({
        delay: 4000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ],
  );

  // Track selected slide
  const onSelect = useCallback((emblaApi: { selectedScrollSnap: () => React.SetStateAction<number> }) => {
    setCurrentSlide(emblaApi.selectedScrollSnap());
  }, []);

  // Setup event listeners
  useEffect(() => {
    if (!emblaApi) return;

    onSelect(emblaApi);
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  // Manual navigation
  const scrollTo = useCallback(
    (index: number) => {
      if (!emblaApi) return;
      emblaApi.scrollTo(index);
    },
    [emblaApi],
  );

  // Function to generate image source - simplified to avoid environment variable issues
  const getImageSrc = (imageName: string) => {
    // Use direct path reference instead of environment variables
    return `/prem-yoga-images/${imageName}`;
  };

  return (
    <section className="py-12 px-4 md:px-8 bg-white50" id="gallery">
      <div className="relative z-[1] mb-16">
        <div className="flex flex-col lg:flex-row justify-center items-center gap-6 lg:gap-8 mt-0 mx-auto text-primaryDark">
          <div className="max-w-[420px] text-center lg:text-left">
            <h2 className="font-[Marcellus] text-[32px] md:text-[40px] lg:text-[45px] leading-tight">
              Flowing Through Time:
              <br /> <span className="text-primary md:text-primary underline italic">Yoga Moments</span> to Cherish
            </h2>
          </div>
          <div className="max-w-[630px] text-center lg:text-left">
            <p className="max-w-[533px] mt-0 mb-[54px] text-[18px] font-medium leading-[160%]">
              Experience the transformative journey at <strong>Prem Yoga & Wellness Center</strong> through our past
              yoga events and festivals. From the deep stillness of <strong>Yin </strong> to revitalizing{' '}
              <strong>yoga sessions</strong> and the vibrant energy of our <strong>Yoga Fest</strong> every moment
              reflects mindfulness, healing, and connection. Relive these cherished experiences and be inspired!
            </p>
          </div>
        </div>
      </div>

      {/* Fixed wrapper with proper Safari support */}
      <div className="relative max-w-full mx-auto overflow-hidden">
        {/* Carousel with Safari-specific fixes */}
        <div className="embla max-w-full overflow-hidden" ref={emblaRef}>
          <div className="embla__container flex">
            {galleryImages.map((imageName, index) => (
              <div
                key={index}
                className={`
                  embla__slide 
                  min-w-0
                  flex-[0_0_auto]
                  px-2 
                  w-auto
                  transition-all 
                  duration-300 
                  ease-in-out
                  ${currentSlide === index ? 'scale-105 opacity-100' : 'scale-95 opacity-70'}
                `}
                style={{
                  // Safari-specific style fixes
                  WebkitFlexShrink: 0,
                  flexShrink: 0,
                  width: 'auto',
                  WebkitTransform: 'translateZ(0)', // Hardware acceleration fix for Safari
                }}
              >
                {/* Fixed container with explicit dimensions */}
                <div
                  className="relative w-full"
                  style={{
                    height: '320px', // Fixed height
                    width: '480px', // Fixed width with aspect ratio 3:2
                    maxWidth: '100%',
                    overflow: 'hidden', // Prevent overflow
                    borderRadius: '1.5rem', // Match rounded-3xl
                  }}
                >
                  <img
                    className="
                      absolute 
                      inset-0 
                      w-full 
                      h-full 
                      object-cover 
                      object-center
                      shadow-lg
                    "
                    src={getImageSrc(imageName)}
                    alt={`Gallery Image ${index + 1}`}
                    loading="lazy"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/placeholder-image.png';
                    }}
                    style={{
                      // Enforce consistent sizing in Safari
                      objectFit: 'cover',
                      objectPosition: 'center',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Custom Pagination */}
        <div className="flex justify-center mt-6 space-x-2">
          {galleryImages.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => scrollTo(index)}
              className={`
                w-3 h-3 rounded-full transition-all duration-300
                ${currentSlide === index ? 'bg-primary w-6' : 'bg-gray-300 hover:bg-primary/50'}
              `}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;
