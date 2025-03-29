'use client';
import React, { useState, useCallback, useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'next/image';

const YoutubeLinks = () => {
  // Video URLs
  const videos = [
    'https://www.youtube.com/embed/z0LMn7UQhNY?rel=0&controls=1&autoplay=0&mute=0&start=3',
    'https://www.youtube.com/embed/rP-gIuvK3Aw?rel=0&controls=1&autoplay=0&mute=0&start=0',
    'https://www.youtube.com/embed/CG6IRKWFyOM?rel=0&controls=1&autoplay=0&mute=0&start=0',
    'https://www.youtube.com/embed/Iz-KjqhaX9I?rel=0&controls=1&autoplay=0&mute=0&start=3',
    'https://www.youtube.com/embed/SEn6qqZxrBk?rel=0&controls=1&autoplay=0&mute=0&start=0',
    'https://www.youtube.com/embed/3eVXctv6YOY?rel=0&controls=1&autoplay=0&mute=0&start=0',
  ];

  // State for tracking current slide
  const [currentSlide, setCurrentSlide] = useState(0);

  // Create a ref for the autoplay plugin so we can control it
  const autoplayRef = React.useRef(
    Autoplay({
      delay: 5000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      rootNode: (emblaRoot) => emblaRoot.parentElement,
    }),
  );

  // Initialize Embla carousel with required options and plugins
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'start',
      slidesToScroll: 1,
      breakpoints: {
        '(min-width: 768px)': { slidesToScroll: 2 },
        '(min-width: 1024px)': { slidesToScroll: 3 },
        '(min-width: 1280px)': { slidesToScroll: 4 },
      },
    },
    [autoplayRef.current],
  );

  // Track selected slide
  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCurrentSlide(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  // Configure carousel on initialization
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

  // Navigation functions
  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi],
  );

  // Determine visible slides based on viewport size
  const getNumVisibleSlides = () => {
    if (typeof window === 'undefined') return 1;

    if (window.innerWidth >= 1280) return 4;
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  };

  return (
    <section id="video_section" className="bg-primaryDark py-16">
      <div className="w-full max-w-7xl mx-auto px-4">
        {/* Rotating text logo container */}
        <div className="relative flex justify-center items-center w-full pb-4">
          <div className="relative w-48 h-48">
            {/* Rotating text circle */}
            <div className="absolute inset-0 w-full h-full animate-spin-slow">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <defs>
                  <path id="circle" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                </defs>
                <text fontSize="7.5">
                  <textPath xlinkHref="#circle" className="text-xs uppercase tracking-widest fill-current text-gold">
                    • Transform • Breathe • Grow •
                  </textPath>
                </text>
              </svg>
            </div>
            {/* Center image */}
            <div className="absolute inset-0 w-full h-full flex items-center justify-center">
              <div className="w-36 h-36 rounded-full overflow-hidden relative">
                <Image
                  src="/prem-yoga-images/namaste.JPG"
                  alt="Yoga session"
                  fill
                  sizes="144px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-[var(--primary-dark)] capitalize mt-[10px] font-[Marcellus] text-[52px] font-normal leading-[1.2em] text-center text-white mb-10">
          Discover Your <span className="text-gold underline italic">Practice</span>
        </h2>

        {/* Embla Carousel */}
        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {videos.map((videoUrl, index) => (
                <div
                  key={index}
                  className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] xl:flex-[0_0_25%] px-2"
                >
                  <div className="aspect-video rounded-lg overflow-hidden shadow-lg bg-black">
                    <iframe
                      className="w-full h-full"
                      src={videoUrl}
                      title={`Yoga Video ${index + 1}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                    ></iframe>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation buttons */}
          <button
            onClick={scrollPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -ml-4 bg-white rounded-full p-2 shadow-md z-10 text-primary hover:text-white hover:bg-primary transition-colors"
            aria-label="Previous slide"
            type="button"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={scrollNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 -mr-4 bg-white rounded-full p-2 shadow-md z-10 text-primary hover:text-white hover:bg-primary transition-colors"
            aria-label="Next slide"
            type="button"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Pagination dots */}
          <div className="flex justify-center mt-6 space-x-2">
            {videos.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                className={`
                  h-3 transition-all duration-300 rounded-full
                  ${currentSlide === index ? 'w-6 bg-gold' : 'w-3 bg-white bg-opacity-50 hover:bg-opacity-70'}
                `}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={currentSlide === index ? 'true' : 'false'}
                type="button"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default YoutubeLinks;
