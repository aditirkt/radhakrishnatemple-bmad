'use client';

import React, { useState } from 'react';
import Image from 'next/image';

const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_URL || '';

// Gallery images organized by event type
const galleryImages = [
  {
    src: '/janmashtami/Gallery-1.jpg',
    title: 'Janmashtami Celebrations',
    category: 'Festival',
  },
  {
    src: '/diwali/diwali-8.jpg',
    title: 'Diwali Festival of Lights',
    category: 'Festival',
  },
  {
    src: '/images/Highlights-1.JPG',
    title: 'Grand Cultural Programs',
    category: 'Cultural',
  },
  {
    src: '/janmashtami/cultural-program.jpg',
    title: 'Cultural Performances',
    category: 'Cultural',
  },
  {
    src: '/diwali/diwali-11.jpg',
    title: 'Community Celebrations',
    category: 'Community',
  },
  {
    src: '/images/Gallery-3.JPG',
    title: 'Spiritual Gatherings',
    category: 'Spiritual',
  },
  {
    src: '/janmashtami/Gallery-5.jpg',
    title: 'Devotional Events',
    category: 'Spiritual',
  },
  {
    src: '/diwali/diwali-3.jpg',
    title: 'Festive Joy',
    category: 'Festival',
  },
  {
    src: '/images/Highlights-3.jpg',
    title: 'Sacred Rituals',
    category: 'Spiritual',
  },
  {
    src: '/janmashtami/Gallery-8.jpg',
    title: 'Community Unity',
    category: 'Community',
  },
  {
    src: '/diwali/diwali-7.jpg',
    title: 'Joyful Moments',
    category: 'Festival',
  },
  {
    src: '/images/Gallery-6.JPG',
    title: 'Divine Celebrations',
    category: 'Cultural',
  },
];

const categories = ['All', 'Festival', 'Cultural', 'Spiritual', 'Community'];

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filteredImages =
    selectedCategory === 'All' ? galleryImages : galleryImages.filter((img) => img.category === selectedCategory);

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="font-marcellus text-4xl md:text-5xl lg:text-6xl text-heading mb-6">
            Witness Our Vibrant Community
          </h2>
          <p className="font-satoshi-regular text-lg md:text-xl text-primary-text max-w-3xl mx-auto mb-8">
            Experience the joy, devotion, and unity that make our temple a spiritual home for thousands. Join us in
            celebrating divine moments together.
          </p>

          {/* Decorative Line */}
          <div className="flex items-center justify-center gap-4">
            <div className="w-16 md:w-24 h-px bg-gold"></div>
            <div className="w-3 h-3 rounded-full bg-gold"></div>
            <div className="w-16 md:w-24 h-px bg-gold"></div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12" data-aos="fade-up" data-aos-delay="100">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`font-satoshi-medium px-6 py-2.5 rounded-full transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gold text-white shadow-lg transform scale-105'
                  : 'bg-white text-primary-text border-2 border-gray-200 hover:border-gold hover:text-gold'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          {filteredImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              onClick={() => setSelectedImage(index)}
            >
              {/* Image */}
              <div className="relative aspect-square">
                <Image
                  src={`${IMAGE_BASE_PATH}${image.src}`}
                  alt={image.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="font-satoshi-bold text-lg mb-1">{image.title}</p>
                  <span className="inline-block px-3 py-1 bg-gold rounded-full text-xs font-satoshi-medium">
                    {image.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16" data-aos="fade-up" data-aos-delay="300">
          <h3 className="font-marcellus text-3xl md:text-4xl text-heading mb-6">Be Part of Something Beautiful</h3>
          <p className="font-satoshi-regular text-lg text-primary-text max-w-2xl mx-auto mb-8">
            Don&apos;t miss out on these incredible moments. Follow us on social media to stay updated with all our
            upcoming events and celebrations.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#youtube"
              className="font-satoshi-bold px-8 py-4 bg-gold text-white rounded-full hover:bg-gold/90 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Watch Our Videos
            </a>
            <a
              href="#instagram"
              className="font-satoshi-bold px-8 py-4 bg-white text-gold border-2 border-gold rounded-full hover:bg-gold hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Follow on Instagram
            </a>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white text-4xl hover:text-gold transition-colors"
            onClick={() => setSelectedImage(null)}
            aria-label="Close"
          >
            ×
          </button>
          <div className="relative max-w-5xl w-full h-[80vh]">
            <Image
              src={`${IMAGE_BASE_PATH}${filteredImages[selectedImage].src}`}
              alt={filteredImages[selectedImage].title}
              fill
              className="object-contain"
              sizes="90vw"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
              <h4 className="font-marcellus text-2xl md:text-3xl mb-2">{filteredImages[selectedImage].title}</h4>
              <span className="inline-block px-4 py-2 bg-gold rounded-full text-sm font-satoshi-medium">
                {filteredImages[selectedImage].category}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
