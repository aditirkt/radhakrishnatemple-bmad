import React, { useEffect, useState } from 'react';

type HighlightItem = {
  id: string;
  title: string;
  description: string;
  image: string;
  signupLink?: string;
  carousel?: string[];
};

export default function ProgramHighlights() {
  // State for carousel
  const [activeSlide, setActiveSlide] = useState<Record<string, number>>({});

  const programItems: HighlightItem[] = [
    {
      id: 'keynote-address',
      title: 'Enlightening Keynote by Swamiji',
      description: "Join Swami Mukundananda's inspirational talk on body-mind-soul integration.",
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/swamiji-keynote.webp`,
    },
    {
      id: 'sound-healing',
      title: 'Sound Healing Concert',
      description: 'Experience healing Himalayan Singing Bowls for deep relaxation.',
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest//sound-healing.webp`,
    },
    {
      id: 'surya-namaskar',
      title: '108 Surya Namaskar Challenge',
      description: 'Sunrise session for spiritual transformation and vitality.',
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/108-surya-namaskar.webp`,
    },
    {
      id: 'breath-work',
      title: 'Meditation & Pranayam Sessions',
      description: 'Powerful breathing techniques to enhance practice and reduce stress.',
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/breath-work-workshop.webp`,
    },
    {
      id: 'mantra-chanting',
      title: 'Hare Rama Maha Mantra Chanting',
      description: 'Sacred sound vibrations at the Prayer Hall.',
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/mahamantra-chanting.webp`,
    },
  ];

  const specialEvents = [
    {
      id: 'health-fair',
      title: 'Health Fair & Blood Drive',
      description: 'Connect with healthcare professionals for holistic wellness.',
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/health-fair-1.webp`,
      timeSlot: 'Sat, Jun 21 • 9 AM - 12 PM',
      carousel: [
        `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/health-fair-2.webp`,
        `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/health-fair-3.webp`,
        `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/health-fair-4.webp`,
      ],
    },
    {
      id: 'cooking-contest',
      title: ' Holistic & Healthy Cooking',
      description: 'Showcase culinary skills with pure, wholesome ingredients.',
      image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/cooking-contest-1.webp`,
      timeSlot: 'Sun, Jun 22 • 11 AM',
      signupLink: 'https://rktdallas.live/cooking-contest',
      carousel: [
        `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/cooking-contest-1.webp`,
        `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/cooking-contest-2.webp`,
        `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/cooking-contest-3.webp`,
        `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/cooking-contest-4.webp`,
      ],
    },
  ];

  // Initialize active slides
  useEffect(() => {
    const initialSlides: Record<string, number> = {};
    [...programItems, ...specialEvents].forEach((item: HighlightItem) => {
      if (item.carousel) {
        initialSlides[item.id] = 0;
      }
    });
    setActiveSlide(initialSlides);
  }, []);

  // Carousel autoplay functionality
  useEffect(() => {
    const autoplayInterval = setInterval(() => {
      [...programItems, ...specialEvents].forEach((item: HighlightItem) => {
        if (item.carousel && item.carousel.length > 0) {
          setActiveSlide((prev) => ({
            ...prev,
            [item.id]: (prev[item.id] + 1) % item.carousel!.length,
          }));
        }
      });
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(autoplayInterval);
  }, []);

  // Carousel controls
  const nextSlide = (id: string, maxSlides: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveSlide((prev) => ({
      ...prev,
      [id]: (prev[id] + 1) % maxSlides,
    }));
  };

  const prevSlide = (id: string, maxSlides: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveSlide((prev) => ({
      ...prev,
      [id]: (prev[id] - 1 + maxSlides) % maxSlides,
    }));
  };

  // Helper function to render a carousel
  const renderCarousel = (item: HighlightItem) => {
    if (!item.carousel || item.carousel.length === 0) {
      return (
        <div className="relative h-full w-full">
          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-105"
          />
        </div>
      );
    }

    return (
      <div className="relative h-full w-full">
        <div className="relative h-full overflow-hidden">
          {item.carousel.map((image, imgIndex) => (
            <div
              key={imgIndex}
              className={`absolute h-full w-full transition-opacity duration-500 ease-in-out ${
                activeSlide[item.id] === imgIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img
                src={image}
                alt={`${item.title} - image ${imgIndex + 1}`}
                className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-105"
              />
            </div>
          ))}

          {/* Carousel controls */}
          <div className="absolute inset-0 flex items-center justify-between p-2 z-20">
            <button
              onClick={(e) => prevSlide(item.id, item.carousel?.length || 1, e)}
              className="rounded-full bg-black/30 p-1 text-white hover:bg-black/50 transition-colors shadow-sm"
              aria-label="Previous slide"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={(e) => nextSlide(item.id, item.carousel?.length || 1, e)}
              className="rounded-full bg-black/30 p-1 text-white hover:bg-black/50 transition-colors shadow-sm"
              aria-label="Next slide"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Dots indicator */}
          <div className="absolute bottom-2 left-0 right-0 flex justify-center space-x-1 z-20">
            {item.carousel.map((_, dotIndex) => (
              <button
                key={dotIndex}
                className={`h-1.5 rounded-full transition-all shadow-sm ${
                  activeSlide[item.id] === dotIndex ? 'bg-white w-3' : 'bg-white/60 w-1.5'
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveSlide((prev) => ({ ...prev, [item.id]: dotIndex }));
                }}
                aria-label={`Go to slide ${dotIndex + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    );
  };

  const baseURL = process.env.NEXT_PUBLIC_IMAGE_URL;

  return (
    <div className="bg-gradient-to-b from-primaryLight/40 to-primaryLight/70">
      <section id="highlights" className="relative pt-16">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0 bg-contain bg-center bg-no-repeat opacity-15"
            style={{
              backgroundImage: `url(${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/sketch-bg.png)`,
            }}
          />
        </div>

        <div className="container mx-auto px-4 max-w-7xl">
          {/* Section header */}
          <div className="relative mb-16 text-center">
            <div className="mx-auto h-0.5 w-16 bg-primary/40" data-aos="fade-up" data-aos-duration="600"></div>
            <h2
              className="mt-6 font-serif text-4xl lg:text-5xl font-bold text-primary"
              data-aos="fade-up"
              data-aos-duration="800"
            >
              Program Highlights
            </h2>
            <p
              className="mx-auto mt-4 max-w-2xl text-gray-600"
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay="100"
            >
              Immerse yourself in transformative experiences designed to nourish your body, mind, and spirit.
            </p>
          </div>

          {/* Featured Opening Ceremony section */}
          <section className="mb-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {/* Left Featured Card */}
              <div
                className="rounded-3xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300"
                data-aos="fade-right"
                data-aos-duration="800"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={`${baseURL}/dallas-yoga-fest/opening-ceremony-1.webp`}
                    alt="Opening ceremony participants"
                    className="object-cover w-full h-full hover:scale-105 transition-all duration-500"
                  />
                </div>
              </div>

              {/* Center Featured Card */}
              <div
                className="flex items-center justify-center"
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay="100"
              >
                <div className="rounded-3xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 border-2 border-primary/20 bg-white/80 backdrop-blur-sm p-8 h-full flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 mb-5 opacity-80">
                    <img src={`${baseURL}/dallas-yoga-fest/yoga-icon.png`} alt="Yoga icon" className="object-contain" />
                  </div>

                  <h2 className="text-primary text-2xl font-semibold mb-3">Opening Ceremony</h2>
                  <p className="text-primaryDark mb-4">Join the vibrant inauguration with Swami Mukundananda.</p>
                  <div className="mt-2 inline-block px-5 py-2 bg-primary/10 text-primary rounded-full font-medium">
                    Fri, Jun 20 • 6 PM to 8 PM
                  </div>
                </div>
              </div>

              {/* Right Featured Card */}
              <div
                className="rounded-3xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300"
                data-aos="fade-left"
                data-aos-duration="800"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={`${baseURL}/dallas-yoga-fest/opening-ceremony-2.webp`}
                    alt="Opening ceremony celebration"
                    className="object-cover w-full h-full hover:scale-105 transition-all duration-500"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Main highlights - 3 per row, center-aligned if only 2 events */}
          <section className="relative">
            {/* Subtle background pattern */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div
                className="absolute inset-0 bg-contain bg-center bg-no-repeat opacity-5"
                style={{
                  backgroundImage: `url(${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/sketch-bg.png)`,
                }}
              />
            </div>
            <div className="relative z-10 container mx-auto px-2 max-w-7xl">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {programItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group bg-white/80 backdrop-blur-sm flex flex-col"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-3 flex-1 flex flex-col">
                      <h3 className="text-sm font-bold text-primary mb-1 leading-tight">{item.title}</h3>
                      <p className="text-xs text-gray-600 line-clamp-3">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Special Events Section - Health Fair & Cooking Contest */}
          <section className="py-16">
            <div className="relative text-center">
              <div className="mx-auto h-0.5 w-16" data-aos="fade-up" data-aos-duration="600"></div>
              <h2
                className="mt-6 font-serif text-4xl lg:text-5xl font-bold text-primary"
                data-aos="fade-up"
                data-aos-duration="800"
              >
                Special Events
              </h2>
              <p
                className="mx-auto mt-4 max-w-2xl text-gray-600 px-4"
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay="100"
              >
                Join our community-oriented initiatives focused on wellness and mindful living
              </p>
            </div>

            <div className="space-y-8 md:space-y-12 max-w-6xl mx-auto px-4">
              {/* Health Fair - Content left, carousel right */}
              <div
                data-aos="fade-up"
                data-aos-duration="800"
                className="flex flex-col md:flex-row rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                {/* Event Details - Left */}
                <div className="p-6 md:p-8 flex flex-col justify-center md:w-1/2">
                  <div className="mb-3 flex items-center">
                    <div className="mr-2 h-5 w-1 rounded bg-primary/50"></div>
                    <span className="text-xs font-medium uppercase tracking-wider text-primary/80">
                      Community Service
                    </span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold text-primary mb-3 md:mb-4">{specialEvents[0].title}</h3>
                  <p className="text-gray-600 mb-4 md:mb-6">{specialEvents[0].description}</p>

                  <div className="mb-4 inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm">
                    {specialEvents[0].timeSlot}
                  </div>
                </div>

                {/* Event Carousel - Right */}
                <div className="md:w-1/2 h-60 md:h-80 rounded-[50px] overflow-hidden">
                  <div className="relative h-full w-full">
                    <div className="relative h-full overflow-hidden">
                      {specialEvents[0].carousel?.map((image, imgIndex) => (
                        <div
                          key={imgIndex}
                          className={`absolute h-full w-full transition-opacity duration-500 ease-in-out ${
                            activeSlide[specialEvents[0].id] === imgIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                          }`}
                        >
                          <img
                            src={image}
                            alt={`${specialEvents[0].title} - image ${imgIndex + 1}`}
                            className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-105"
                          />
                        </div>
                      ))}

                      {/* Carousel controls */}
                      <div className="absolute inset-0 flex items-center justify-between p-2 z-20">
                        <button
                          onClick={(e) => prevSlide(specialEvents[0].id, specialEvents[0].carousel?.length || 1, e)}
                          className="rounded-full bg-black/30 p-1 text-white hover:bg-black/50 transition-colors shadow-sm"
                          aria-label="Previous slide"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                          </svg>
                        </button>
                        <button
                          onClick={(e) => nextSlide(specialEvents[0].id, specialEvents[0].carousel?.length || 1, e)}
                          className="rounded-full bg-black/30 p-1 text-white hover:bg-black/50 transition-colors shadow-sm"
                          aria-label="Next slide"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      </div>

                      {/* Dots indicator */}
                      <div className="absolute bottom-2 left-0 right-0 flex justify-center space-x-1 z-20">
                        {specialEvents[0].carousel?.map((_, dotIndex) => (
                          <button
                            key={dotIndex}
                            className={`h-1.5 rounded-full transition-all shadow-sm ${
                              activeSlide[specialEvents[0].id] === dotIndex ? 'bg-white w-3' : 'bg-white/60 w-1.5'
                            }`}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setActiveSlide((prev) => ({ ...prev, [specialEvents[0].id]: dotIndex }));
                            }}
                            aria-label={`Go to slide ${dotIndex + 1}`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cooking Contest - Content right, carousel left */}
              <div
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay="100"
                className="flex flex-col md:flex-row rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                {/* Event Carousel - Left on desktop, first on mobile */}
                <div className="md:w-1/2 h-60 md:h-80 order-2 md:order-1 rounded-[50px] overflow-hidden">
                  <div className="relative h-full w-full">
                    <div className="relative h-full overflow-hidden">
                      {specialEvents[1].carousel?.map((image, imgIndex) => (
                        <div
                          key={imgIndex}
                          className={`absolute h-full w-full transition-opacity duration-500 ease-in-out ${
                            activeSlide[specialEvents[1].id] === imgIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                          }`}
                        >
                          <img
                            src={image}
                            alt={`${specialEvents[1].title} - image ${imgIndex + 1}`}
                            className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-105"
                          />
                        </div>
                      ))}

                      {/* Carousel controls */}
                      <div className="absolute inset-0 flex items-center justify-between p-2 z-20">
                        <button
                          onClick={(e) => prevSlide(specialEvents[1].id, specialEvents[1].carousel?.length || 1, e)}
                          className="rounded-full bg-black/30 p-1 text-white hover:bg-black/50 transition-colors shadow-sm"
                          aria-label="Previous slide"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                          </svg>
                        </button>
                        <button
                          onClick={(e) => nextSlide(specialEvents[1].id, specialEvents[1].carousel?.length || 1, e)}
                          className="rounded-full bg-black/30 p-1 text-white hover:bg-black/50 transition-colors shadow-sm"
                          aria-label="Next slide"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      </div>

                      {/* Dots indicator */}
                      <div className="absolute bottom-2 left-0 right-0 flex justify-center space-x-1 z-20">
                        {specialEvents[1].carousel?.map((_, dotIndex) => (
                          <button
                            key={dotIndex}
                            className={`h-1.5 rounded-full transition-all shadow-sm ${
                              activeSlide[specialEvents[1].id] === dotIndex ? 'bg-white w-3' : 'bg-white/60 w-1.5'
                            }`}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setActiveSlide((prev) => ({ ...prev, [specialEvents[1].id]: dotIndex }));
                            }}
                            aria-label={`Go to slide ${dotIndex + 1}`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Event Details - Right on desktop, first on mobile */}
                <div className="p-6 md:p-8 flex flex-col justify-center md:w-1/2 order-1 md:order-2">
                  <div className="mb-3 flex items-center">
                    <div className="mr-2 h-5 w-1 rounded bg-primary/50"></div>
                    <span className="text-xs font-medium uppercase tracking-wider text-primary/80">
                      Culinary Experience
                    </span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold text-primary mb-3 md:mb-4">{specialEvents[1].title}</h3>
                  <p className="text-gray-600 mb-4 md:mb-6">{specialEvents[1].description}</p>

                  <div className="mb-4 inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm">
                    {specialEvents[1].timeSlot}
                  </div>

                  {specialEvents[1].signupLink && (
                    <a
                      href={specialEvents[1].signupLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-5 py-2 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors shadow-md group w-fit text-sm md:text-base"
                    >
                      <span className="mr-2">Sign Up Now</span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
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
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
