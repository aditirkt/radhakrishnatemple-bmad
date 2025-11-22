'use client';

import { useState, useEffect } from 'react';

const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_URL || '';
const testimonialImg = `${IMAGE_BASE_PATH}/sanskriti/testimonials.JPG`;

const testimonials = [
  {
    message:
      'Every category the specialized judge in that particular area they had assigned for evaluation & very well organized.',
    author: '2023 participant parent',
  },
  {
    message: 'Recognizing and giving opportunities for talents in the different aspects of Indian culture!',
    author: 'Anonymous',
  },
  {
    message:
      'The Sanskriti fancy dress competition is a beautiful show of Indian culture every year. The kids display the diverse array of Indian success, from Jhansi ki Rani to Bhagat Singh, all while being completely adorable!',
    author: 'Sumati S (Law student)',
  },
  {
    message:
      'Over the past few years, Sanskriti has provided my daughter with an invaluable platform to reconnect with her cultural heritage while honing her communication skills through diverse competitions such as public speaking, instrumental music, chess, and more. Her active involvement has significantly enhanced her self-confidence and refined her social skills.',
    author: 'Manish (Plano)',
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 10000);

    return () => clearInterval(intervalId);
  }, []);

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section id="testimonials" className="py-12 md:py-24 bg-primaryDark">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-marcellus text-white text-center mb-8 md:mb-16 tracking-tight">
          Testimonials
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center mb-8 md:mb-12">
          {/* Static Image on Left */}
          <div className="order-2 md:order-1">
            <img src={testimonialImg} alt="Testimonial" className="w-full h-auto object-cover rounded-lg shadow-lg" />
          </div>

          {/* Testimonial Card on Right */}
          <div className="order-1 md:order-2">
            <div className="border-b border-white/20 pb-6 md:pb-8">
              <p className="text-lg md:text-2xl lg:text-3xl font-marcellus text-white mb-6 md:mb-8 leading-relaxed">
                &ldquo;{testimonials[currentIndex].message}&rdquo;
              </p>
              <p className="text-base md:text-lg text-white/80 font-satoshi-medium">
                - {testimonials[currentIndex].author}
              </p>
            </div>
          </div>
        </div>

        {/* Dots for Navigation */}
        <div className="flex justify-center gap-2 md:gap-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentIndex === index ? 'bg-white w-6 md:w-8' : 'bg-white/30 hover:bg-white/50 w-2'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
