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
    'Gallery-13.webp',
    'Gallery-14.webp',
    'Gallery-15.webp',
  ];

  // State for tracking current slide
  const [currentSlide, setCurrentSlide] = useState(0);

  // Using Autoplay plugin with explicit typing to avoid Safari issues
  const autoplayOptions = {
    delay: 4000,
    stopOnInteraction: false,
    stopOnMouseEnter: true,
  };

  // Set plugins with proper type assertion
  const plugins = [Autoplay(autoplayOptions)];

  // Carousel configuration with simplified options for better Safari compatibility
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'center',
      skipSnaps: false, // Better Safari compatibility
      containScroll: 'keepSnaps', // More consistent across browsers
    },
    plugins,
  );

  // Track selected slide with type safety
  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCurrentSlide(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  // Setup event listeners
  useEffect(() => {
    if (!emblaApi) return;

    onSelect(); // Initial selection

    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);

    return () => {
      // Cleanup listeners when component unmounts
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

  // Function to generate image source with proper fallback
  const getImageSrc = (imageName: string) => {
    const baseUrl = process.env.NEXT_PUBLIC_IMAGE_URL || '';
    return `${baseUrl}/dallas-yoga-fest/${imageName}`;
  };

  // Default placeholder image
  const placeholderImage = '/placeholder-image.png';

  return (
    <section className="py-12 px-4 md:px-8 bg-primaryLight" id="gallery">
      <div className="relative z-[1] mb-16">
        <div className="flex flex-col lg:flex-row justify-center items-center gap-6 lg:gap-8 mt-0 mx-auto text-primaryDark">
          <div className="max-w-[420px] text-center lg:text-left">
            <h2 className="font-[Marcellus] text-[32px] md:text-[40px] lg:text-[45px] leading-tight">
              Cherished Moments
              <br />
              <span className="text-primary md:text-primary underline">of past</span> Events
            </h2>
          </div>
          <div className="max-w-[630px] text-center lg:text-left">
            <p className="max-w-[533px] mt-0 mb-[54px] text-[18px] font-medium leading-[160%]">
              Relive the inspiring moments from past Life Transformation Programs! Witness heartfelt experiences, divine
              wisdom, and impactful transformations that have touched countless lives. Explore the journey with us!
            </p>
          </div>
        </div>
      </div>

      <div className="relative max-w-full mx-auto overflow-hidden">
        {/* Carousel */}
        <div className="embla max-w-full overflow-hidden" ref={emblaRef}>
          <div className="embla__container flex">
            {galleryImages.map((imageName, index) => (
              <div
                key={index}
                className={`
                  embla__slide
                  flex-shrink-0
                  min-w-0
                  px-2
                  relative
                  transition-all
                  duration-300
                  ease-in-out
                  ${currentSlide === index ? 'scale-105 opacity-100' : 'scale-95 opacity-70'}
                `}
                style={{ flex: '0 0 auto', width: 'auto' }} /* Explicit styling for Safari */
              >
                <img
                  className="
                    object-cover
                    object-center
                    h-48 sm:h-56 md:h-64 lg:h-96
                    w-auto
                    rounded-3xl
                    shadow-lg
                    transition-all
                    duration-300
                    ease-in-out
                  "
                  src={getImageSrc(imageName)}
                  alt={`Gallery Image ${index + 1}`}
                  onError={(e) => {
                    e.currentTarget.src = placeholderImage;
                    e.currentTarget.onerror = null; // Prevent infinite loop
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Custom Pagination */}
        <div className="flex justify-center mt-6 space-x-2">
          {galleryImages.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              aria-label={`Go to slide ${index + 1}`}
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
