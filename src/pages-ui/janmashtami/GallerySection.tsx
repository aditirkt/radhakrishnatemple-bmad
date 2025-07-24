'use client';
import React, { useState, useCallback, useEffect, useRef } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

const galleryImages = [
  `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/Gallery-1.jpg`,
  `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/Gallery-2.jpg`,
  `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/Gallery-3.jpg`,
  `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/Gallery-4.jpg`,
  `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/Gallery-5.jpg`,
  `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/Gallery-6.jpg`,
  `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/Gallery-7.jpg`,
  `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/Gallery-8.jpg`,
  `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/Gallery-9.jpg`,
  `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/Gallery-10.jpg`,
  `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/Gallery-11.jpg`,
  `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/Gallery-12.jpg`,
  `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/Gallery-13.jpg`,
];

const GallerySection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [isAutoplayActive, setIsAutoplayActive] = useState(true);
  const autoplayRef = useRef<any>(null);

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

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'center',
      dragFree: false, // Disable dragFree for better mobile performance
      containScroll: 'trimSnaps',
      inViewThreshold: 0.7,
      skipSnaps: false,
      // Mobile-optimized settings
      slidesToScroll: 1,
      breakpoints: {
        '(min-width: 768px)': { dragFree: true },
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

  // Store autoplay reference and handle autoplay state
  useEffect(() => {
    if (emblaApi) {
      autoplayRef.current = emblaApi.plugins().autoplay;

      // Set up autoplay state tracking
      const handleAutoplayPlay = () => setIsAutoplayActive(true);
      const handleAutoplayStop = () => setIsAutoplayActive(false);

      emblaApi.on('autoplay:play', handleAutoplayPlay);
      emblaApi.on('autoplay:stop', handleAutoplayStop);

      return () => {
        emblaApi.off('autoplay:play', handleAutoplayPlay);
        emblaApi.off('autoplay:stop', handleAutoplayStop);
      };
    }
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCurrentSlide(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);

    // Handle loading state
    const handleLoad = () => setIsLoading(false);
    emblaApi.on('init', handleLoad);

    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
      emblaApi.off('init', handleLoad);
    };
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback(
    (index: number) => {
      if (!emblaApi) return;
      emblaApi.scrollTo(index);
    },
    [emblaApi],
  );

  const scrollPrev = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollNext();
  }, [emblaApi]);

  // Autoplay control functions
  const pauseAutoplay = useCallback(() => {
    if (autoplayRef.current) {
      autoplayRef.current.stop();
    }
  }, []);

  const resumeAutoplay = useCallback(() => {
    if (autoplayRef.current) {
      autoplayRef.current.play();
    }
  }, []);

  const toggleAutoplay = useCallback(() => {
    if (!autoplayRef.current) return;

    if (isAutoplayActive) {
      autoplayRef.current.stop();
    } else {
      autoplayRef.current.play();
    }
  }, [isAutoplayActive]);

  // Handle user interactions to pause autoplay
  useEffect(() => {
    if (!emblaApi) return;

    const handlePointerDown = () => pauseAutoplay();

    emblaApi.on('pointerDown', handlePointerDown);

    return () => {
      emblaApi.off('pointerDown', handlePointerDown);
    };
  }, [emblaApi, pauseAutoplay]);

  return (
    <section className="py-8 sm:py-12 px-4 md:px-8 bg-primaryDark" id="gallery">
      <div className="relative z-[1] mb-8 sm:mb-16">
        <div className="flex flex-col lg:flex-row justify-center items-center gap-4 sm:gap-6 lg:gap-8 mt-0 mx-auto text-white">
          <div
            data-animate="fadeInLeft"
            data-delay="0.2"
            data-duration="0.8"
            className="max-w-[420px] text-center lg:text-left"
          >
            <h2 className="font-marcellus text-[28px] sm:text-[32px] md:text-[40px] lg:text-[45px] leading-tight">
              Cherished Moments
              <br />
              <span className="text-primary md:text-primary underline">of past</span> Janmashtami
            </h2>
          </div>
          <div
            data-animate="fadeInRight"
            data-delay="0.4"
            data-duration="0.8"
            className="max-w-[630px] text-center lg:text-left"
          >
            <p className="max-w-[533px] mt-0 mb-[32px] sm:mb-[54px] text-[16px] sm:text-[18px] font-medium font-marcellus leading-[160%]">
              Relive the inspiring moments from past Janmashtami celebrations! Experience the joy, devotion, and vibrant
              festivities that make this event so special.
            </p>
          </div>
        </div>
      </div>

      <div
        data-animate="fadeInUp"
        data-delay="0.6"
        data-duration="1.0"
        className="relative max-w-full mx-auto overflow-hidden"
      >
        {/* Loading state */}
        {isLoading && (
          <div className="flex justify-center items-center h-48 sm:h-56 md:h-64 lg:h-96">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        )}

        <div className="embla max-w-full overflow-hidden" ref={emblaRef}>
          <div className="embla__container flex transition-transform duration-300 ease-out">
            {galleryImages.map((src, index) => (
              <div
                key={index}
                data-animate="scaleIn"
                data-delay={`${0.8 + index * 0.1}`}
                data-duration="0.6"
                className={`embla__slide flex-shrink-0 px-1 sm:px-2 w-auto transition-all duration-300 ease-in-out flex items-center ${currentSlide === index ? 'scale-100 opacity-100' : 'scale-95 opacity-70'}`}
              >
                <div className="relative group">
                  <div className="relative rounded-2xl sm:rounded-3xl shadow-lg overflow-hidden bg-transparent flex items-center justify-center">
                    <img
                      className="w-auto h-auto max-h-48 sm:max-h-56 md:max-h-64 lg:max-h-96 object-contain transition-all duration-300 ease-in-out select-none"
                      src={src}
                      alt={`Gallery Image ${index + 1}`}
                      loading="lazy"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/placeholder-image.png';
                      }}
                      onLoad={() => setIsLoading(false)}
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
          className="hidden md:flex absolute left-2 top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full items-center justify-center transition-all duration-300 text-white"
          aria-label="Previous image"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={scrollNext}
          className="hidden md:flex absolute right-2 top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full items-center justify-center transition-all duration-300 text-white"
          aria-label="Next image"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Dots navigation - improved for mobile */}
        <div className="flex justify-center mt-4 sm:mt-6 space-x-1 sm:space-x-2">
          {galleryImages.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 touch-manipulation ${currentSlide === index ? 'bg-primary w-4 sm:w-6' : 'bg-gray-300 hover:bg-primary/50'}`}
              aria-label={`Go to slide ${index + 1}`}
              style={{
                // Ensure proper touch handling on mobile
                WebkitTapHighlightColor: 'transparent',
                touchAction: 'manipulation',
              }}
            />
          ))}
        </div>

        {/* Autoplay controls and mobile swipe indicator */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-2 mt-4 sm:mt-6">
          {/* Autoplay toggle button */}
          <button
            onClick={toggleAutoplay}
            className="flex items-center gap-2 px-3 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full text-white text-sm transition-all duration-300"
            aria-label={isAutoplayActive ? 'Pause autoplay' : 'Resume autoplay'}
          >
            {isAutoplayActive ? (
              <>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                </svg>
                <span>Pause</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                <span>Play</span>
              </>
            )}
          </button>

          {/* Mobile swipe indicator */}
          {isMobile && (
            <div className="text-center text-white/60 text-sm">
              <span>Swipe to navigate</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
