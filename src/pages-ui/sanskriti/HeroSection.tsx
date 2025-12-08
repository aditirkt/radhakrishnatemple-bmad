'use client';

const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_URL || '';

export default function HeroSection() {
  const handleButtonClick = () => {
    window.location.href = 'https://www.tickettailor.com/events/sanskritirkt2026/1919919';
  };

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center bg-cover bg-center rounded-b-[50px] px-4 sm:px-12"
      style={{
        backgroundImage: `url(${IMAGE_BASE_PATH}/sanskriti/HeroBanner.jpg)`,
      }}
    >
      {/* Need Help Banner */}
      <div className="absolute top-0 left-0 right-0 z-10 bg-primary/95 backdrop-blur-sm py-2 px-4 text-center">
        <p className="text-sm md:text-base text-white font-satoshi-medium">
          Need Help?{' '}
          <a
            href="https://www.radhakrishnatemple.net/balmukund-questions"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-primary/80 font-satoshi-bold"
          >
            Contact Us
          </a>
        </p>
      </div>

      {/* Overlay Filter */}
      <div className="absolute inset-0 bg-black/30 rounded-b-[50px]"></div>

      {/* Content Container */}
      <div className="relative text-white max-w-4xl mx-auto px-4 sm:px-6 md:px-12 pb-20 sm:pb-24 lg:pb-0 text-center flex flex-col items-center justify-center">
        {/* Background Card */}
        <div className="bg-white50/40 backdrop-blur-sm rounded-xl sm:rounded-2xl md:rounded-3xl lg:rounded-[50px] px-4 sm:px-6 md:px-10 py-6 sm:py-8 md:py-14 w-full">
          {/* Logo */}
          <div className="mb-4 sm:mb-6 md:mb-14 flex justify-center">
            <img
              src={`${IMAGE_BASE_PATH}/sanskriti/Sanskriti-RKT.png`}
              alt="Sanskriti RKT Logo"
              className="h-20 sm:h-24 md:h-36 lg:h-44 object-contain drop-shadow-2xl mx-auto"
            />
          </div>

          {/* Hero Title */}
          <h1 className="text-3xl sm:text-4xl md:text-7xl lg:text-8xl font-marcellus font-normal text-white mb-4 sm:mb-6 md:mb-8 tracking-wide leading-tight sm:leading-[1.1] drop-shadow-2xl">
            Sanskriti RKT 2026
          </h1>

          {/* Event Date */}
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-satoshi-light text-white/95 mb-6 sm:mb-8 md:mb-14 tracking-wider drop-shadow-xl">
            Jan 23rd - 25th
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center justify-center">
            {/* Register Button - Styled like screenshot (light beige/gold background, dark text) */}
            <button
              onClick={handleButtonClick}
              className="bg-white50 text-heading px-8 py-4 sm:px-10 sm:py-5 md:px-16 md:py-6 font-satoshi-medium text-base sm:text-lg md:text-xl tracking-wide hover:bg-white50/90 transition-all duration-300 shadow-xl hover:shadow-2xl rounded-lg hover:scale-105"
            >
              Register Now
            </button>

            {/* Contact Us Button */}
            <a
              href="https://www.radhakrishnatemple.net/balmukund-questions"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-transparent border-2 border-white50 text-white px-8 py-4 sm:px-10 sm:py-5 md:px-16 md:py-6 font-satoshi-medium text-base sm:text-lg md:text-xl tracking-wide hover:bg-white50/20 transition-all duration-300 shadow-xl hover:shadow-2xl rounded-lg hover:scale-105"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
