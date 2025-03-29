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
      dragFree: true, // Smoother dragging
      containScroll: 'trimSnaps', // Smooth scrolling
      inViewThreshold: 0.7, // Partial slide visibility
    },
    [
      Autoplay({
        delay: 4000, // Slightly longer delay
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

  // Function to generate image source
  const getImageSrc = (imageName: string) => {
    const baseUrl = process.env.NEXT_PUBLIC_IMAGE_URL || '';
    return `${baseUrl}/prem-yoga-images/${imageName}`;
  };

  return (
    <section className="py-12 px-4 md:px-8 bg-white50" id="gallery">
      <div className="relative z-[1] mb-16">
        <div className="flex flex-col lg:flex-row justify-center items-center gap-6 lg:gap-8 mt-0 mx-auto text-primaryDark">
          <div className="max-w-[420px] text-center lg:text-left">
            <h2 className="font-[Marcellus] text-[32px] md:text-[40px] lg:text-[45px] leading-tight">
              Flowing Through Time:
              <br /> <span className="text-primary md:text-primary underline">Yoga Moments</span> to Cherish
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

      <div className="relative max-w-full mx-auto overflow-hidden">
        {/* Carousel */}
        <div className="embla max-w-full overflow-hidden" ref={emblaRef}>
          <div className="embla__container flex transition-transform duration-300">
            {galleryImages.map((imageName, index) => (
              <div
                key={index}
                className={`
                  embla__slide 
                  flex-shrink-0 
                  px-2 
                  w-auto
                  transition-all 
                  duration-300 
                  ease-in-out
                  ${currentSlide === index ? 'scale-105 opacity-100' : 'scale-95 opacity-70'}
                `}
              >
                <img
                  className="
                    object-cover 
                    object-center 
                    h-48 sm:h-56 md:h-64 lg:h-96 
                    w-full 
                    rounded-3xl 
                    shadow-lg 
                    transition-all 
                    duration-300 
                    ease-in-out
                  "
                  src={getImageSrc(imageName)}
                  alt={`Gallery Image ${index + 1}`}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/placeholder-image.png';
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
