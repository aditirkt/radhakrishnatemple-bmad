import { useState, useEffect } from 'react';

interface MothersDayProps {
  eventSlug?: string;
}

export default function MothersDaySpecial({ eventSlug }: MothersDayProps) {
  const [isClient, setIsClient] = useState(false);
  const [isMothersDayActive, setIsMothersDayActive] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [animateIn, setAnimateIn] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  // Menu items for Mother's Day special
  const menuItems = [
    { item: 'Dhokla', description: 'Savory steamed cake made from fermented rice and chickpea flour' },
    { item: 'Kadai Paneer', description: 'Paneer cheese cooked with bell peppers in a spicy masala' },
    { item: 'Dal Tadka', description: 'Yellow lentils tempered with cumin, garlic, and spices' },
    { item: 'Tindora', description: 'Ivy gourd stir-fried with aromatic spices' },
    { item: 'Dahi Wada', description: 'Lentil dumplings soaked in seasoned yogurt' },
    { item: 'Peas Pulao', description: 'Fragrant rice cooked with green peas and mild spices' },
    { item: 'Naan / Roti', description: 'Freshly baked Indian bread' },
    { item: 'Gulab Jamun', description: 'Sweet milk solids dumpling soaked in rose syrup' },
  ];

  // Carousel images for Mother's Day
  const carouselImages = [
    {
      src: `${process.env.NEXT_PUBLIC_IMAGE_URL}/mothers-day/mothers-day-thali-1.webp`,
      alt: "Mother's Day Special Thali",
    },
    {
      src: `${process.env.NEXT_PUBLIC_IMAGE_URL}/mothers-day/mothers-day-thali-2.webp`,
      alt: "Mother's Day Special Thali",
    },
    {
      src: `${process.env.NEXT_PUBLIC_IMAGE_URL}/mothers-day/mothers-day-thali-3.webp`,
      alt: "Mother's Day Celebration",
    },
    {
      src: `${process.env.NEXT_PUBLIC_IMAGE_URL}/mothers-day/mothers-day-thali-4.webp`,
      alt: "Mother's Day Celebration",
    },
    {
      src: `${process.env.NEXT_PUBLIC_IMAGE_URL}/mothers-day/mothers-day-thali-5.webp`,
      alt: "Mother's Day Celebration",
    },
  ];

  useEffect(() => {
    setIsClient(true);

    // Animate in
    setTimeout(() => {
      setAnimateIn(true);
    }, 300);

    // Check if today is Mother's Day (second Sunday in May) or within promo period
    const checkIfMothersDay = () => {
      const today = new Date();
      const month = today.getMonth();
      const day = today.getDate();
      if (month === 4) {
        const firstDay = new Date(today.getFullYear(), month, 1);
        const dayOfWeek = firstDay.getDay();
        const daysUntilFirstSunday = dayOfWeek === 0 ? 0 : 7 - dayOfWeek;
        const secondSunday = 1 + daysUntilFirstSunday + 7;
        if (day === secondSunday || (day >= secondSunday - 7 && day < secondSunday)) {
          setIsMothersDayActive(true);
        }
      }
    };

    // For dev/testing, uncomment below:
    // setIsMothersDayActive(true);

    checkIfMothersDay();

    // Carousel auto-rotation
    const intervalId = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % carouselImages.length);
    }, 6000);

    return () => clearInterval(intervalId);
  }, [carouselImages.length]);

  const goToSlide = (index: number) => setCurrentSlide(index);
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);

  // Skeleton loader for SSR
  if (!isClient) {
    return (
      <section className="relative py-14">
        <div className="max-w-6xl mx-auto px-4">
          <div className="h-10 bg-gray-200 rounded w-1/3 mx-auto animate-pulse mb-10"></div>
          <div className="h-80 bg-gray-200 rounded-xl animate-pulse mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="h-64 bg-gray-200 rounded-xl animate-pulse"></div>
            <div className="h-64 bg-gray-200 rounded-xl animate-pulse"></div>
          </div>
        </div>
      </section>
    );
  }

  // Hide if not active
  if (!isMothersDayActive) return null;

  return (
    <section
      className="relative py-14 overflow-hidden"
      id="mothers-day-special"
      style={{
        background: 'linear-gradient(135deg, #FFF8E1 0%, #FFFFFF 100%)',
      }}
    >
      {/* Decorative SVGs */}
      <div className="absolute top-0 right-0 w-64 h-64 -mt-16 -mr-16 opacity-10 pointer-events-none select-none">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path
            fill="#C4A356"
            d="M45.3,-50.2C58,-33.4,67.2,-16.7,71.1,3.9C74.9,24.5,73.5,49,61.1,65.1C48.7,81.2,25.4,88.9,4.7,84.2C-16,79.5,-32,62.4,-48.5,46.2C-64.9,30.1,-81.8,15,-84.9,-3.1C-88,-21.2,-77.3,-42.4,-60.9,-59.2C-44.5,-76,-22.3,-88.4,-2.8,-85.6C16.7,-82.8,33.5,-64.9,45.3,-50.2Z"
            transform="translate(100 100)"
          />
        </svg>
      </div>
      <div className="absolute bottom-0 left-0 w-80 h-80 -mb-32 -ml-16 opacity-10 pointer-events-none select-none">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path
            fill="#C4A356"
            d="M35.9,-51.2C48.3,-35.5,61.2,-28.1,63.7,-18.1C66.3,-8,58.5,4.7,55.1,21.1C51.7,37.6,52.7,57.8,42.8,65.1C33,72.4,12.3,66.7,-2.8,60.4C-17.9,54.1,-27.4,47.1,-39.9,39.2C-52.4,31.3,-68.1,22.4,-70.6,10.7C-73.2,-1.1,-62.7,-15.8,-51.4,-32.9C-40.1,-50,-28,-69.5,-12.9,-72.1C2.3,-74.7,20.4,-60.3,35.9,-51.2Z"
            transform="translate(100 100)"
          />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div
          className={`text-center mb-10 transition-all duration-1000 ease-out ${
            animateIn ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
          }`}
        >
          <h2 className="mb-12 text-center font-[Marcellus] text-[32px] md:text-[40px] lg:text-[45px] leading-tight text-primaryDark">
            Mother's Day{' '}
            <span className="relative italic text-primary">
              Special
              <span className="absolute bottom-0 left-0 h-1 w-full rounded-full bg-primary"></span>
            </span>
          </h2>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left Column - Carousel */}
          <div className="flex flex-col justify-center">
            <div
              className={`relative overflow-hidden rounded-[30px] md:rounded-[50px] shadow-lg transition-all duration-1000 ease-out delay-200 ${
                animateIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              {/* Carousel with 4:3 aspect ratio */}
              <div className="overflow-hidden rounded-xl aspect-[4/3] bg-white">
                <div
                  className="whitespace-nowrap transition-transform duration-1000 ease-out h-full"
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {carouselImages.map((image, index) => (
                    <div key={index} className="inline-block w-full h-full">
                      <div className="relative w-full h-full">
                        <img src={image.src} alt={image.alt} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Carousel Controls */}
                <button
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/40 transition-all duration-300"
                  onClick={prevSlide}
                  aria-label="Previous slide"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/40 transition-all duration-300"
                  onClick={nextSlide}
                  aria-label="Next slide"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                {/* Indicators */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
                  {carouselImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToSlide(index)}
                      className={`transition-all duration-500 h-1 rounded-full ${
                        currentSlide === index ? 'w-8 bg-gold' : 'w-3 bg-white/60'
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Details */}
          <div>
            {/* Title and Description */}
            <div
              className={`mb-6 transition-all duration-1000 ease-out delay-300 ${
                animateIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <div className="mb-1">
                <span className="text-xs font-medium tracking-widest uppercase text-gold">A Special Celebration</span>
              </div>
              <h3 className="text-2xl font-semibold text-primary mb-2">Mother's Day Special Thali</h3>
              <p className="text-gray-700">
                Indulge in a royal feast prepared with love to honor Mom on her special day.
              </p>
            </div>

            {/* Info Cards - Timing and Pricing */}
            <div
              className={`grid grid-cols-2 gap-4 mb-6 transition-all duration-1000 ease-out delay-400 ${
                animateIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <div className="p-4 bg-primaryLight rounded-[30px]">
                <h4 className="font-medium text-primary mb-2">Timing</h4>
                <p className="text-gray-700 text-sm">12:00 PM - 3:00 PM</p>
                <p className="text-gray-700 text-sm">5:30 PM - 8:30 PM</p>
              </div>
              <div className="p-4 bg-primaryLight rounded-[30px]">
                <h4 className="font-medium text-primary mb-2">Pricing</h4>
                <p className="text-gray-500 text-sm line-through mb-1">$15.99 Regular</p>
                <p className="text-gold font-bold">$14.99 Pre-order</p>
              </div>
            </div>

            {/* Menu Section */}
            <div
              className={`mb-6 transition-all duration-1000 ease-out delay-500 ${
                animateIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <div className="flex items-center mb-3">
                <span className="w-1 h-5 bg-gold rounded-full mr-2"></span>
                <h4 className="text-lg font-medium text-primary">Menu Highlights</h4>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {menuItems.slice(0, 6).map((item, index) => (
                  <div
                    key={index}
                    className={`relative p-3 bg-primaryLight rounded-[30px] border border-white transition-all duration-300 ${
                      hoveredItem === index ? 'shadow-md -translate-y-1 border-gold/30' : 'shadow-sm hover:shadow-md'
                    }`}
                    onMouseEnter={() => setHoveredItem(index)}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    <h5 className="font-medium text-gold text-sm">{item.item}</h5>
                    <p className="text-xs text-gray-600 line-clamp-2">{item.description}</p>
                    {hoveredItem === index && (
                      <span className="absolute right-2 bottom-2 w-2 h-2 rounded-full bg-gold/50 animate-ping"></span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div
              className={`transition-all duration-1000 ease-out delay-600 ${
                animateIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <a
                href="https://www.radhakrishnatemple.net/mothersday-special"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex w-full items-center justify-center overflow-hidden rounded-full bg-primary px-8 py-3 font-medium text-white shadow-md transition-all duration-300 hover:bg-brightGold"
              >
                <span className="relative flex items-center">
                  Order in Advance
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 ml-2 transition-transform duration-300 group-hover:translate-x-1"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
              </a>
              <p className="text-sm text-center text-gray-500 mt-3">
                Limited availability. Pre-order by Friday to secure your special celebration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
