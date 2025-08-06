'use client';

import * as React from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

// Define types for event data and gallery images
interface GalleryImage {
  id: number;
  attributes: {
    url: string;
    formats: {
      large: {
        url: string;
      };
      medium?: { url: string };
      small?: { url: string };
      thumbnail?: { url: string };
    };
    width: number;
    height: number;
    hash: string;
    ext: string;
    mime: string;
    name: string;
  };
}

interface ContentComponent {
  __component: string;
  Title?: string;
  Images?: {
    data: GalleryImage[];
  };
  [key: string]: unknown;
}

interface GalleryProps {
  eventData?: {
    Content?: ContentComponent[];
    [key: string]: unknown;
  };
  eventSlug?: string;
}

export function Gallery({ eventData }: GalleryProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' }, [
    Autoplay({
      delay: 4000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    }),
  ]);

  // Navigation functions
  const scrollPrev = () => emblaApi && emblaApi.scrollPrev();
  const scrollNext = () => emblaApi && emblaApi.scrollNext();

  // Find gallery images from event data
  const getGalleryImages = React.useMemo(() => {
    // Fallback images for youth club - using general temple and community images
    const fallbackImages = [
      `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Gallery-1.webp`,
      `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Gallery-2.webp`,
      `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Gallery-3.webp`,
      `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Gallery-4.webp`,
      `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Gallery-5.webp`,
      `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Gallery-6.webp`,
      `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Gallery-7.webp`,
      `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Gallery-8.webp`,
      `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Gallery-9.webp`,
      `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Gallery-10.webp`,
      `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Highlights-1.webp`,
      `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Highlights-2.webp`,
    ];

    if (!eventData?.Content) return fallbackImages;

    // Look for gallery component in event data
    const galleryComponent = eventData.Content.find((component) => component.__component === 'app-event.gallery');

    if (!galleryComponent || !galleryComponent.Images?.data) return fallbackImages;

    // Extract image URLs from the data
    return galleryComponent.Images.data.map((image: GalleryImage) => {
      // Use the main URL from the attributes
      if (image.attributes?.url) {
        return image.attributes.url;
      }

      // Fallback to medium format if available
      if (image.attributes?.formats?.medium?.url) {
        return image.attributes.formats.medium.url;
      }

      // Fallback to large format if available
      if (image.attributes?.formats?.large?.url) {
        return image.attributes.formats.large.url;
      }

      // Fallback to small format if available
      if (image.attributes?.formats?.small?.url) {
        return image.attributes.formats.small.url;
      }

      // If no usable URL is found, return a placeholder
      return `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/placeholder.jpg`;
    });
  }, [eventData]);

  // Check if we have gallery images
  if (getGalleryImages.length === 0) {
    return null;
  }

  return (
    <section className="py-12 px-4 md:px-8 bg-gradient-to-br from-blue-50 to-indigo-50" id="gallery">
      <div className="relative z-[1] mb-12 md:mb-16">
        <div className="flex flex-col lg:flex-row justify-center items-center gap-6 lg:gap-8 mt-0 mx-auto text-primaryDark">
          <div className="max-w-[420px] text-center lg:text-left">
            <h2 className="font-[Marcellus] text-[28px] md:text-[36px] lg:text-[42px] leading-tight">
              Capturing Moments:
              <br /> <span className="text-primary md:text-primary underline italic">Youth Club</span> Memories
            </h2>
          </div>
          <div className="max-w-[630px] text-center lg:text-left">
            <p className="max-w-[533px] mt-0 mb-[40px] md:mb-[54px] text-[16px] md:text-[18px] font-medium leading-[160%]">
              Experience the vibrant energy and transformative journey of our <strong>Youth Club</strong> through these
              cherished moments. From leadership workshops to community service, cultural celebrations to personal
              growth sessions - every image tells a story of <strong>empowerment, learning, and friendship</strong>.
              Join us in creating more memories!
            </p>
          </div>
        </div>
      </div>

      <div className="embla max-w-full mx-auto overflow-hidden">
        {/* Carousel viewport */}
        <div className="embla__viewport" ref={emblaRef}>
          <div className="embla__container flex">
            {getGalleryImages.map((src: string, index: number) => (
              <div
                className="embla__slide flex-shrink-0 px-2 w-[85%] sm:w-[60%] md:w-[40%] lg:w-[30%] xl:w-[25%]"
                key={index}
              >
                {/* Use next/image but with unoptimized for external URLs */}
                <Image
                  src={src}
                  alt={`Youth Club Gallery Image ${index + 1}`}
                  width={600}
                  height={600}
                  className="object-cover object-center h-40 sm:h-48 md:h-56 lg:h-72 w-full rounded-2xl md:rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                  loading="lazy"
                  unoptimized={true} // Use unoptimized for external URLs
                />
              </div>
            ))}
          </div>
        </div>

        {/* Navigation controls */}
        <div className="flex justify-center mt-6 md:mt-8">
          <button
            onClick={scrollPrev}
            className="size-8 md:size-10 rounded-full bg-primary hover:bg-primary/90 fill-current text-white p-1 mx-2 md:mx-3 transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary/50"
            aria-label="Previous image"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-full">
              <path
                fillRule="evenodd"
                d="M7.72 12.53a.75.75 0 0 1 0-1.06l7.5-7.5a.75.75 0 1 1 1.06 1.06L9.31 12l6.97 6.97a.75.75 0 1 1-1.06 1.06l-7.5-7.5Z"
                clipRule="evenodd"
              />
            </svg>
          </button>
          <button
            onClick={scrollNext}
            className="size-8 md:size-10 rounded-full bg-primary hover:bg-primary/90 fill-current text-white p-1 mx-2 md:mx-3 transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary/50"
            aria-label="Next image"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-full">
              <path
                fillRule="evenodd"
                d="M16.28 11.47a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 0 1-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 0 1 1.06-1.06l7.5 7.5Z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>

        {/* Gallery indicator dots */}
        <div className="flex justify-center mt-4">
          <div className="flex space-x-2">
            {Array.from({ length: Math.min(6, getGalleryImages.length) }).map((_, index) => (
              <div
                key={index}
                className="w-2 h-2 rounded-full bg-gray-300 hover:bg-primary transition-colors duration-200 cursor-pointer"
                onClick={() => emblaApi && emblaApi.scrollTo(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Gallery;
