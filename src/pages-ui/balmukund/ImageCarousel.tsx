import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const images = [
  {
    src: `${process.env.NEXT_PUBLIC_IMAGE_URL}/balmukund/carousel-1.jpeg`,
    alt: 'Bal Mukund students in class',
    caption: 'Students learning Vedic wisdom through interactive storytelling and discussions',
  },
  {
    src: `${process.env.NEXT_PUBLIC_IMAGE_URL}/balmukund/carousel-2.jpeg`,
    alt: 'Bal Mukund cultural activities',
    caption: 'Students participating in cultural activities and performances that celebrate Indian heritage',
  },
  {
    src: `${process.env.NEXT_PUBLIC_IMAGE_URL}/balmukund/carousel-3.jpeg`,
    alt: 'Bal Mukund meditation session',
    caption: 'Children learning meditation and mindfulness techniques for inner peace and focus',
  },
  {
    src: `${process.env.NEXT_PUBLIC_IMAGE_URL}/balmukund/carousel-4.jpeg`,
    alt: 'Bal Mukund group activities',
    caption: 'Team building activities that foster friendship and spiritual growth',
  },
  {
    src: `${process.env.NEXT_PUBLIC_IMAGE_URL}/balmukund/carousel-5.jpg`,
    alt: 'Bal Mukund celebrations',
    caption: 'Special celebrations and events that bring together the community in joy and devotion',
  },
  {
    src: `${process.env.NEXT_PUBLIC_IMAGE_URL}/balmukund/carousel-6.jpeg`,
    alt: 'Bal Mukund yoga practice',
    caption: 'Children learning yoga and mindfulness practices to develop physical and mental well-being',
  },
];

export default function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const [lastInteraction, setLastInteraction] = useState(Date.now());

  useEffect(() => {
    if (!isAutoPlaying || isHovering) return;

    const timer = setInterval(() => {
      const now = Date.now();
      if (now - lastInteraction > 3000) {
        // Resume auto-play after 3 seconds of no interaction
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }
    }, 5000);

    return () => clearInterval(timer);
  }, [isAutoPlaying, isHovering, lastInteraction]);

  const handleInteraction = () => {
    setLastInteraction(Date.now());
    setIsAutoPlaying(false);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setLastInteraction(Date.now());
  };

  const handlePrevious = () => {
    handleInteraction();
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    handleInteraction();
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const handleDotClick = (index: number) => {
    handleInteraction();
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  return (
    <section className="py-16 bg-white50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-marcellus text-heading mb-4">Glimpses of Bal Mukund</h2>
          <p className="text-primary-text font-satoshi-regular max-w-2xl mx-auto text-lg">
            Experience the joy of learning through our vibrant classroom activities, cultural celebrations, and
            spiritual practices
          </p>
        </div>
        <div className="relative max-w-4xl mx-auto">
          {/* Main Carousel */}
          <div
            className="relative h-[400px] md:h-[500px] overflow-hidden rounded-[50px] shadow-xl group"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={handleMouseLeave}
          >
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                className="absolute inset-0"
              >
                <img
                  src={images[currentIndex].src}
                  alt={images[currentIndex].alt}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-white text-2xl md:text-3xl font-marcellus mb-3">{images[currentIndex].alt}</h3>
                  <p className="text-white/90 text-lg md:text-xl font-satoshi-medium">{images[currentIndex].caption}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <button
              onClick={handlePrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-primary p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10 opacity-0 group-hover:opacity-100"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-primary p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10 opacity-0 group-hover:opacity-100"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-3 mt-8">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                className={`w-4 h-4 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-primary scale-125 shadow-lg shadow-primary/30'
                    : 'bg-primary/30 hover:bg-primary/50 hover:scale-110'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
