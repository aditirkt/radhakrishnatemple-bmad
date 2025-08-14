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
  date?: string;
  time?: string;
  day?: string;
  isMenu?: boolean;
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
          d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0l3 3m-3-3l-3 3" />
      </svg>
    ),
    day: 'Sunday',
    date: 'Aug 17',
    time: '7:00 PM',
  },

  {
    id: 'fancy-dress',
    title: 'Kids Fancy Dress Competition',
    description: 'Dress up as Krishna, Radha, or other characters and win prizes! (Walk-ins only)',
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/fancy-dress.jpg`,
    details:
      'Participate in the popular fancy dress competition and showcase your creativity as Krishna, Radha, or other divine characters. Win exciting prizes and create unforgettable memories. Open for all age groups. Online registration is closed - walk-in registrations only at the venue.',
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
    day: 'Thursday',
    date: 'Aug 14',
    time: '5:30 PM - 7:00 PM',
  },
  {
    id: 'krishna-jhoolan',
    title: 'Krishna Jhoolan Making Workshop',
    description: 'Create beautiful Krishna Jhoolan (swing) decorations for the festival.',
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/kids-activity.jpg`,
    details:
      'Join our special workshop to create beautiful Krishna Jhoolan (swing) decorations. Learn traditional techniques to make decorative swings that are used during Janmashtami celebrations. Perfect for families and children to participate together in this creative and spiritual activity.',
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
    day: 'Friday',
    date: 'Aug 15',
    time: '5:00 PM - 6:00 PM & 6:00 PM - 7:00 PM',
  },
  {
    id: 'open-stage',
    title: 'Open Stage Performances',
    description: 'Showcase your talent in singing, dancing, and cultural performances.',
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/cultural-program.jpg`,
    details:
      'Take the stage and showcase your talents in singing and dancing. Perform solo or as a group and celebrate the spirit of Janmashtami through your artistic expressions. 4-minute dance or singing performances. Individual registration: $60, Group registration: $120.',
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
    day: 'Saturday',
    date: 'Aug 16',
    time: '1:00 PM - 4:00 PM',
  },
  {
    id: 'janmashtami-menu',
    title: 'Janmashtami Menu',
    description: 'Delicious Sattvik food without garlic & onion. Special Vrat thali and live counters.',
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/janmashtami-food.webp`,
    details:
      'Experience the divine taste of Sattvik food prepared specially for Janmashtami. Our cafeteria offers traditional fasting-friendly dishes, live dosa counter, chaat corner, and refreshing drinks. Perfect for families celebrating the festival.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
        />
      </svg>
    ),
    isMenu: true,
  },
  {
    id: 'games-flashmobs',
    title: 'Jhankis, Games, & Bhakti Beats',
    description: 'Fun games, beautiful jhankis, Bhakti Beats, delicious food stalls, and amazing vendors!',
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/games-flashmobs.jpg`,
    details:
      'Enjoy interactive games for kids, beautiful jhankis and Bhakti Beats during Janmashtami Mahotsav. Participate in various activities that make the celebration more engaging and fun for everyone. Vendors and delicious food every day!',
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
    day: 'All Days (Aug 14-17)',
    date: '',
    time: '',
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
    day: 'Saturday',
    date: 'Aug 16',
    time: '7:00 PM - 12:00 AM',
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
    day: 'Sunday',
    date: 'Aug 17',
    time: '10:30 AM - 12:30 PM',
  },
];

// Menu Popup Component
const MenuPopup = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-xl sm:rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300"
        onClick={(e: React.MouseEvent) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/90 hover:bg-white shadow-lg transition-all duration-200 hover:scale-110"
          aria-label="Close menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-gray-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Menu Image with Scroll */}
        <div className="w-full max-h-[70vh] overflow-y-auto p-4">
          <img
            src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/janmashtami-menu.jpeg`}
            alt="Janmashtami Menu"
            className="w-full h-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
};

