// TestimonialsSection.tsx
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface Testimonial {
  name: string;
  quote: string;
  stars: number;
}

const testimonials: Testimonial[] = [
  {
    name: 'Vijaylakshmi',
    quote:
      '"Swamiji provided powerful tools to navigate real-life challenges and choose happiness. My key takeaway: Happiness is a choice, shaped by our thoughts. This series is valuable for all ages, fostering growth and learning."',
    stars: 5,
  },
  {
    name: 'Krity K.',
    quote:
      '"Life Transformation Programs really transformed me! Swamiji\'s systematic and holistic approach to making the body and mind healthy is phenomenal. It is so simple, practical, and easy to understand and implement. My search from so many years has now been fulfilled!"',
    stars: 5,
  },
  {
    name: 'Jitesh Shah',
    quote:
      '"This program helped me realize that happiness is a choice. By changing my thoughts, I\'ve transformed my outlook on life, handling stress better and embracing growth with a positive mindset."',
    stars: 5,
  },
  {
    name: 'Arjun V.',
    quote:
      '"I used to struggle with stress and negativity, but now I feel more in control of my emotions. The techniques are simple yet life-changing."',
    stars: 5,
  },
];

const TestimonialsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Initialize refs array
  useEffect(() => {
    cardsRef.current = cardsRef.current.slice(0, testimonials.length);
  }, []);

  // Add stars based on rating
  const renderStars = (count: number) => {
    return Array(count)
      .fill(0)
      .map((_, i) => (
        <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ));
  };

  useEffect(() => {
    // Ensure DOM elements are available
    if (!sectionRef.current || !headingRef.current || cardsRef.current.some((card) => !card)) {
      return;
    }

    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];

    const ctx = gsap.context(() => {
      // Animate heading
      gsap.fromTo(
        headingRef.current,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        },
      );

      // Animate cards with stagger
      gsap.fromTo(
        cards,
        {
          y: 100,
          opacity: 0,
          scale: 0.95,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.2,
          duration: 1,
          ease: 'back.out(1.2)',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert(); // Clean up animations
  }, []);

  // Assign ref callback for each testimonial card
  const setCardRef = (el: HTMLDivElement | null, index: number) => {
    cardsRef.current[index] = el;
  };

  return (
    <section ref={sectionRef} className="py-20 bg-white" id="testimonials">
      <div className="container mx-auto px-4">
        <h2
          data-aos="fade-up"
          className="text-center mb-16 text-4xl md:text-5xl font-semibold font-marcellus text-primary"
        >
          What Our Participants are Saying
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              ref={(el) => setCardRef(el, index)}
              className="relative p-6 rounded-lg flex flex-col"
              style={{
                background: 'white',
                boxShadow: 'none',
                border: '1px dashed black',
                borderRadius: '25px',
              }}
            >
              <h3 className="text-xl font-bold text-gray-800 mb-2">{testimonial.name}</h3>

              <p className="text-gray-700 italic mb-14">{testimonial.quote}</p>

              <div className="flex mt-auto mb-4">{renderStars(testimonial.stars)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
