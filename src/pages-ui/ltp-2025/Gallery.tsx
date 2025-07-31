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
  ];

  // State for tracking current slide
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      const userAgent = navigator.userAgent.toLowerCase();
      const isMobileDevice = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent);
      const isSmallScreen = window.innerWidth <= 768;
      setIsMobile(isMobileDevice || isSmallScreen);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Carousel configuration with mobile optimization
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'center',
      dragFree: !isMobile, // Disable dragFree on mobile for better performance
      containScroll: 'trimSnaps',
      inViewThreshold: isMobile ? 0.5 : 0.7, // Lower threshold for mobile
      skipSnaps: false,
      slidesToScroll: 1,
      // Mobile-optimized settings
      breakpoints: {
        '(min-width: 768px)': {
          dragFree: true,
          inViewThreshold: 0.7,
        },
      },
    },
    [
      Autoplay({
        delay: 4000,
        stopOnInteraction: false, // Allow interaction without stopping autoplay
        stopOnMouseEnter: true,
        playOnInit: true, // Start autoplay immediately
      }),
    ],
  );

  // Track selected slide
  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCurrentSlide(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  // Setup event listeners
  useEffect(() => {
    if (!emblaApi) return;

    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);

    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  // Manual navigation
  const scrollTo = useCallback(
    (index: number) => {
      if (!emblaApi) return;
      emblaApi.scrollTo(index);
    },
    [emblaApi],
  );

  // Navigation functions
  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  // Function to generate image source
  const getImageSrc = (imageName: string) => {
    const baseUrl = process.env.NEXT_PUBLIC_IMAGE_URL || '';
    return `${baseUrl}/images/${imageName}`;
  };

  return (
    <section className="py-8 sm:py-12 px-4 md:px-8 bg-primaryLight" id="gallery">
      <div className="relative z-[1] mb-8 sm:mb-16">
        <div className="flex flex-col lg:flex-row justify-center items-center gap-4 sm:gap-6 lg:gap-8 mt-0 mx-auto text-primaryDark">
          <div className="max-w-[420px] text-center lg:text-left">
            <h2 className="font-marcellus text-[28px] sm:text-[32px] md:text-[40px] lg:text-[45px] leading-tight">
              Cherished Moments
              <br />
              <span className="text-primary md:text-primary underline">of past</span> Events
            </h2>
          </div>
          <div className="max-w-[630px] text-center lg:text-left">
            <p className="max-w-[533px] mt-0 mb-6 sm:mb-[54px] text-[16px] sm:text-[18px] font-medium font-marcellus leading-[160%]">
              Relive the inspiring moments from past Life Transformation Programs! Witness heartfelt experiences, divine
              wisdom, and impactful transformations that have touched countless lives. Explore the journey with us!
            </p>
          </div>
        </div>
      </div>

      <div className="relative max-w-full mx-auto overflow-hidden">
        {/* Carousel */}
        <div className="embla max-w-full overflow-hidden" ref={emblaRef}>
          <div className="embla__container flex transition-transform duration-300 items-center">
            {galleryImages.map((imageName, index) => (
              <div
                key={index}
                className={`
                  embla__slide 
                  flex-shrink-0 
                  px-1 sm:px-2 
                  w-64 sm:w-72 md:w-80 lg:w-96
                  transition-all 
                  duration-300 
                  ease-in-out
                  ${currentSlide === index ? 'scale-105 opacity-100' : 'scale-95 opacity-70'}
                `}
              >
                <div className="relative group">
                  <div className="relative rounded-2xl sm:rounded-3xl shadow-lg overflow-hidden bg-transparent flex items-center justify-center">
                    <img
                      className="
                        object-cover 
                        object-center 
                        w-full
                        h-48 sm:h-56 md:h-64 lg:h-96
                        rounded-2xl sm:rounded-3xl
                        shadow-lg 
                        transition-all 
                        duration-300 
                        ease-in-out
                        select-none
                      "
                      src={getImageSrc(imageName)}
                      alt={`Gallery Image ${index + 1}`}
                      loading="lazy"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/placeholder-image.png';
                      }}
                      style={{
                        // Ensure proper rendering on mobile browsers
                        WebkitUserSelect: 'none',
                        WebkitTouchCallout: 'none',
                        WebkitTapHighlightColor: 'transparent',
                      }}
                    />
                  </div>
                  {/* Overlay for better touch feedback */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 rounded-2xl sm:rounded-3xl pointer-events-none" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation arrows - hidden on mobile, shown on larger screens */}
        <button
          onClick={scrollPrev}
          className="hidden md:flex absolute left-2 top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full items-center justify-center transition-all duration-300 text-white shadow-lg"
          aria-label="Previous image"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={scrollNext}
          className="hidden md:flex absolute right-2 top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full items-center justify-center transition-all duration-300 text-white shadow-lg"
          aria-label="Next image"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Custom Pagination */}
        <div className="flex justify-center mt-4 sm:mt-6 space-x-1 sm:space-x-2">
          {galleryImages.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              className={`
                w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300
                ${currentSlide === index ? 'bg-primary w-4 sm:w-6' : 'bg-gray-300 hover:bg-primary/50'}
              `}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;
