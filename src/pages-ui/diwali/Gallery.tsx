import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const galleryImages = [
  {
    src: `${process.env.NEXT_PUBLIC_IMAGE_URL}/diwali/gallery/diwali-1.jpg`,
    alt: 'Diwali decorations and lights',
    caption: 'Beautiful temple decorations with traditional diyas and lights'
  },
  {
    src: `${process.env.NEXT_PUBLIC_IMAGE_URL}/diwali/gallery/diwali-2.jpg`,
    alt: 'Lakshmi Puja ceremony',
    caption: 'Sacred Lakshmi Puja ceremony with community participation'
  },
  {
    src: `${process.env.NEXT_PUBLIC_IMAGE_URL}/diwali/gallery/diwali-3.jpg`,
    alt: 'Cultural performances',
    caption: 'Traditional dance and music performances during Diwali celebration'
  },
  {
    src: `${process.env.NEXT_PUBLIC_IMAGE_URL}/diwali/gallery/diwali-4.jpg`,
    alt: 'Community gathering',
    caption: 'Community members coming together for the festive celebration'
  },
  {
    src: `${process.env.NEXT_PUBLIC_IMAGE_URL}/diwali/gallery/diwali-5.jpg`,
    alt: 'Children activities',
    caption: 'Children enjoying special Diwali activities and games'
  },
  {
    src: `${process.env.NEXT_PUBLIC_IMAGE_URL}/diwali/gallery/diwali-6.jpg`,
    alt: 'Traditional food',
    caption: 'Delicious traditional vegetarian meals and sweets'
  },
  {
    src: `${process.env.NEXT_PUBLIC_IMAGE_URL}/diwali/gallery/diwali-7.jpg`,
    alt: 'Fireworks display',
    caption: 'Safe fireworks display lighting up the night sky'
  },
  {
    src: `${process.env.NEXT_PUBLIC_IMAGE_URL}/diwali/gallery/diwali-8.jpg`,
    alt: 'Rangoli designs',
    caption: 'Beautiful rangoli designs created by community members'
  }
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
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl md:text-4xl font-marcellus text-heading text-center mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Diwali Gallery
        </motion.h2>
        <motion.p
          className="text-center text-primary-text font-satoshi-regular mb-12 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Take a look at our previous Diwali celebrations and get excited for this year&apos;s festivities!
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => openModal(index)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/90 rounded-full p-3">
                <ChevronRight className="w-6 h-6 text-primary" />
              </div>
                </div>
              </div>
            </motion.div>
          ))}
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
                    <p className="text-center font-satoshi-medium">
                      {galleryImages[currentIndex].caption}
                    </p>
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
