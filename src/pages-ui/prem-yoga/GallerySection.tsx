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
      delay: 3000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    }),
  ]);

  // Update section title based on gallery component title if available
  const galleryTitle = React.useMemo(() => {
    if (!eventData?.Content) return 'Event Gallery';

    const galleryComponent = eventData.Content.find((component) => component.__component === 'app-event.gallery');

    return galleryComponent?.Title || 'Event Gallery';
  }, [eventData]);

  // Navigation functions
  const scrollPrev = () => emblaApi && emblaApi.scrollPrev();
  const scrollNext = () => emblaApi && emblaApi.scrollNext();

  // Find gallery images from event data
  const getGalleryImages = React.useMemo(() => {
    // Fallback images in case we can't find any in the event data
    const fallbackImages = Array.from(
      { length: 12 },
      (_, index) => `${process.env.NEXT_PUBLIC_IMAGE_URL}/prem-yoga-images/Gallery-${index + 1}.webp`,
    );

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
    <section className="py-12 px-4 md:px-8 bg-primaryLight" id="gallery">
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
      <div className="embla max-w-full mx-auto overflow-hidden">
        {/* Carousel viewport */}
        <div className="embla__viewport" ref={emblaRef}>
          <div className="embla__container flex">
            {getGalleryImages.map((src: string, index: number) => (
              <div
                className="embla__slide flex-shrink-0 px-2 w-[75%] sm:w-[50%] md:w-[33%] lg:w-[33%] xl:w-[33%]"
                key={index}
              >
                {/* Use next/image but with unoptimized for external URLs */}
                <Image
                  src={src}
                  alt={`Gallery Image ${index + 1}`}
                  width={600}
                  height={600}
                  className="object-cover object-center h-48 sm:h-56 md:h-64 lg:h-96 w-full rounded-3xl"
                  loading="lazy"
                  unoptimized={true} // Use unoptimized for external URLs
                />
              </div>
            ))}
          </div>
        </div>
        {/* Navigation controls */}
        <div className="flex justify-center mt-4">
          <svg
            onClick={scrollPrev}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-6 rounded-full bg-primary fill-current text-white p-1 mx-3"
          >
            <path
              fillRule="evenodd"
              d="M7.72 12.53a.75.75 0 0 1 0-1.06l7.5-7.5a.75.75 0 1 1 1.06 1.06L9.31 12l6.97 6.97a.75.75 0 1 1-1.06 1.06l-7.5-7.5Z"
              clipRule="evenodd"
            />
          </svg>
          <svg
            onClick={scrollNext}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-6 rounded-full bg-primary fill-current text-white p-1 mx-3"
          >
            <path
              fillRule="evenodd"
              d="M16.28 11.47a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 0 1-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 0 1 1.06-1.06l7.5 7.5Z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}

export default Gallery;
