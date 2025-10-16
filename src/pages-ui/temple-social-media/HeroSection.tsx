import React from 'react';

const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_URL || '';

export default function HeroSection() {
  return (
    <section
      className="relative min-h-[80vh] md:min-h-[90vh] flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `url(${IMAGE_BASE_PATH}/images/temple.jpg)`,
      }}
    >
      {/* Minimal Overlay */}
      <div className="absolute inset-0 bg-white/60"></div>

      <div className="container mx-auto px-4 text-center py-24 md:py-40 relative z-10">
        {/* Main Title */}
        <h1
          className="font-marcellus text-5xl md:text-6xl lg:text-7xl text-heading mb-8 leading-tight"
          data-aos="fade-up"
        >
          RKT Dallas Social Channels
        </h1>

        {/* Subtitle */}
        <p
          className="font-satoshi-regular text-xl md:text-2xl text-primary-text max-w-2xl mx-auto mb-16 leading-relaxed"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Follow our journey and stay inspired
        </p>

        {/* Decorative Line */}
        <div className="w-24 h-px bg-gold mx-auto" data-aos="fade-up" data-aos-delay="200"></div>
      </div>
    </section>
  );
}
