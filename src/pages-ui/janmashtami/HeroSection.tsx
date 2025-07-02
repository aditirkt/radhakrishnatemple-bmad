'use client';

import Image from 'next/image';

const HeroSection = () => {
  const bannerImage = `${process.env.NEXT_PUBLIC_IMAGE_URL}/janmashtami/banner.jpeg`;

  return (
    <section className="relative min-h-[100vh] flex flex-col justify-center items-center bg-white50 rounded-b-[50px] px-4 sm:px-12 text-center overflow-hidden">
      {/* Optimized background image */}
      <div className="absolute inset-0 z-0 rounded-b-[50px] overflow-hidden">
        <Image
          src={bannerImage}
          alt="Janmashtami 2025 Celebration"
          fill
          priority
          className="object-cover"
          sizes="100vw"
          quality={85}
        />
      </div>

      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40 z-0 rounded-b-[50px]" />

      <div className="relative z-10 py-16">
        <h1
          data-animate="fadeInUp"
          data-delay="0.2"
          data-duration="1.2"
          className="text-4xl md:text-6xl font-marcellus text-white mb-4 drop-shadow-lg"
        >
          Janmashtami 2025
        </h1>
        <p
          data-animate="fadeInUp"
          data-delay="0.4"
          data-duration="1.2"
          className="text-lg md:text-2xl text-white font-satoshi-regular max-w-2xl mx-auto mb-6"
        >
          Celebrate the birth of Lord Krishna with devotion, joy, and vibrant festivities! August 14-17
        </p>
        <a
          data-animate="scaleIn"
          data-delay="0.6"
          data-duration="0.8"
          href="#registration"
          className="inline-block bg-primary text-white font-marcellus px-8 py-3 rounded-md text-lg shadow-lg transition-all duration-300 hover:bg-primary-dark hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
        >
          Register Now
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
