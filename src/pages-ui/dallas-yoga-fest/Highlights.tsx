/* eslint-disable @typescript-eslint/no-explicit-any */
// ProgramHighlights.tsx
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

type HighlightItem = {
  id: string;
  title: string;
  description: string;
  image: string;
  signupLink?: string;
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

  const programItems: HighlightItem[] = [
    {
      id: 'keynote-address',
      title: 'Enlightening Keynote by Swamiji',
      description:
        "Swami Mukundananda's Keynote Address is always a much-awaited event. Each year, Swamiji delivers a highly inspirational and educational talk that highlights various aspects of the connection between the body, mind, intellect, and soul. Do not miss this wonderful opportunity to soak in the knowledge to enlighten yourself and connect with Swamiji.",
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/swamiji-keynote.webp`,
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
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest//sound-healing.webp`,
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
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/108-surya-namaskar.webp`,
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
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/breath-work-workshop.webp`,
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
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/mahamantra-chanting.webp`,
    },
    {
      id: 'health-fair',
      title: 'Health Fair & Blood Drive',
      description:
        'Join us at the Wellness Center Building for a Health Fair & Blood Drive, promoting community health and well-being. Connect with healthcare professionals and learn about holistic approaches to wellness.',
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/health-fair-1.webp`,
      signupLink: 'https://dallasyogafest.org/sign-up/health-fair',
      carousel: [
        `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/health-fair-2.webp`,
        `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/health-fair-3.webp`,
        `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/health-fair-4.webp`,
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
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/cooking-contest-1.webp`,
      signupLink: 'https://dallasyogafest.org/sign-up/cooking-contest',
      carousel: [
        `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/cooking-contest-1.webp`,
        `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/cooking-contest-2.webp`,
        `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/cooking-contest-3.webp`,
        `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/cooking-contest-4.webp`,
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
      <section id="highlights" className="relative py-10 md:py-16" ref={sectionRef}>
        {/* Simple background */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0 bg-contain bg-center bg-no-repeat opacity-10"
            style={{
              backgroundImage: `url(${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/sketch-bg.png)`,
              backgroundPosition: 'bottom',
              backgroundColor: 'rgba(0,0,0,0.02)',
            }}
          />
        </div>

        <div className="container mx-auto px-4">
          {/* Simple section header - Mobile optimized */}
          <div className="relative mb-12 md:mb-20 text-center">
            <div className="absolute left-1/2 top-0 h-1 w-16 -translate-x-1/2 transform bg-primary/30 sm:w-24 md:w-32"></div>
            <h2
              className="mt-6 md:mt-8 font-serif text-3xl md:text-4xl lg:text-6xl font-bold text-primary"
              data-aos="fade-up"
              data-aos-duration="800"
            >
              Program Highlights
            </h2>
            <p
              className="mx-auto mt-4 md:mt-6 max-w-2xl text-base md:text-lg text-gray-600 px-2"
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay="100"
            >
              Immerse yourself in transformative experiences designed to nourish your body, mind, and spirit.
            </p>
            <div className="mx-auto mt-6 md:mt-8 flex justify-center space-x-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary/30"></span>
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary/60"></span>
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary/90"></span>
            </div>
          </div>

          {/* Featured Opening Ceremony section - Enhanced and mobile optimized */}
          <section className="mb-10 md:mb-16">
            <div className="container mx-auto px-2 md:px-4 max-w-6xl">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
                {/* Left Featured Card */}
                <div className="flex flex-col items-center">
                  <div className="rounded-[50px] overflow-hidden bg-primaryLight w-full aspect-square max-w-md shadow-md hover:shadow-lg transition-all duration-300">
                    <div className="relative w-full h-full overflow-hidden">
                      <img
                        src="/dallas-yoga-fest/opening-ceremony-1.webp"
                        alt="Opening ceremony participants"
                        className="object-cover w-full h-full hover:scale-105 transition-all duration-300"
                      />
                    </div>
                  </div>
                </div>

                {/* Center Featured Card - Enhanced */}
                <div className="flex flex-col items-center">
                  <div className="rounded-[50px] overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 border-2 border-primary/20 bg-primaryLight p-6 md:p-8 w-full h-full flex flex-col items-center justify-center text-center max-w-md">
                    <div className="w-16 h-16 mb-4">
                      <Image
                        src={process.env.NEXT_PUBLIC_IMAGE_URL + `/dallas-yoga-fest/yoga-icon.png`}
                        alt="Yoga icon"
                        width={64}
                        height={64}
                        className="object-contain"
                      />
                    </div>

                    <h2 className="text-primary text-xl md:text-2xl font-semibold mb-3">
                      Opening Ceremony with Swami Mukundananda
                    </h2>
                    <p className="text-primaryDark text-sm md:text-base mb-4">
                      Join us for the vibrant inauguration of Dallas Yoga Fest 2025, celebrating wellness, mindfulness,
                      and community.
                    </p>
                    <a
                      href="#ceremony-details"
                      className="inline-flex items-center px-4 py-2 mt-2 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors shadow-md text-sm"
                    >
                      Learn More
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 ml-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                </div>

                {/* Right Featured Card */}
                <div className="flex flex-col items-center">
                  <div className="rounded-[50px] overflow-hidden w-full aspect-square max-w-md shadow-md hover:shadow-lg transition-all duration-300">
                    <div className="relative w-full h-full overflow-hidden">
                      <img
                        src="/dallas-yoga-fest/opening-ceremony-2.webp"
                        alt="Opening ceremony celebration"
                        className="object-cover w-full h-full hover:scale-105 transition-all duration-300"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Main program highlights - Updated for mobile responsiveness */}
          <section className="relative">
            <div className="relative mx-auto flex max-w-6xl flex-col items-center">
              <div className="w-full space-y-6 md:space-y-12">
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
                        <div className="relative w-full md:w-1/2 h-64 md:h-96 overflow-hidden rounded-[50px]">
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
                                    <img
                                      src={image}
                                      alt={`${highlight.title} - image ${imgIndex + 1}`}
                                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                    />
                                  </div>
                                ))}

                                {/* Improved carousel controls - higher z-index and more visible styling */}
                                <div className="absolute inset-0 flex items-center justify-between p-2 md:p-4 z-20">
                                  <button
                                    onClick={(e) => prevSlide(highlight.id, highlight.carousel?.length || 1, e)}
                                    className="rounded-full bg-black/50 p-2 md:p-3 text-white hover:bg-black/70 transition-colors shadow-md"
                                    aria-label="Previous slide"
                                  >
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      className="h-4 w-4 md:h-6 md:w-6"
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
                                    className="rounded-full bg-black/50 p-2 md:p-3 text-white hover:bg-black/70 transition-colors shadow-md"
                                    aria-label="Next slide"
                                  >
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      className="h-4 w-4 md:h-6 md:w-6"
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
                                <div className="absolute bottom-2 md:bottom-4 left-0 right-0 flex justify-center space-x-2 z-20">
                                  {highlight.carousel?.map((_, dotIndex) => (
                                    <button
                                      key={dotIndex}
                                      className={`h-2 md:h-3 rounded-full transition-all shadow-md ${
                                        activeSlide[highlight.id] === dotIndex
                                          ? 'bg-white w-4 md:w-6'
                                          : 'bg-white/60 w-2 md:w-3'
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
                              <img
                                src={highlight.image}
                                alt={highlight.title}
                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                              />
                            </div>
                          )}
                        </div>

                        {/* Content section - Made same height as image with transparent background */}
                        <div className="flex flex-1 flex-col justify-center p-4 md:p-8 h-64 md:h-96 bg-transparent">
                          <div className="mb-2 flex items-center">
                            <div className="mr-2 h-6 w-1 rounded bg-primary/20"></div>
                            <span className="text-xs md:text-sm font-medium uppercase tracking-wider text-primary/70">
                              Featured
                            </span>
                          </div>

                          <h3 className="mb-2 md:mb-3 text-lg md:text-2xl font-bold text-primary">{highlight.title}</h3>

                          <p className="text-gray-700 text-xs md:text-base">{highlight.description}</p>

                          {/* Sign-up button for specific events */}
                          {highlight.signupLink && (
                            <div className="mt-4">
                              <a
                                href={highlight.signupLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center px-4 py-2 md:px-5 md:py-2.5 text-sm rounded-full bg-primary text-white hover:bg-primary/90 transition-colors shadow-md group"
                              >
                                <span className="mr-1 md:mr-2">Sign Up Now</span>
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="h-4 w-4 md:h-5 md:w-5 transition-transform group-hover:translate-x-1"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                                  />
                                </svg>
                              </a>
                            </div>
                          )}

                          {highlight.speaker && (
                            <div className="mt-4 md:mt-6 flex items-center border-t border-gray-100 pt-3 md:pt-4">
                              <div className="flex items-center justify-center h-10 w-10 md:h-12 md:w-12 rounded-full bg-primary/10 text-primary">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="h-6 w-6 md:h-7 md:w-7"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={1.5}
                                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                  />
                                </svg>
                              </div>
                              <div className="ml-2 md:ml-3">
                                <p className="font-medium text-primary text-sm md:text-base">
                                  {highlight.speaker.name}
                                </p>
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
