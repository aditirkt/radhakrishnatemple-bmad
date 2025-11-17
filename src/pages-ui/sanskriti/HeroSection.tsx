'use client';

const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_URL || '';

export default function HeroSection() {
  const handleButtonClick = () => {
    window.location.href = 'https://www.tickettailor.com/events/sanskritirkt2026/1919919';
  };

  return (
    <section className="relative min-h-[90vh] w-full overflow-hidden bg-white pt-20 md:pt-24">
      {/* Banner Image Background */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src={`${IMAGE_BASE_PATH}/sanskriti/HeroBanner.jpg`}
          alt="Sanskriti Hero Banner"
          className="w-full h-full object-cover"
        />
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="relative z-20 min-h-[90vh] flex flex-col justify-center items-center">
        <div className="text-center px-4 md:px-6 max-w-4xl mx-auto">
          {/* Logo */}
          <div className="mb-8 md:mb-12">
            <img
              src={`${IMAGE_BASE_PATH}/sanskriti/Sanskriti-RKT.png`}
              alt="Sanskriti RKT Logo"
              className="h-24 md:h-32 lg:h-40 object-contain mx-auto"
            />
          </div>

          {/* Hero Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-marcellus font-bold text-white mb-4 md:mb-6 tracking-tight drop-shadow-lg">
            Sanskriti RKT 2026
          </h1>

          {/* Event Date */}
          <p className="text-lg md:text-xl lg:text-2xl font-satoshi-medium text-white mb-8 md:mb-12 drop-shadow-lg">
            January 23rd - 25th, 2026
          </p>

          {/* Register Button - Styled like screenshot (light beige/gold background, dark text) */}
          <button
            onClick={handleButtonClick}
            className="bg-white50 text-heading px-10 py-4 md:px-12 md:py-5 font-satoshi-bold text-base md:text-lg hover:bg-white50/90 transition-all duration-200 shadow-md hover:shadow-lg rounded-lg"
          >
            Register Now
          </button>
        </div>
      </div>
    </section>
  );
}
