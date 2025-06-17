import React, { useEffect, useState, useCallback, useMemo } from 'react';

import Link from 'next/link';

import { motion, AnimatePresence } from 'framer-motion';

import { X, ChevronRight, Clock, MapPin, Calendar } from 'lucide-react';

import MenuModal from './MenuModal';

type HighlightItem = {
  id: string;
  title: string;
  description: string;
  image: string;
  signupLink?: string;
  carousel?: string[];
  timeSlot?: string;
  showModal?: boolean;
  detailedDescription?: string;
  location?: string;
  date?: string;
  duration?: string;
  instructor?: string;
};

// Reusable carousel component
const Carousel = React.memo(
  ({
    images,
    activeIndex,
    onPrev,
    onNext,
    onDotClick,
  }: {
    images: string[];
    activeIndex: number;
    onPrev: (e: React.MouseEvent) => void;
    onNext: (e: React.MouseEvent) => void;
    onDotClick: (index: number) => void;
  }) => (
    <div className="relative h-full w-full">
      <div className="relative h-full overflow-hidden">
        {images.map((image, imgIndex) => (
          <div
            key={imgIndex}
            className={`absolute h-full w-full transition-opacity duration-500 ease-in-out ${
              activeIndex === imgIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <img
              src={image}
              alt={`Image ${imgIndex + 1}`}
              className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-105"
            />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 flex items-center justify-between p-2 z-20">
        <button
          onClick={onPrev}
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
          onClick={onNext}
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
      <div className="absolute bottom-2 left-0 right-0 flex justify-center space-x-1 z-20">
        {images.map((_, dotIndex) => (
          <button
            key={dotIndex}
            className={`h-1.5 rounded-full transition-all shadow-sm ${
              activeIndex === dotIndex ? 'bg-white w-3' : 'bg-white/60 w-1.5'
            }`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onDotClick(dotIndex);
            }}
            aria-label={`Go to slide ${dotIndex + 1}`}
          />
        ))}
      </div>
    </div>
  ),
);

Carousel.displayName = 'Carousel';

// Reusable event card component
const EventCard = React.memo(
  ({ item, onClick, index }: { item: HighlightItem; onClick: () => void; index: number }) => (
    <motion.div
      className={`group relative rounded-[50px] overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer border-2 border-dashed border-primary/30 flex flex-col w-full max-w-sm ${
        index % 2 === 0 ? 'bg-primary/10' : 'bg-primaryLight/40'
      }`}
      onClick={onClick}
      whileHover={{ y: -5 }}
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0" />
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-primary mb-2">{item.title}</h3>
        <p className="text-gray-600 text-sm mb-3">{item.description}</p>
        <div className="mt-auto text-sm text-primary border-t border-primary/10 pt-3">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{item.date}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{item.timeSlot}</span>
          </div>
        </div>
      </div>
      <div className="absolute top-3 right-3">
        <div className="bg-white/90 p-1.5 rounded-full shadow-lg">
          <ChevronRight className="w-4 h-4 text-primary" />
        </div>
      </div>
    </motion.div>
  ),
);

EventCard.displayName = 'EventCard';

// Modal component for program highlights
const ProgramModal = React.memo(
  ({ isOpen, onClose, item }: { isOpen: boolean; onClose: () => void; item: HighlightItem }) => {
    if (!isOpen) return null;

    const handleKeynoteRegistration = useCallback(
      (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        onClose();
        const registerSection = document.getElementById('register');
        if (registerSection) {
          registerSection.scrollIntoView({ behavior: 'smooth' });
        }
      },
      [onClose],
    );

    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 hover:bg-white transition-colors"
            >
              <X className="w-6 h-6 text-gray-600" />
            </button>

            <div className="relative aspect-video w-full">
              <img src={item.image} alt={item.title} className="object-cover w-full h-full rounded-t-3xl" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <h2 className="text-3xl font-bold text-white mb-2">{item.title}</h2>
                {item.timeSlot && (
                  <div className="flex items-center gap-2 text-white/90">
                    <Clock className="w-4 h-4" />
                    <span>{item.timeSlot}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 text-gray-700">
                {item.date && (
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm text-gray-500">Date</p>
                      <p className="font-medium">{item.date}</p>
                    </div>
                  </div>
                )}
                {item.location && (
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm text-gray-500">Location</p>
                      <p className="font-medium">{item.location}</p>
                    </div>
                  </div>
                )}
                {item.duration && (
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm text-gray-500">Duration</p>
                      <p className="font-medium">{item.duration}</p>
                    </div>
                  </div>
                )}
                {item.instructor && (
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-xs text-primary">👤</span>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Instructor</p>
                      <p className="font-medium">{item.instructor}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="prose max-w-none">
                <p className="text-gray-600 mb-6">{item.detailedDescription || item.description}</p>
              </div>

              {item.id === 'swamiji-keynote' ? (
                <div className="mt-8 space-y-4">
                  <a
                    href="https://www.jkyog.org/ishavasya-upanishad-by-swami-mukundananda"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors"
                  >
                    Learn More About the Book
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </a>
                  <div>
                    <button
                      onClick={handleKeynoteRegistration}
                      className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors"
                    >
                      Register Now
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </button>
                  </div>
                </div>
              ) : item.signupLink ? (
                <div className="mt-8">
                  <a
                    href={item.signupLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors"
                  >
                    Sign Up Now
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </a>
                </div>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    );
  },
);

ProgramModal.displayName = 'ProgramModal';

export default function ProgramHighlights() {
  // State hooks
  const [activeSlide, setActiveSlide] = useState<Record<string, number>>({});
  const [isMenuModalOpen, setIsMenuModalOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<HighlightItem | null>(null);

  // Memoized data
  const programItems = useMemo(
    () => [
      {
        id: 'ayurveda-workshop',
        title: 'Protect Your Health through Ayurveda',
        description: 'Learn Ayurveda, Panchakarma & Yoga with HoD Dr. Harsha Panchakarma.',
        detailedDescription:
          'Discover the ancient wisdom of Ayurveda and its practical applications in modern life. Learn how to protect your health from lifestyle disorders through the combined practices of Ayurveda, Panchakarma, and Yoga.',
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/ayurveda.webp`,
        date: 'June 21st',
        timeSlot: '2:15 PM',
        location: 'Wellness Center',
        duration: '1.5 hours',
        instructor: 'Dr. Harsha Panchakarma',
      },
      {
        id: 'surya-namaskar',
        title: '108 Surya Namaskar & various yoga',
        description: 'Sunrise session for spiritual transformation and vitality.',
        detailedDescription:
          'Join us for this transformative sunrise session featuring 108 Sun Salutations. This powerful practice combines physical exercise with spiritual elements for complete transformation.',
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/108-surya-namaskar.webp`,
        date: 'June 22nd',
        timeSlot: '7:00 AM',
        location: 'Outdoor Temple Grandstair',
        duration: '2 hours',
        instructor: 'Devi',
      },
      {
        id: 'special-menu',
        title: 'Special Healthy Menu',
        description: 'Enjoy nutritious and delicious meals at the Yugal Kunj Canteen throughout the event.',
        detailedDescription:
          'Experience a specially curated menu of nutritious and delicious meals at the Yugal Kunj Canteen. Our menu is designed to complement your yoga practice and promote overall wellness.',
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/healthy-menu.jpg`,
        date: 'June 22nd',
        timeSlot: '9:00 AM',
        location: 'Yugal Kunj Canteen',
        showModal: true,
      },

      {
        id: 'yoga-svyasa',
        title: 'The Role of Yoga Managing Diabetes & improving Heart Health by SVYASA',
        description: 'Join our workshop to learn simple yoga for better heart and diabetes health.',
        detailedDescription:
          'Yoga is known to support diabetes managment by improving insulin sensitivity and reducing stress. It also benefits heart health by promoting circulation and relaxation. This workhsop includes a simple, easy-to-follow talk and gentle yoga practice suitable for all levels. Learn evidence-informed science and practical techniques you can use daily to support your health and well-being. ',
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/diabetes-workshop-svyasa.webp`,
        date: 'June 22nd',
        timeSlot: '1:45 PM',
        location: 'Lecture Hall/CICE 1st Floor',
        duration: '2 hours',
        instructor: 'Smitha Mallaiah and Vishwarup N.',
      },

      {
        id: 'sound-healing',
        title: 'Sound Healing Concert',
        description: 'Experience healing Himalayan Singing Bowls for deep relaxation.',
        detailedDescription:
          'Immerse yourself in the healing vibrations of Himalayan Singing Bowls. This transformative sound healing session creates a sacred space for deep rest and energetic alignment.',
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/sound-healing.webp`,
        date: 'June 21st',
        timeSlot: '5:30 PM',
        location: 'Main Hall',
        duration: '1.5 hours',
        instructor: 'Etani',
      },
      {
        id: 'devotional-dance',
        title: 'Devotional Beats: Bhakti Flow through Sacred Dance',
        description: 'Experience the perfect fusion of fitness and spirituality with Vivek and Monika.',
        detailedDescription:
          'Experience the perfect fusion of fitness and spirituality in this unique dance class. Led by BollyX instructors Monika and Vivek, this session combines traditional devotional movements with modern fitness elements.',
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/dance-yoga.webp`,
        date: 'June 21st',
        timeSlot: '3:30 PM',
        location: 'Lecture Hall/CICE 1st Floor',
        duration: '1 hour',
        instructor: 'Monika and Vivek',
      },

      {
        id: 'meditation-pranayam',
        title: 'Yoga, Meditation, Breath Work & More',
        description:
          'Experience a variety of yoga exercises, meditation sessions, breath work, and more throughout the event.',
        detailedDescription:
          'Experience a variety of yoga exercises, meditation sessions, breath work, and more throughout the event. Yoga sessions are provided by Kerry, Lhakpa, Erin, Con, Oksana, Jason Levitt, Dean, Jay, and others. Check the schedule and teacher bios for more details on each instructor and their unique offerings.',
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/breath-work-workshop.webp`,
        date: 'June 21st',
        timeSlot: '8:00 AM',
        location: 'Meditation Hall',
      },
      {
        id: 'mantra-chanting',
        title: 'Hare Nam Maha Mantra Chanting',
        description: 'Join us for a powerful session of Hare Krishna Maha Mantra chanting.',
        detailedDescription:
          'Experience the transformative power of the Hare Krishna Maha Mantra in this special chanting session. Join the community in creating divine vibrations that uplift the soul.',
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/mahamantra-chanting.webp`,
        date: 'June 21st',
        timeSlot: '7:00 PM',
        location: 'Main Hall',
        duration: '1 hour',
      },
    ],
    [],
  );

  const specialEvents = useMemo(
    () => [
      {
        id: 'swamiji-keynote',
        title: "Swamiji's Enlightening Keynote & Book Launch",
        description: 'Join Swami Mukundananda for an inspiring keynote address and special book launch event.',
        detailedDescription:
          'Experience an enlightening keynote address by Swami Mukundananda on harmonizing body, mind, and soul with the universe, followed by the special launch of his latest spiritual literature "Ishavasya Upanishad". The event will include a book reading, Q&A session, and book signing opportunity.',
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/book-launch.webp`,
        timeSlot: 'Fri, Jun 21 • 1:00 PM',
        location: 'Main Hall',
        duration: '1.5 hours',
        instructor: 'Swami Mukundananda',
        signupLink: '#register',
        showModal: true,
        carousel: [
          `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/book-launch.webp`,
          `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/swamiji-keynote.webp`,
        ],
      },
      {
        id: 'surya-namaskar-special',
        title: '108 Surya Namaskar Challenge',
        description: 'Join us for a transformative sunrise session featuring 108 Sun Salutations.',
        detailedDescription:
          'Experience the power of 108 Sun Salutations in this special sunrise session. This ancient practice combines physical exercise with spiritual elements for complete transformation. Perfect for all levels, this session will energize your body, calm your mind, and uplift your spirit.',
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/108-surya-namaskar.webp`,
        timeSlot: 'Sat, Jun 22 • 7:00 AM',
        location: 'Outdoor Temple Grandstair',
        duration: '2 hours',
        instructor: 'Devi',
        showModal: true,
        carousel: [
          `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/surya-namaskar-1.webp`,
          `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/surya-namaskar-2.webp`,
          `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/surya-namaskar-3.webp`,
        ],
      },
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
        title: 'Healthy Cooking Contest',
        description: 'Showcase culinary skills with pure, wholesome ingredients.',
        image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/cooking-contest-1.webp`,
        timeSlot: 'Sun, Jun 22 • 9 AM',
        signupLink: 'https://rktdallas.live/cooking-contest',
        carousel: [
          `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/cooking-contest-1.webp`,
          `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/cooking-contest-2.webp`,
          `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/cooking-contest-3.webp`,
          `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/cooking-contest-4.webp`,
        ],
      },
    ],
    [],
  );

  // Memoized event handlers
  const handleKeynoteRegistration = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedProgram(null);
    const registerSection = document.getElementById('register');
    if (registerSection) {
      registerSection.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const nextSlide = useCallback((id: string, maxSlides: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveSlide((prev) => ({
      ...prev,
      [id]: (prev[id] + 1) % maxSlides,
    }));
  }, []);

  const prevSlide = useCallback((id: string, maxSlides: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveSlide((prev) => ({
      ...prev,
      [id]: (prev[id] - 1 + maxSlides) % maxSlides,
    }));
  }, []);

  const handleDotClick = useCallback((id: string, index: number) => {
    setActiveSlide((prev) => ({ ...prev, [id]: index }));
  }, []);

  const handleProgramItemClick = useCallback((item: HighlightItem) => {
    if (item.id === 'special-menu') {
      setIsMenuModalOpen(true);
    } else if (item.showModal || item.id === 'swamiji-keynote') {
      setSelectedProgram(item);
    } else {
      setSelectedProgram(item);
    }
  }, []);

  // Effects
  useEffect(() => {
    const initialSlides: Record<string, number> = {};
    [...programItems, ...specialEvents].forEach((item: HighlightItem) => {
      if (item.carousel) {
        initialSlides[item.id] = 0;
      }
    });
    setActiveSlide(initialSlides);
  }, []); // Empty dependency array since we only want this to run once

  useEffect(() => {
    const autoplayInterval = setInterval(() => {
      setActiveSlide((prev) => {
        const newSlides = { ...prev };
        [...programItems, ...specialEvents].forEach((item: HighlightItem) => {
          if (item.carousel && item.carousel.length > 0) {
            newSlides[item.id] = (prev[item.id] + 1) % item.carousel.length;
          }
        });
        return newSlides;
      });
    }, 5000);

    return () => clearInterval(autoplayInterval);
  }, [programItems, specialEvents]);

  const baseURL = process.env.NEXT_PUBLIC_IMAGE_URL;

  return (
    <div className="bg-white font-marcellus">
      <section id="highlights" className="relative py-16">
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Section header */}
          <div className="relative mb-16 text-center">
            <div className="mx-auto h-0.5 w-16 bg-primary/40" data-aos="fade-up" data-aos-duration="600"></div>
            <h2 className="mt-6 text-4xl lg:text-5xl font-bold text-primary" data-aos="fade-up" data-aos-duration="800">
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
          {/* Special Events Section - Health Fair & Cooking Contest */}
          <section className="pb-16">
            <div className="relative text-center">
              <div className="mx-auto h-0.5 w-16" data-aos="fade-up" data-aos-duration="600"></div>
              <h2
                className="mt-6 text-4xl lg:text-5xl font-bold text-primary"
                data-aos="fade-up"
                data-aos-duration="800"
              >
                Special Events
              </h2>
              <p
                className="mx-auto my-4 max-w-2xl text-gray-600 px-4"
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay="100"
              >
                Join our community-oriented initiatives focused on wellness and mindful living
              </p>
            </div>

            <div className="space-y-8 md:space-y-12 max-w-6xl mx-auto px-4">
              {/* 108 Surya Namaskar - Content left, carousel right */}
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
                      Special Session
                    </span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold text-primary mb-3 md:mb-4">{specialEvents[1].title}</h3>
                  <p className="text-gray-600 mb-4 md:mb-6">{specialEvents[1].description}</p>

                  <div className="mb-4 inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm">
                    {specialEvents[1].timeSlot}
                  </div>
                  <button
                    onClick={() => handleProgramItemClick(specialEvents[1])}
                    className="inline-flex items-center px-5 py-2 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors shadow-md group w-fit text-sm md:text-base"
                  >
                    <span className="mr-2">Learn More</span>
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>

                {/* Event Carousel - Right */}
                <div className="md:w-1/2 h-60 md:h-80 rounded-[50px] overflow-hidden">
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
                              handleDotClick(specialEvents[1].id, dotIndex);
                            }}
                            aria-label={`Go to slide ${dotIndex + 1}`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Swamiji's Keynote - First item */}
              <div
                data-aos="fade-up"
                data-aos-duration="800"
                className="flex flex-col md:flex-row rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                {/* Event Carousel - Left */}
                <div className="md:w-1/2 h-60 md:h-80 order-2 md:order-1 rounded-[50px] overflow-hidden">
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
                    </div>
                  </div>
                </div>

                {/* Event Details - Right */}
                <div className="p-6 md:p-8 flex flex-col justify-center md:w-1/2 order-1 md:order-2">
                  <div className="mb-3 flex items-center">
                    <div className="mr-2 h-5 w-1 rounded bg-primary/50"></div>
                    <span className="text-xs font-medium uppercase tracking-wider text-primary/80">Special Event</span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold text-primary mb-3 md:mb-4">{specialEvents[0].title}</h3>
                  <p className="text-gray-600 mb-4 md:mb-6">{specialEvents[0].description}</p>

                  <div className="mb-4 inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm">
                    {specialEvents[0].timeSlot}
                  </div>
                  <button
                    onClick={() => handleProgramItemClick(specialEvents[0])}
                    className="inline-flex items-center px-5 py-2 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors shadow-md group w-fit text-sm md:text-base"
                  >
                    <span className="mr-2">Learn More</span>
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>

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

                  <h3 className="text-xl md:text-2xl font-bold text-primary mb-3 md:mb-4">{specialEvents[2].title}</h3>
                  <p className="text-gray-600 mb-4 md:mb-6">{specialEvents[2].description}</p>

                  <div className="mb-4 inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm">
                    {specialEvents[2].timeSlot}
                  </div>
                  <Link
                    href="/dallas-yoga-fest/health-fair"
                    className="inline-flex items-center px-5 py-2 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors shadow-md group w-fit text-sm md:text-base"
                  >
                    Learn More
                  </Link>
                </div>

                {/* Event Carousel - Right */}
                <div className="md:w-1/2 h-60 md:h-80 rounded-[50px] overflow-hidden">
                  <div className="relative h-full w-full">
                    <div className="relative h-full overflow-hidden">
                      {specialEvents[2].carousel?.map((image, imgIndex) => (
                        <div
                          key={imgIndex}
                          className={`absolute h-full w-full transition-opacity duration-500 ease-in-out ${
                            activeSlide[specialEvents[2].id] === imgIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                          }`}
                        >
                          <img
                            src={image}
                            alt={`${specialEvents[2].title} - image ${imgIndex + 1}`}
                            className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-105"
                          />
                        </div>
                      ))}

                      {/* Carousel controls */}
                      <div className="absolute inset-0 flex items-center justify-between p-2 z-20">
                        <button
                          onClick={(e) => prevSlide(specialEvents[2].id, specialEvents[2].carousel?.length || 1, e)}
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
                          onClick={(e) => nextSlide(specialEvents[2].id, specialEvents[2].carousel?.length || 1, e)}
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
                        {specialEvents[2].carousel?.map((_, dotIndex) => (
                          <button
                            key={dotIndex}
                            className={`h-1.5 rounded-full transition-all shadow-sm ${
                              activeSlide[specialEvents[2].id] === dotIndex ? 'bg-white w-3' : 'bg-white/60 w-1.5'
                            }`}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleDotClick(specialEvents[2].id, dotIndex);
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
                className="flex flex-col md:flex-row rounded-[50px] overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                {/* Event Carousel - Left on desktop, first on mobile */}
                <div className="md:w-1/2 h-60 md:h-80 order-2 md:order-1 rounded-[50px] overflow-hidden">
                  <div className="relative h-full w-full">
                    <div className="relative h-full overflow-hidden">
                      {specialEvents[3].carousel?.map((image, imgIndex) => (
                        <div
                          key={imgIndex}
                          className={`absolute h-full w-full transition-opacity duration-500 ease-in-out ${
                            activeSlide[specialEvents[3].id] === imgIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                          }`}
                        >
                          <img
                            src={image}
                            alt={`${specialEvents[3].title} - image ${imgIndex + 1}`}
                            className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-105"
                          />
                        </div>
                      ))}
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

                  <h3 className="text-xl md:text-2xl font-bold text-primary mb-3 md:mb-4">{specialEvents[3].title}</h3>
                  <p className="text-gray-600 mb-4 md:mb-6">{specialEvents[3].description}</p>

                  <div className="mb-4 inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm">
                    {specialEvents[3].timeSlot}
                  </div>

                  {specialEvents[3].signupLink && (
                    <a
                      href={specialEvents[3].signupLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-5 py-2 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors shadow-md group w-fit text-sm md:text-base"
                    >
                      <span className="mr-2">Sign Up Now</span>
                      <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </section>
          {/* Main highlights */}
          <section className="relative">
            <div className="relative z-10 container mx-auto px-4 max-w-7xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center justify-center">
                {programItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    className={`group relative rounded-[50px] overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer border-2 border-dashed border-primary/30 flex flex-col w-full max-w-sm ${
                      index % 2 === 0 ? 'bg-primary/10' : 'bg-primaryLight/40'
                    }`}
                    onClick={() => handleProgramItemClick(item)}
                    whileHover={{ y: -5 }}
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0" />
                    </div>
                    <div className="p-4 flex flex-col flex-grow">
                      <h3 className="text-lg font-bold text-primary mb-2">{item.title}</h3>
                      <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                      <div className="mt-auto text-sm text-primary border-t border-primary/10 pt-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{item.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{item.timeSlot}</span>
                        </div>
                      </div>
                    </div>
                    <div className="absolute top-3 right-3">
                      <div className="bg-white/90 p-1.5 rounded-full shadow-lg">
                        <ChevronRight className="w-4 h-4 text-primary" />
                      </div>
                    </div>
                  </motion.div>
                ))}
                {/* Add invisible placeholders to center the last row if needed */}
                {Array.from({ length: (4 - (programItems.length % 4)) % 4 }).map((_, idx) => (
                  <div key={`placeholder-${idx}`} className="w-full max-w-sm invisible" />
                ))}
              </div>
            </div>
          </section>
        </div>
      </section>

      {/* Menu Modal */}
      <MenuModal isOpen={isMenuModalOpen} onClose={() => setIsMenuModalOpen(false)} />

      {/* Program Details Modal */}
      <ProgramModal
        isOpen={!!selectedProgram}
        onClose={() => setSelectedProgram(null)}
        item={selectedProgram || programItems[0]}
      />
    </div>
  );
}
