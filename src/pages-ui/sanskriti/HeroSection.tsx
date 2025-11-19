'use client';

const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_URL || '';

export default function HeroSection() {
  const handleButtonClick = () => {
    window.location.href = 'https://www.tickettailor.com/events/sanskritirkt2026/1919919';
  };

  return (
    <section className="relative min-h-[90vh] w-full overflow-hidden bg-white pt-48 md:pt-56 lg:pt-64">
      {/* Banner Image Background */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src={`${IMAGE_BASE_PATH}/sanskriti/HeroBanner.jpg`}
          alt="Sanskriti Hero Banner"
          className="w-full h-full object-contain md:object-cover"
        />
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="relative z-20 min-h-[90vh] flex flex-col justify-center items-center px-4">
        <div
          className="text-center px-6 md:px-10 py-10 md:py-14 max-w-4xl w-full bg-white50/40 backdrop-blur-sm animate-fadeIn"
          style={{ borderRadius: '50px' }}
        >
          {/* Logo */}
          <div className="mb-10 md:mb-14">
            <img
              src={`${IMAGE_BASE_PATH}/sanskriti/Sanskriti-RKT.png`}
              alt="Sanskriti RKT Logo"
              className="h-28 md:h-36 lg:h-44 object-contain mx-auto drop-shadow-2xl"
            />
          </div>

          {/* Hero Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-marcellus font-normal text-white mb-6 md:mb-8 tracking-wide leading-[1.1] drop-shadow-2xl">
            Sanskriti RKT 2026
          </h1>

          {/* Event Date */}
          <p className="text-xl md:text-2xl lg:text-3xl font-satoshi-light text-white/95 mb-10 md:mb-14 tracking-wider drop-shadow-xl">
            Jan 23rd - 25th
          </p>

          {/* Register Button - Styled like screenshot (light beige/gold background, dark text) */}
          <button
            onClick={handleButtonClick}
            className="bg-white50 text-heading px-12 py-5 md:px-16 md:py-6 font-satoshi-medium text-lg md:text-xl tracking-wide hover:bg-white50/90 transition-all duration-300 shadow-xl hover:shadow-2xl rounded-lg hover:scale-105"
          >
            Register Now
          </button>
        </div>
      </div>
    </section>
  );
}
