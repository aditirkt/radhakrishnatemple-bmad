'use client';
import React, { useState, useCallback, useEffect } from 'react';
import useEmblaCarousel, { UseEmblaCarouselType } from 'embla-carousel-react';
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
  `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/Gallery-14.jpg`,
  `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/Gallery-15.jpg`,
];

const GallerySection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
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

  const onSelect = useCallback((emblaApi: UseEmblaCarouselType[1]) => {
    if (emblaApi) {
      setCurrentSlide(emblaApi.selectedScrollSnap());
    }
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect(emblaApi);
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback(
    (index: number) => {
      if (!emblaApi) return;
      emblaApi.scrollTo(index);
    },
    [emblaApi],
  );

  return (
    <section className="py-12 px-4 md:px-8 bg-primaryDark" id="gallery">
      <div className="relative z-[1] mb-16">
        <div className="flex flex-col lg:flex-row justify-center items-center gap-6 lg:gap-8 mt-0 mx-auto text-white">
          <div
            data-animate="fadeInLeft"
            data-delay="0.2"
            data-duration="0.8"
            className="max-w-[420px] text-center lg:text-left"
          >
            <h2 className="font-marcellus text-[32px] md:text-[40px] lg:text-[45px] leading-tight">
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
            <p className="max-w-[533px] mt-0 mb-[54px] text-[18px] font-medium font-marcellus leading-[160%]">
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
        <div className="embla max-w-full overflow-hidden" ref={emblaRef}>
          <div className="embla__container flex transition-transform duration-300">
            {galleryImages.map((src, index) => (
              <div
                key={index}
                data-animate="scaleIn"
                data-delay={`${0.8 + index * 0.1}`}
                data-duration="0.6"
                className={`embla__slide flex-shrink-0 px-2 w-auto transition-all duration-300 ease-in-out ${currentSlide === index ? 'scale-105 opacity-100' : 'scale-95 opacity-70'}`}
              >
                <img
                  className="object-cover object-center h-48 sm:h-56 md:h-64 lg:h-96 w-full rounded-3xl shadow-lg transition-all duration-300 ease-in-out"
                  src={src}
                  alt={`Gallery Image ${index + 1}`}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/placeholder-image.png';
                  }}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-center mt-6 space-x-2">
          {galleryImages.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${currentSlide === index ? 'bg-primary w-6' : 'bg-gray-300 hover:bg-primary/50'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
