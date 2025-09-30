import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_PATH || '';

const galleryImages = [
  {
    src: `${IMAGE_BASE_PATH}/diwali/diwali-1.jpg`,
    alt: 'Daily temple pooja ceremony with devotees offering prayers',
    caption: 'Daily Pooja - Sacred morning prayers and offerings',
    size: 'large', // Large vertical image
  },
  {
    src: `${IMAGE_BASE_PATH}/diwali/diwali-3.jpg`,
    alt: 'Govardhan Yatra procession with devotees carrying mountain of food',
    caption: 'Annakut - Traditional mountain of food offering',
    size: 'medium',
  },
  {
    src: `${IMAGE_BASE_PATH}/diwali/diwali-4.jpg`,
    alt: 'Fireworks celebration with Swamiji and community members',
    caption: 'Fireworks with Swamiji - Joyful celebration of light',
    size: 'medium',
  },
  {
    src: `${IMAGE_BASE_PATH}/diwali/diwali-5.jpg`,
    alt: 'Dhanteras pooja ceremony with traditional rituals and decorations',
    caption: 'Dhanteras Pooja - Worship of wealth and prosperity',
    size: 'small',
  },
  {
    src: `${IMAGE_BASE_PATH}/diwali/diwali-6.jpg`,
    alt: 'Dhanteras pooja setup with traditional items and offerings',
    caption: 'Dhanteras Pooja - Traditional wealth worship ceremony',
    size: 'medium',
  },
  {
    src: `${IMAGE_BASE_PATH}/diwali/diwali-7.jpg`,
    alt: 'Dhanteras pooja altar with diyas and sacred items',
    caption: 'Dhanteras Pooja - Sacred altar with traditional diyas',
    size: 'small',
  },
  {
    src: `${IMAGE_BASE_PATH}/diwali/diwali-8.jpg`,
    alt: 'Annakut festival display with mountain of vegetarian food offerings',
    caption: 'Annakut - Mountain of food offerings to Lord Krishna',
    size: 'medium',
  },
  {
    src: `${IMAGE_BASE_PATH}/diwali/diwali-9.jpg`,
    alt: 'Govardhan Yatra celebration with community participation',
    caption: 'Govardhan Yatra - Procession celebrating divine protection',
    size: 'medium',
  },
  {
    src: `${IMAGE_BASE_PATH}/diwali/diwali-10.jpg`,
    alt: 'Annakut festival with beautifully arranged food mountain',
    caption: 'Annakut - Traditional food mountain celebration',
    size: 'small',
  },
  {
    src: `${IMAGE_BASE_PATH}/diwali/diwali-11.jpg`,
    alt: 'Ram Leela performance with actors in traditional costumes',
    caption: 'Ram Leela - Traditional drama of Lord Rama&apos;s life',
    size: 'medium',
  },
  {
    src: `${IMAGE_BASE_PATH}/diwali/diwali-12.jpg`,
    alt: 'Ram Leela stage performance with traditional storytelling',
    caption: 'Ram Leela - Sacred drama performance for community',
    size: 'small',
  },
  {
    src: `${IMAGE_BASE_PATH}/diwali/diwali-13.jpg`,
    alt: 'Food stalls with traditional vegetarian meals and sweets',
    caption: 'Food Stalls - Traditional vegetarian delicacies and sweets',
    size: 'medium',
  },
  {
    src: `${IMAGE_BASE_PATH}/diwali/diwali-14.jpg`,
    alt: 'Vendor stalls with traditional items, clothing, and decorations',
    caption: 'Vendor Stalls - Traditional items and festive decorations',
    size: 'small',
  },
  {
    src: `${IMAGE_BASE_PATH}/diwali/diwali-15.jpg`,
    alt: 'Fireworks display lighting up the night sky during Diwali celebration',
    caption: 'Fireworks - Spectacular display of lights and colors',
    size: 'medium',
  },
];

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const nextImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + galleryImages.length) % galleryImages.length);
  };

  const openModal = (index: number) => {
    setCurrentIndex(index);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen]);

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 max-w-7xl">
        <motion.h2
          className="text-4xl md:text-5xl font-marcellus text-heading text-center mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Diwali Gallery
        </motion.h2>
        <motion.p
          className="text-center text-primary-text font-satoshi-regular mb-16 max-w-3xl mx-auto text-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Take a look at our previous Diwali celebrations and get excited for this year&apos;s festivities!
        </motion.p>

        {/* Two-column masonry grid layout */}
        <div className="columns-1 md:columns-2 gap-8">
          {galleryImages.map((image, index) => {
            const getImageHeight = () => {
              switch (image.size) {
                case 'large':
                  return 'h-[700px]'; // Large vertical image
                case 'medium':
                  return 'h-[350px]'; // Medium sized image
                case 'small':
                  return 'h-[250px]'; // Small image
                default:
                  return 'h-[350px]';
              }
            };

            return (
              <motion.div
                key={index}
                className="relative group cursor-pointer overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 break-inside-avoid mb-8 bg-white"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                onClick={() => openModal(index)}
                whileHover={{ y: -5 }}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className={`w-full ${getImageHeight()} object-cover group-hover:scale-110 transition-transform duration-700`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
                    <div className="bg-white/95 backdrop-blur-sm rounded-full p-4 shadow-lg">
                      <ChevronRight className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                </div>
                {/* Caption overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                  <p className="text-white text-base font-satoshi-medium leading-relaxed">{image.caption}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {isModalOpen && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
            >
              <div className="relative max-w-4xl max-h-[90vh] mx-4">
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 z-10 bg-white/90 rounded-full p-2 hover:bg-white transition-colors duration-300"
                >
                  <X className="w-6 h-6 text-gray-800" />
                </button>

                <div className="relative">
                  <img
                    src={galleryImages[currentIndex].src}
                    alt={galleryImages[currentIndex].alt}
                    className="max-w-full max-h-[80vh] object-contain rounded-lg"
                  />

                  <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-4 rounded-b-lg">
                    <p className="text-center font-satoshi-medium">{galleryImages[currentIndex].caption}</p>
                    <p className="text-center text-sm mt-1">
                      {currentIndex + 1} of {galleryImages.length}
                    </p>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    prevImage();
                  }}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 rounded-full p-2 hover:bg-white transition-colors duration-300"
                >
                  <ChevronLeft className="w-6 h-6 text-gray-800" />
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    nextImage();
                  }}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 rounded-full p-2 hover:bg-white transition-colors duration-300"
                >
                  <ChevronRight className="w-6 h-6 text-gray-800" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
