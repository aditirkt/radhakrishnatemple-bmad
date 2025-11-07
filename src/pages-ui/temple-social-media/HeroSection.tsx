'use client';

import React, { useState, useEffect } from 'react';

const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_URL || '';

// Hero background images showcasing festivals and events
const heroImages = [
  '/social-media/banner-1.jpg',
  '/social-media/banner-2.jpg',
  '/social-media/banner-3.JPG',
  '/social-media/banner-4.jpg',
  '/social-media/banner-5.JPG',
  '/social-media/banner-6.jpg',
];

export default function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen rounded-b-[50px] overflow-hidden">
      {/* Background Image Carousel */}
      {heroImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-top transition-opacity duration-1000 ${
            index === currentImageIndex ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            backgroundImage: `url(${IMAGE_BASE_PATH}${image})`,
          }}
        />
      ))}

      {/* Gradient Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/90"></div>

      <div className="container mx-auto px-4 text-center absolute bottom-0 left-0 right-0 pb-16 md:pb-20 z-10">
        {/* Main Title */}
        <h1
          className="font-marcellus text-5xl md:text-6xl lg:text-8xl text-white mb-8 leading-tight"
          style={{
            textShadow: '0 4px 8px rgba(0,0,0,0.8), 0 8px 16px rgba(0,0,0,0.6), 0 2px 4px rgba(0,0,0,0.9)',
          }}
          data-aos="fade-up"
        >
          Experience Divine Celebrations
        </h1>

        {/* Subtitle */}
        <p
          className="font-satoshi-regular text-xl md:text-3xl text-white max-w-4xl mx-auto mb-12 leading-relaxed"
          style={{
            textShadow: '0 2px 8px rgba(0,0,0,0.8), 0 4px 12px rgba(0,0,0,0.6), 0 1px 3px rgba(0,0,0,0.9)',
          }}
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Join our vibrant community for grand festivals, spiritual events, and joyous celebrations
        </p>

        {/* Description */}
        <p
          className="font-satoshi-regular text-base md:text-xl text-white max-w-3xl mx-auto mb-16 leading-relaxed"
          style={{
            textShadow: '0 2px 6px rgba(0,0,0,0.8), 0 4px 10px rgba(0,0,0,0.6), 0 1px 3px rgba(0,0,0,0.9)',
          }}
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Follow us on social media to stay connected with inspiring moments, devotional content, and upcoming events at
          Radha Krishna Temple Dallas
        </p>

        {/* Decorative Elements */}
        <div className="flex items-center justify-center gap-4 mb-8" data-aos="fade-up" data-aos-delay="300">
          <div className="w-16 md:w-24 h-px bg-gold"></div>
          <div className="w-3 h-3 rounded-full bg-gold"></div>
          <div className="w-16 md:w-24 h-px bg-gold"></div>
        </div>

        {/* Image Indicators */}
        <div className="flex justify-center gap-2" data-aos="fade-up" data-aos-delay="400">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentImageIndex ? 'bg-gold w-8' : 'bg-white/50 hover:bg-white/70'
              }`}
              aria-label={`View image ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        data-aos="fade-up"
        data-aos-delay="500"
      >
        <div className="animate-bounce">
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>
    </section>
  );
}
