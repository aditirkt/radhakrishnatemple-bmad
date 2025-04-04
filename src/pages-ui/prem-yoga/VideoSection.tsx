'use client';
import React, { useState, useCallback, useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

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

  // State for tracking current slide and visible slides
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleIndices, setVisibleIndices] = useState<number[]>([0]);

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
      align: 'center', // Center the active slide
      slidesToScroll: 1,
      containScroll: false,
      inViewThreshold: 0.7, // Consider a slide in view when 70% of it is visible
    },
    [autoplayRef.current],
  );

  // Function to update the active index and visible slides
  const updateIndicators = useCallback(() => {
    if (!emblaApi) return;

    const selected = emblaApi.selectedScrollSnap();
    setActiveIndex(selected);

    // Get array of visible slide indices
    const visible = emblaApi.slidesInView();
    setVisibleIndices(visible);
  }, [emblaApi]);

  // Initialize and handle carousel events
  useEffect(() => {
    if (!emblaApi) return;

    // Initial update
    updateIndicators();

    // Set up event listeners
    emblaApi.on('select', updateIndicators);
    emblaApi.on('reInit', updateIndicators);
    emblaApi.on('resize', updateIndicators);

    // Clean up
    return () => {
      emblaApi.off('select', updateIndicators);
      emblaApi.off('reInit', updateIndicators);
      emblaApi.off('resize', updateIndicators);
    };
  }, [emblaApi, updateIndicators]);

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
                <img
                  src={process.env.NEXT_PUBLIC_IMAGE_URL + `/prem-yoga-images/namaste.JPG`}
                  alt="Yoga session"
                  sizes="144px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-[var(--primary-dark)] capitalize mt-[10px] font-[Marcellus] text-[52px] font-normal leading-[1.2em] text-center text-white mb-10">
          Discover Your <span className="text-gold underline italic">Practice</span>
        </h2>

        {/* Embla Carousel */}
        <div className="relative overflow-hidden">
          {/* Add padding to ensure side videos are visible */}
          <div className="overflow-hidden px-8 md:px-16 lg:px-20" ref={emblaRef}>
            <div className="flex">
              {videos.map((videoUrl, index) => (
                <div
                  key={index}
                  className="flex-[0_0_90%] md:flex-[0_0_70%] lg:flex-[0_0_60%] min-w-0 px-4 transition-all duration-300"
                >
                  <div
                    className={`
                      aspect-video rounded-[30px] overflow-hidden shadow-lg bg-black h-64 lg:h-72 xl:h-80
                      transition-all duration-500 transform
                      ${activeIndex === index ? 'scale-100 opacity-100 z-20' : 'scale-90 opacity-70 z-10'}
                    `}
                  >
                    <iframe
                      className="w-full h-full"
                      src={videoUrl}
                      title={`Yoga Video ${index + 1}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                    ></iframe>
                  </div>
                  {/* Video number indicator */}
                  <div
                    className={`
                    mt-4 text-center transition-all duration-300
                    ${activeIndex === index ? 'opacity-100' : 'opacity-50'}
                  `}
                  ></div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation buttons - made larger and more prominent */}
          <button
            onClick={scrollPrev}
            className="absolute left-1 md:left-4 top-1/2 -translate-y-1/2 bg-white rounded-full p-3 md:p-4 shadow-lg z-30 text-primary hover:text-white hover:bg-gold transition-colors"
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
            className="absolute right-1 md:right-4 top-1/2 -translate-y-1/2 bg-white rounded-full p-3 md:p-4 shadow-lg z-30 text-primary hover:text-white hover:bg-gold transition-colors"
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

          {/* Pagination dots with clear indicators */}
          <div className="flex justify-center mt-10 space-x-3">
            {videos.map((_, index) => {
              // Determine if this slide is active or visible
              const isActive = activeIndex === index;
              const isVisible = visibleIndices.includes(index) && !isActive;
              const isHidden = !visibleIndices.includes(index);

              return (
                <button
                  key={index}
                  onClick={() => scrollTo(index)}
                  className={`
                    relative flex items-center justify-center transition-all duration-300 rounded-full
                    ${
                      isActive
                        ? 'h-5 w-12 bg-gold'
                        : isVisible
                          ? 'h-4 w-8 bg-gold bg-opacity-70'
                          : 'h-4 w-4 bg-white bg-opacity-50 hover:bg-opacity-70'
                    }
                  `}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={isActive ? 'true' : 'false'}
                >
                  {/* Show video number inside active dot */}
                  {isActive && <span className="text-white text-xs font-semibold">{index + 1}</span>}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default YoutubeLinks;