const HighlightsSection = () => {
  const [selected, setSelected] = useState<HighlightItem | null>(null);
  const [imageLoading, setImageLoading] = useState<{ [key: string]: boolean }>({});
  const [showMenu, setShowMenu] = useState(false);
  const [showImagePopup, setShowImagePopup] = useState(false);

  const openModal = (item: HighlightItem) => {
    if (item.id === 'fancy-dress' || item.id === 'krishna-jhoolan') {
      // Scroll to registration section for these events
      const registrationSection = document.getElementById('registration');
      if (registrationSection) {
        registrationSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    } else if (item.id === 'janmashtami-menu') {
      // Redirect to tiffin page
      window.open('https://www.radhakrishnatemple.net/tiffin', '_blank');
    } else {
      setSelected(item);
    }
  };

  const closeModal = () => setSelected(null);
  const closeMenu = () => setShowMenu(false);
  const closeImagePopup = () => setShowImagePopup(false);

  const handleImageClick = (item: HighlightItem, e: React.MouseEvent | React.KeyboardEvent) => {
    e.stopPropagation(); // Prevent event from bubbling up to the card click
    if (item.id === 'janmashtami-menu') {
      setShowImagePopup(true);
    }
  };

  const handleImageLoad = (id: string) => {
    setImageLoading((prev) => ({ ...prev, [id]: false }));
  };

  const handleImageError = (id: string) => {
    setImageLoading((prev) => ({ ...prev, [id]: false }));
  };

  return (
    <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        {/* Modern Header */}
        <div
          data-animate="fadeInUp"
          data-delay="0.2"
          data-duration="0.8"
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <div
            data-animate="scaleIn"
            data-delay="0.4"
            data-duration="0.6"
            className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-primary/10 rounded-2xl mb-3 sm:mb-4"
          >
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-primary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h2
            data-animate="fadeInUp"
            data-delay="0.6"
            data-duration="1.0"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-marcellus text-gray-900 mb-3 sm:mb-4 leading-tight"
          >
            Event Highlights
          </h2>
          <p
            data-animate="fadeInUp"
            data-delay="0.8"
            data-duration="1.0"
            className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto font-satoshi-regular leading-relaxed px-4"
          >
            Discover the wonderful activities and experiences that await you at our Janmashtami celebration
          </p>
        </div>

        {/* Modern Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          {highlights.map((item, index) => (
            <div
              key={item.id}
              data-animate="fadeInUp"
              data-delay={`${0.2 + index * 0.1}`}
              data-duration="0.8"
              className={`group relative ${index % 2 === 0 ? 'bg-primaryLight' : 'bg-white'} rounded-xl border border-gray-100 hover:border-gray-200 transition-all duration-300 cursor-pointer overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1`}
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
              <div
                className={`relative w-full h-48 sm:h-52 md:h-56 overflow-hidden ${item.id === 'janmashtami-menu' ? 'cursor-pointer' : ''}`}
                onClick={(e) => item.id === 'janmashtami-menu' && handleImageClick(item, e)}
                role={item.id === 'janmashtami-menu' ? 'button' : undefined}
                tabIndex={item.id === 'janmashtami-menu' ? 0 : undefined}
                onKeyDown={
                  item.id === 'janmashtami-menu'
                    ? (e: React.KeyboardEvent) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleImageClick(item, e);
                        }
                      }
                    : undefined
                }
                aria-label={item.id === 'janmashtami-menu' ? 'View Janmashtami menu' : undefined}
              >
                {imageLoading[item.id] !== false && (
                  <div className="absolute inset-0 bg-gray-100 animate-pulse flex items-center justify-center">
                    <div className="w-5 h-5 sm:w-6 sm:h-6 border-2 border-gray-300 border-t-primary rounded-full animate-spin"></div>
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
              <div className="p-3 sm:p-4 md:p-6">
                {/* Icon and Title together */}
                <div className="flex items-center gap-3 mb-4 sm:mb-5">
                  <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-all duration-300 flex-shrink-0 shadow-sm group-hover:shadow-md">
                    <div className="text-primary group-hover:text-primaryDark transition-colors scale-110">
                      {item.icon}
                    </div>
                  </div>
                  <h3 className="text-lg sm:text-xl font-marcellus text-gray-900 group-hover:text-primary transition-all duration-300 font-semibold">
                    {item.title}
                  </h3>
                </div>

                {/* Date and Time Info */}
                {item.day && item.date && item.time && (
                  <div className="mb-3 sm:mb-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2">
                      <div className="flex items-center gap-1 sm:gap-2">
                        <svg
                          className="w-3 h-3 sm:w-4 sm:h-4 text-primary flex-shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                        <span className="text-xs sm:text-sm font-medium text-gray-700">
                          {item.day}, {item.date}
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        {item.id === 'krishna-jhoolan' ? (
                          <>
                            <div className="flex items-center gap-1 sm:gap-2">
                              <svg
                                className="w-3 h-3 sm:w-4 sm:h-4 text-primary flex-shrink-0"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={1.5}
                                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                              </svg>
                              <span className="text-xs sm:text-sm font-medium text-gray-700">
                                <span className="font-semibold">Slot 1:</span> 5:00 PM - 6:00 PM
                              </span>
                            </div>
                            <div className="flex items-center gap-1 sm:gap-2">
                              <svg
                                className="w-3 h-3 sm:w-4 sm:h-4 text-primary flex-shrink-0"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={1.5}
                                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                              </svg>
                              <span className="text-xs sm:text-sm font-medium text-gray-700">
                                <span className="font-semibold">Slot 2:</span> 6:00 PM - 7:00 PM
                              </span>
                            </div>
                          </>
                        ) : (
                          <div className="flex items-center gap-1 sm:gap-2">
                            <svg
                              className="w-3 h-3 sm:w-4 sm:h-4 text-primary flex-shrink-0"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                              />
                            </svg>
                            <span className="text-xs sm:text-sm font-medium text-gray-700">{item.time}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <p className="text-gray-700 font-satoshi-regular leading-relaxed mb-4 sm:mb-5 text-sm sm:text-base">
                  {item.description}
                </p>

                {/* Enhanced CTA */}
                <div className="flex items-center text-primary font-semibold group-hover:text-primaryDark transition-all duration-300">
                  <span className="mr-2 text-sm sm:text-base">
                    {item.id === 'fancy-dress' || item.id === 'krishna-jhoolan' ? 'Register Now' : 'Learn More'}
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-2 transition-transform duration-300"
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

        {/* Modern Modal  */}
        {selected && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={closeModal}
          >
            <div
              className="relative bg-white rounded-xl sm:rounded-2xl max-w-sm sm:max-w-2xl w-full max-h-[90vh] sm:max-h-[85vh] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300"
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/90 hover:bg-white shadow-lg transition-all duration-200 hover:scale-110"
                aria-label="Close modal"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Image */}
              <div className="relative w-full h-64 sm:h-80 overflow-hidden">
                <img src={selected.image} alt={selected.title} className="object-contain object-center w-full h-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-4 sm:p-6">
                <div className="flex items-center mb-3 sm:mb-4">
                  <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-lg sm:rounded-xl mr-3 sm:mr-4">
                    <div className="text-primary text-lg sm:text-xl">{selected.icon}</div>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-marcellus text-gray-900">{selected.title}</h2>
                </div>

                {/* Date and Time in Modal */}
                {selected.day && selected.date && selected.time && (
                  <div className="mb-3 sm:mb-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <svg
                          className="w-4 h-4 text-primary flex-shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                        <span className="text-sm font-medium text-gray-700">
                          {selected.day}, {selected.date}
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        {selected.id === 'krishna-jhoolan' ? (
                          <>
                            <div className="flex items-center gap-2">
                              <svg
                                className="w-4 h-4 text-primary flex-shrink-0"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={1.5}
                                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                              </svg>
                              <span className="text-sm font-medium text-gray-700">
                                <span className="font-semibold">Slot 1:</span> 5:00 PM - 6:00 PM
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <svg
                                className="w-4 h-4 text-primary flex-shrink-0"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={1.5}
                                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                              </svg>
                              <span className="text-sm font-medium text-gray-700">
                                <span className="font-semibold">Slot 2:</span> 6:00 PM - 7:00 PM
                              </span>
                            </div>
                          </>
                        ) : (
                          <div className="flex items-center gap-2">
                            <svg
                              className="w-4 h-4 text-primary flex-shrink-0"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                              />
                            </svg>
                            <span className="text-sm font-medium text-gray-700">{selected.time}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <p className="text-gray-700 leading-relaxed text-sm sm:text-base font-satoshi-regular mb-4 sm:mb-6">
                  {selected.details}
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  {(selected.id === 'fancy-dress' ||
                    selected.id === 'krishna-jhoolan' ||
                    selected.id === 'open-stage') && (
                    <button
                      onClick={() => {
                        closeModal();
                        const registrationSection = document.getElementById('registration');
                        if (registrationSection) {
                          registrationSection.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start',
                          });
                        }
                      }}
                      className="w-full sm:flex-1 px-4 sm:px-6 py-2.5 sm:py-3 bg-primary text-white rounded-lg sm:rounded-xl font-medium hover:bg-primaryDark transition-colors duration-200 shadow-lg hover:shadow-xl text-center text-sm sm:text-base"
                    >
                      Register Now
                    </button>
                  )}
                  <button
                    onClick={closeModal}
                    className={`w-full sm:flex-1 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg sm:rounded-xl font-medium transition-all duration-200 text-center text-sm sm:text-base ${
                      selected.id === 'fancy-dress' || selected.id === 'krishna-jhoolan' || selected.id === 'open-stage'
                        ? 'border-2 border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'
                        : 'bg-primary text-white hover:bg-primaryDark shadow-lg hover:shadow-xl'
                    }`}
                  >
                    {selected.id === 'fancy-dress' || selected.id === 'krishna-jhoolan' || selected.id === 'open-stage'
                      ? 'Close'
                      : 'Got it'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Menu Popup */}
        <MenuPopup isOpen={showMenu} onClose={closeMenu} />

        {/* Image Popup for Janmashtami Menu */}
        {showImagePopup && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={closeImagePopup}
          >
            <div
              className="relative bg-white rounded-xl sm:rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300"
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeImagePopup}
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/90 hover:bg-white shadow-lg transition-all duration-200 hover:scale-110"
                aria-label="Close image popup"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Janmashtami Menu Image */}
              <div className="w-full max-h-[70vh] overflow-y-auto p-4">
                <img
                  src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/janmashtami-menu.jpeg`}
                  alt="Janmashtami Menu"
                  className="w-full h-auto object-contain"
                />
              </div>

              {/* Title */}
              <div className="p-4 border-t border-gray-200 bg-gray-50">
                <h3 className="text-lg font-marcellus text-gray-900 text-center">Janmashtami Menu</h3>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default HighlightsSection;
