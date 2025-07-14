'use client';
import React, { useState } from 'react';

type HighlightItem = {
  id: string;
  title: string;
  description: string;
  image: string;
  details: string;
  icon: React.ReactNode;
  signupLink?: string;
};

const highlights: HighlightItem[] = [
  {
    id: 'dahi-handi',
    title: 'Dahi Handi Celebration',
    description: 'Traditional Dahi Handi breaking ceremony and festivities.',
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/dahi-handi.jpg`,
    details:
      "Experience the traditional Dahi Handi celebration where participants form human pyramids to break the pot of curd, symbolizing Lord Krishna's childhood pastime. Join in this exciting and traditional celebration.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01"
        />
      </svg>
    ),
  },

  {
    id: 'fancy-dress',
    title: 'Fancy Dress Competition ✨',
    description: 'Dress up as Krishna, Radha, or other characters and win prizes!',
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/fancy-dress.jpg`,
    details:
      'Participate in the popular fancy dress competition and showcase your creativity as Krishna, Radha, or other divine characters. Win exciting prizes and create unforgettable memories. Open for all age groups.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
        />
      </svg>
    ),
    signupLink: 'https://rktdallas.live/fancy-dress',
  },
  {
    id: 'kids-activities',
    title: 'Kids Activities & Workshops 🎨',
    description: 'Fun workshops, games, and creative activities for children.',
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/kids-activity.jpg`,
    details:
      "Special activities and workshops designed for children to learn and have fun during the festival. From creative art workshops to exciting games, there's something for every child to enjoy and learn.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
        />
      </svg>
    ),
    signupLink: 'https://rktdallas.live/kids-activities',
  },
  {
    id: 'open-stage',
    title: 'Open Stage Performances 🎶',
    description: 'Showcase your talent in singing, dancing, and cultural performances.',
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/cultural-program.jpg`,
    details:
      'Take the stage and showcase your talents in singing, dancing, or cultural performances. Open stage for all age groups with exciting prizes. Join us in celebrating the spirit of Janmashtami through your artistic expressions.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
        />
      </svg>
    ),
    signupLink: 'https://rktdallas.live/open-stage',
  },
  {
    id: 'games-flashmobs',
    title: 'Jhankis, Games, & Bhakti Beats',
    description: 'Interactive games, beautiful jhankis, and Bhakti Beats.',
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/games-flashmobs.jpg`,
    details:
      'Enjoy interactive games, beautiful jhankis, and Bhakti Beats throughout the event. Participate in various activities that make the celebration more engaging and fun for everyone.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    id: 'midnight-celebration',
    title: 'Grand Krishna Janmotsav at Midnight',
    description: 'Celebrate the divine birth of Lord Krishna at midnight.',
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/midnight-celebration.jpg`,
    details:
      "Join us for the grand celebration of Lord Krishna's birth at midnight. Experience the divine atmosphere with special prayers, bhajans, and celebrations marking the auspicious moment of Krishna's birth.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
        />
      </svg>
    ),
  },
  {
    id: 'live-events',
    title: 'Live Events & Kirtans with Swamiji',
    description: 'Experience divine kirtans and spiritual discourses with Swamiji.',
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/bhajan.jpg`,
    details:
      'Join us for soul-stirring kirtans and spiritual discourses led by Swamiji. Experience the divine connection through devotional music and spiritual teachings that will uplift your soul and create a sacred atmosphere.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
        />
      </svg>
    ),
  },
];

const HighlightsSection = () => {
  const [selected, setSelected] = useState<HighlightItem | null>(null);
  const [imageLoading, setImageLoading] = useState<{ [key: string]: boolean }>({});

  const openModal = (item: HighlightItem) => {
    if (item.signupLink && (item.id === 'fancy-dress' || item.id === 'kids-activities' || item.id === 'open-stage')) {
      window.open(item.signupLink, '_blank');
    } else {
      setSelected(item);
    }
  };
  const closeModal = () => setSelected(null);

  const handleImageLoad = (id: string) => {
    setImageLoading((prev) => ({ ...prev, [id]: false }));
  };

  const handleImageError = (id: string) => {
    setImageLoading((prev) => ({ ...prev, [id]: false }));
  };

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Modern Header */}
        <div data-animate="fadeInUp" data-delay="0.2" data-duration="0.8" className="text-center mb-20">
          <div
            data-animate="scaleIn"
            data-delay="0.4"
            data-duration="0.6"
            className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-6"
          >
            <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h2
            data-animate="fadeInUp"
            data-delay="0.6"
            data-duration="1.0"
            className="text-5xl md:text-6xl font-marcellus text-gray-900 mb-6 leading-tight"
          >
            Event Highlights
          </h2>
          <p
            data-animate="fadeInUp"
            data-delay="0.8"
            data-duration="1.0"
            className="text-xl text-gray-600 max-w-3xl mx-auto font-satoshi-regular leading-relaxed"
          >
            Discover the wonderful activities and experiences that await you at our Janmashtami celebration
          </p>
        </div>

        {/* Modern Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <div
              key={item.id}
              data-animate="fadeInUp"
              data-delay={`${0.2 + index * 0.1}`}
              data-duration="0.8"
              className={`group relative ${index % 2 === 0 ? 'bg-primaryLight' : 'bg-white'} rounded-2xl border border-gray-100 hover:border-gray-200 transition-all duration-300 cursor-pointer overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2`}
              onClick={() => openModal(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e: React.KeyboardEvent) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openModal(item);
                }
              }}
              aria-label={`Learn more about ${item.title}`}
            >
              {/* Image Container */}
              <div className="relative w-full h-64 overflow-hidden">
                {imageLoading[item.id] !== false && (
                  <div className="absolute inset-0 bg-gray-100 animate-pulse flex items-center justify-center">
                    <div className="w-8 h-8 border-2 border-gray-300 border-t-primary rounded-full animate-spin"></div>
                  </div>
                )}
                <img
                  src={item.image}
                  alt={item.title}
                  className={`object-cover object-top w-full h-full transition-all duration-500 group-hover:scale-105 ${
                    imageLoading[item.id] === false ? 'opacity-100' : 'opacity-0'
                  }`}
                  onLoad={() => handleImageLoad(item.id)}
                  onError={() => handleImageError(item.id)}
                />
                {/* Subtle Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="p-8">
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <div className="text-primary group-hover:text-primaryDark transition-colors">{item.icon}</div>
                </div>

                <h3 className="text-2xl font-marcellus text-gray-900 mb-4 group-hover:text-primary transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-gray-600 font-satoshi-regular leading-relaxed mb-6">{item.description}</p>

                {/* Modern CTA */}
                <div className="flex items-center text-primary font-medium group-hover:text-primaryDark transition-colors">
                  <span className="mr-3">{item.signupLink ? 'Sign Up' : 'Learn More'}</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modern Modal */}
        {selected && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={closeModal}
          >
            <div
              className="relative bg-white rounded-2xl md:rounded-3xl max-w-4xl w-full max-h-[95vh] md:max-h-[90vh] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300"
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-2 right-2 md:top-6 md:right-6 z-10 p-2 md:p-3 rounded-full bg-white/90 hover:bg-white shadow-lg transition-all duration-200 hover:scale-110"
                aria-label="Close modal"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 md:w-6 md:h-6 text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Image */}
              <div className="relative w-full h-48 sm:h-64 md:h-80 overflow-hidden">
                <img src={selected.image} alt={selected.title} className="object-cover w-full h-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-4 sm:p-6 md:p-10">
                <div className="flex flex-col sm:flex-row sm:items-center mb-4 sm:mb-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-primary/10 rounded-xl sm:rounded-2xl mb-3 sm:mb-0 sm:mr-4 md:mr-6">
                    <div className="text-primary text-lg sm:text-xl md:text-2xl">{selected.icon}</div>
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-marcellus text-gray-900">{selected.title}</h2>
                </div>

                <p className="text-gray-700 leading-relaxed text-base sm:text-lg font-satoshi-regular mb-6 sm:mb-8">
                  {selected.details}
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  {selected.signupLink && (
                    <a
                      href={selected.signupLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 sm:px-8 py-3 sm:py-4 bg-primary text-white rounded-xl font-medium hover:bg-primaryDark transition-colors duration-200 shadow-lg hover:shadow-xl text-center"
                    >
                      Sign Up Now
                    </a>
                  )}
                  <button
                    onClick={closeModal}
                    className={`px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-medium transition-all duration-200 text-center ${
                      selected.signupLink
                        ? 'border-2 border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'
                        : 'bg-primary text-white hover:bg-primaryDark shadow-lg hover:shadow-xl'
                    }`}
                  >
                    {selected.signupLink ? 'Close' : 'Got it'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default HighlightsSection;
