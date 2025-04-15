/* eslint-disable @typescript-eslint/no-explicit-any */
// ProgramHighlights.tsx
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
//import Link from 'next/link';

type HighlightItem = {
  id: string;
  title: string;
  description: string;
  image: string;
  speaker?: {
    name: string;
    title: string;
    bio: string;
    image: string;
  };
  carousel?: string[];
};

export default function ProgramHighlights() {
  // Properly typed ref for the section
  const sectionRef = useRef<HTMLElement>(null);

  // Create a properly typed ref for the cards array
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  // State for carousel
  const [activeSlide, setActiveSlide] = useState<Record<string, number>>({});

  // Simple fade animation without AOS
  useEffect(() => {
    // No external animation libraries
    // Using simple CSS transitions defined in the classNames
  }, []);

  // Fixed image path generation function
  const getImagePath = (path: string): string => {
    // Ensure path starts with a slash
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;

    // Check if this is a placeholder image
    if (normalizedPath.includes('/api/placeholder/')) {
      return normalizedPath;
    }

    // Use the environment variable if available, or default to empty string
    const baseUrl = process.env.NEXT_PUBLIC_IMAGE_URL || '';
    return `${baseUrl}${normalizedPath}`;
  };

  const programItems: HighlightItem[] = [
    {
      id: 'keynote-address',
      title: 'Enlightening Keynote by Swamiji',
      description:
        "Swami Mukundananda's Keynote Address is always a much-awaited event. Each year, Swamiji delivers a highly inspirational and educational talk that highlights various aspects of the connection between the body, mind, intellect, and soul. Do not miss this wonderful opportunity to soak in the knowledge to enlighten yourself and connect with Swamiji.",
      image: `/dallas-yoga-fest/swamiji-keynote.webp`,
      speaker: {
        name: 'Swami Mukundananda',
        title: 'Global Spiritual Leader & JKYog Founder',
        bio: 'Swami Mukundananda is a spiritual leader, Vedic scholar, author, and a teacher of Spirituality, Yoga and Meditation from India. He is a senior disciple of Jagadguru Kripaluji Maharaj and the founder of the yogic system called Jagadguru Kripaluji Yog, widely known as JKYog.',
        image: '/api/placeholder/100/100',
      },
    },
    {
      id: 'sound-healing',
      title: 'Sound Healing Concert',
      description:
        'Harness the healing power of Himalayan Singing Bowls, using sound and vibration waves to energize cells, promote deep relaxation, and elevate energy levels from low to high, fostering inner peace, calmness, and balance.',
      image: `/dallas-yoga-fest/swamiji-keynote.webp`,
      speaker: {
        name: 'Suren Shrestha',
        title: 'Sound Healing Therapist',
        bio: 'Suren Shrestha is a certified sound healing practitioner with over 15 years of experience in therapeutic sound techniques. She specializes in Himalayan singing bowl therapy and has conducted healing sessions worldwide.',
        image: '/api/placeholder/100/100',
      },
    },
    {
      id: 'surya-namaskar',
      title: '108 Surya Namaskar Challenge',
      description:
        'Join our special 108 Surya Namaskar session at sunrise to honor the sun and experience this powerful practice of gratitude, vitality, and spiritual awakening. The 108 repetitions represent a sacred number in yoga tradition and create a deeply meditative and transformative experience.',
      image: `/dallas-yoga-fest/108-surya-namaskar.webp`,
      speaker: {
        name: 'Deviji',
        title: 'Advanced Yoga Instructor & Ashtanga Practitioner',
        bio: 'Deviji has been practicing yoga for over 20 years and specializes in traditional Surya Namaskar sequences. He has led 108 Surya Namaskar events across India and the United States, guiding practitioners through this powerful ritual with proper form and mindfulness.',
        image: '/api/placeholder/100/100',
      },
    },
    {
      id: 'breath-work',
      title: 'Breath Work Workshop',
      description:
        'Explore powerful breathing techniques to enhance your yoga practice, reduce stress, and increase vitality with expert guidance.',
      image: `/dallas-yoga-fest/sound-healing.webp`,
      speaker: {
        name: 'SagarJi',
        title: 'Pranayama Expert & Wellness Coach',
        image: '/api/placeholder/100/100',
        bio: '',
      },
    },
    {
      id: 'mantra-chanting',
      title: 'Hare Rama Maha Mantra Chanting',
      description:
        'Immerse yourself in the profound practice of Hare Nam Maha Mantra chanting at the Prayer Hall. Experience the transformative power of sacred sound vibrations.',
      image: `/dallas-yoga-fest/mahamantra-chanting.webp`,
    },
    {
      id: 'health-fair',
      title: 'Health Fair & Blood Drive',
      description:
        'Join us at the Wellness Center Building for a Health Fair & Blood Drive, promoting community health and well-being. Connect with healthcare professionals and learn about holistic approaches to wellness.',
      image: `/dallas-yoga-fest/health-fair-1.webp`,
      carousel: [
        `/dallas-yoga-fest/health-fair-1.webp`,
        `/dallas-yoga-fest/health-fair-2.webp`,
        `/dallas-yoga-fest/health-fair-3.webp`,
        `/dallas-yoga-fest/health-fair-4.webp`,
      ],
      speaker: {
        name: 'Dr',
        title: 'Community Health Director',
        bio: 'Dr is a board-certified physician specializing in preventive medicine. He has organized numerous health fairs and blood drives, focusing on bringing holistic healthcare awareness to underserved communities.',
        image: '/api/placeholder/100/100',
      },
    },
    {
      id: 'cooking-contest',
      title: 'Sattvic Cooking Contest',
      description:
        'Participate in our Sattvic Cooking Contest and showcase your culinary skills with pure, wholesome ingredients. Learn the art of preparing food that nourishes both body and soul.',
      image: `/dallas-yoga-fest/cooking-contest-1.webp`,
      carousel: [
        `/dallas-yoga-fest/cooking-contest-1.webp`,
        `/dallas-yoga-fest/cooking-contest-2.webp`,
        `/dallas-yoga-fest/cooking-contest-3.webp`,
        `/dallas-yoga-fest/cooking-contest-4.webp`,
      ],
      speaker: {
        name: 'Kasturiji',
        title: 'Food Expert',
        bio: 'Kasturiji has been creating sattvic meals for over 25 years. She specializes in creating flavorful, balanced dishes that support spiritual practice and optimal health.',
        image: '/api/placeholder/100/100',
      },
    },
  ];

  // Initialize active slides
  useEffect(() => {
    const initialSlides: Record<string, number> = {};
    programItems.forEach((item: HighlightItem) => {
      if (item.carousel) {
        initialSlides[item.id] = 0;
      }
    });
    setActiveSlide(initialSlides);
  }, []);

  // Carousel autoplay functionality - simple and non-intrusive
  useEffect(() => {
    // Set up autoplay for carousels
    const autoplayInterval = setInterval(() => {
      programItems.forEach((item: HighlightItem) => {
        if (item.carousel && item.carousel.length > 0) {
          setActiveSlide((prev) => ({
            ...prev,
            [item.id]: (prev[item.id] + 1) % item.carousel!.length,
          }));
        }
      });
    }, 5000); // Change slide every 5 seconds - longer for better usability

    // Clean up interval on component unmount
    return () => clearInterval(autoplayInterval);
  }, []);

  // Function to set refs correctly
  const setCardRef = (el: HTMLDivElement | null, index: number) => {
    cardsRef.current[index] = el;
  };

  // Carousel controls - simplified
  const nextSlide = (id: string, maxSlides: number, e: React.MouseEvent) => {
    e.preventDefault(); // Prevent card disappearance on click
    e.stopPropagation(); // Prevent event bubbling
    setActiveSlide((prev) => ({
      ...prev,
      [id]: (prev[id] + 1) % maxSlides,
    }));
  };

  const prevSlide = (id: string, maxSlides: number, e: React.MouseEvent) => {
    e.preventDefault(); // Prevent card disappearance on click
    e.stopPropagation(); // Prevent event bubbling
    setActiveSlide((prev) => ({
      ...prev,
      [id]: (prev[id] - 1 + maxSlides) % maxSlides,
    }));
  };

  return (
    <div className="overflow-hidden bg-primaryLight">
      <section id="highlights" className="relative py-12 md:py-16" ref={sectionRef}>
        {/* Simple background */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0 bg-contain bg-center bg-no-repeat opacity-10"
            style={{
              backgroundImage: `url(${getImagePath('/dallas-yoga-fest/sketch-bg.png')})`,
              backgroundPosition: 'bottom',
              backgroundColor: 'rgba(0,0,0,0.02)',
            }}
          />
        </div>

        <div className="container mx-auto px-4">
          {/* Simple section header */}
          <div className="relative mb-20 text-center">
            <div className="absolute left-1/2 top-0 h-1 w-16 -translate-x-1/2 transform bg-primary/30 sm:w-24 md:w-32"></div>
            <h2
              className="mt-8 font-serif text-4xl font-bold text-primary md:text-5xl lg:text-6xl"
              data-aos="fade-up"
              data-aos-duration="800"
            >
              Program Highlights
            </h2>
            <p
              className="mx-auto mt-6 max-w-2xl text-lg text-gray-600"
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay="100"
            >
              Immerse yourself in transformative experiences designed to nourish your body, mind, and spirit.
            </p>
            <div className="mx-auto mt-8 flex justify-center space-x-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary/30"></span>
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary/60"></span>
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary/90"></span>
            </div>
          </div>

          {/* Featured cards section - simplified */}
          <section className="mb-16">
            <div className="container mx-auto px-4 max-w-6xl">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                {/* Left Featured Card */}
                <div className="flex flex-col items-center">
                  <div className="rounded-[30px] overflow-hidden bg-primaryLight  w-full aspect-square max-w-md">
                    <div className="relative w-full h-full rounded-xl overflow-hidden">
                      <Image
                        src={getImagePath('/dallas-yoga-fest/opening-ceremony-1.webp')}
                        alt="Opening ceremony participants"
                        fill
                        className="object-cover hover:scale-105 transition-all duration-300"
                      />
                    </div>
                  </div>
                </div>

                {/* Center Featured Card */}
                <div className="flex flex-col items-center">
                  <div className="rounded-[30px] overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 border border-[#e6d9cc] bg-primaryLight p-8 w-full h-full flex flex-col items-center justify-center text-center max-w-md">
                    <div className="w-16 h-16 mb-4">
                      <svg
                        viewBox="0 0 100 100"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-full h-full"
                      >
                        <path
                          d="M50 10L60 25L75 30L65 45L70 60L50 55L30 60L35 45L25 30L40 25L50 10Z"
                          stroke="#6d4c3d"
                          strokeWidth="2"
                        />
                        <circle cx="25" cy="40" r="5" stroke="#6d4c3d" strokeWidth="2" />
                        <circle cx="75" cy="40" r="5" stroke="#6d4c3d" strokeWidth="2" />
                        <path d="M40 70C40 65 45 60 50 60C55 60 60 65 60 70" stroke="#6d4c3d" strokeWidth="2" />
                      </svg>
                    </div>
                    <h2 className="text-primary text-xl font-semibold mb-3">
                      Opening Ceremony with Swami Mukundananda
                    </h2>
                    <p className="text-primaryDark mb-4">
                      Join us for the vibrant inauguration of Dallas Yoga Fest 2025, celebrating wellness, mindfulness,
                      and community.
                    </p>
                  </div>
                </div>

                {/* Right Featured Card */}
                <div className="flex flex-col items-center">
                  <div className="rounded-[30px] overflow-hidden w-full aspect-square max-w-md">
                    <div className="relative w-full h-full rounded-xl overflow-hidden">
                      <Image
                        src={getImagePath('/dallas-yoga-fest/opening-ceremony-2.webp')}
                        alt="Opening ceremony celebration"
                        fill
                        className="object-cover hover:scale-105 transition-all duration-300"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Main program highlights - Updated for equal height cards */}
          <section className="relative">
            <div className="relative mx-auto flex max-w-6xl flex-col items-center">
              <div className="w-full space-y-8 md:space-y-12">
                {programItems.map((highlight, index) => {
                  const isEven = index % 2 === 0;
                  const hasCarousel =
                    (highlight.id === 'cooking-contest' || highlight.id === 'health-fair') &&
                    highlight.carousel &&
                    highlight.carousel.length > 0;

                  return (
                    <div
                      key={highlight.id}
                      className="group overflow-hidden hover:shadow-lg transition-all duration-300 rounded-[50px]"
                      ref={(el) => setCardRef(el, index)}
                    >
                      <div className={`flex flex-col ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                        {/* Image section - Fixed height with scale effect on hover */}
                        <div className="relative w-full md:w-1/2 h-80 md:h-96 overflow-hidden rounded-[50px]">
                          {hasCarousel ? (
                            <div className="relative h-full w-full">
                              {/* Carousel implementation with improved visibility */}
                              <div className="relative h-full overflow-hidden">
                                {highlight.carousel?.map((image, imgIndex) => (
                                  <div
                                    key={imgIndex}
                                    className={`absolute h-full w-full transition-opacity duration-700 ease-in-out ${
                                      activeSlide[highlight.id] === imgIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                                    }`}
                                  >
                                    <Image
                                      src={getImagePath(image)}
                                      alt={`${highlight.title} - image ${imgIndex + 1}`}
                                      fill
                                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                    />
                                  </div>
                                ))}

                                {/* Improved carousel controls - higher z-index and more visible styling */}
                                <div className="absolute inset-0 flex items-center justify-between p-4 z-20">
                                  <button
                                    onClick={(e) => prevSlide(highlight.id, highlight.carousel?.length || 1, e)}
                                    className="rounded-full bg-black/50 p-3 text-white hover:bg-black/70 transition-colors shadow-md"
                                    aria-label="Previous slide"
                                  >
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      className="h-6 w-6"
                                      fill="none"
                                      viewBox="0 0 24 24"
                                      stroke="currentColor"
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 19l-7-7 7-7"
                                      />
                                    </svg>
                                  </button>
                                  <button
                                    onClick={(e) => nextSlide(highlight.id, highlight.carousel?.length || 1, e)}
                                    className="rounded-full bg-black/50 p-3 text-white hover:bg-black/70 transition-colors shadow-md"
                                    aria-label="Next slide"
                                  >
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      className="h-6 w-6"
                                      fill="none"
                                      viewBox="0 0 24 24"
                                      stroke="currentColor"
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 5l7 7-7 7"
                                      />
                                    </svg>
                                  </button>
                                </div>

                                {/* Improved dots indicator - higher z-index, more visible styling */}
                                <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2 z-20">
                                  {highlight.carousel?.map((_, dotIndex) => (
                                    <button
                                      key={dotIndex}
                                      className={`h-3 w-3 rounded-full transition-all shadow-md ${
                                        activeSlide[highlight.id] === dotIndex ? 'bg-white w-6' : 'bg-white/60'
                                      }`}
                                      onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        setActiveSlide((prev) => ({ ...prev, [highlight.id]: dotIndex }));
                                      }}
                                      aria-label={`Go to slide ${dotIndex + 1}`}
                                    />
                                  ))}
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="relative h-full w-full">
                              <Image
                                src={getImagePath(highlight.image)}
                                alt={highlight.title}
                                fill
                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                              />
                            </div>
                          )}
                        </div>

                        {/* Content section - Now with full height */}
                        <div className="flex flex-1 flex-col justify-center p-6 md:p-8 h-full">
                          <div className="mb-2 flex items-center">
                            <div className="mr-3 h-8 w-1 rounded bg-primary/20"></div>
                            <span className="text-sm font-medium uppercase tracking-wider text-primary/70">
                              Featured
                            </span>
                          </div>

                          <h3 className="mb-3 text-xl font-bold text-primary md:text-2xl">{highlight.title}</h3>

                          <p className="text-gray-700 text-sm md:text-base">{highlight.description}</p>

                          {highlight.speaker && (
                            <div className="mt-6 flex items-center border-t border-gray-100 pt-4">
                              <div className="relative h-12 w-12 overflow-hidden rounded-full border border-primary/10">
                                <Image
                                  src={highlight.speaker.image}
                                  alt={highlight.speaker.name}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                              <div className="ml-3">
                                <p className="font-medium text-primary">{highlight.speaker.name}</p>
                                <p className="text-xs text-gray-600">{highlight.speaker.title}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}

// Add this to fix the window.Aos TypeScript error
declare global {
  interface Window {
    Aos: {
      init: (config: any) => void;
    };
    gsap?: any;
  }
}
