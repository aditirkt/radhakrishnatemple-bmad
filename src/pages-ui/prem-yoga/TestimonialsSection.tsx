'use client';

import React from 'react';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Star icon component
const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-amber-400">
    <path
      fillRule="evenodd"
      d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
      clipRule="evenodd"
    />
  </svg>
);

export const TestimonialSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const testimonialRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Reset testimonialRefs array
  const setTestimonialRef = (el: HTMLDivElement | null, index: number) => {
    testimonialRefs.current[index] = el;
  };

  // Testimonial data
  const testimonials = [
    {
      id: 1,
      name: 'Christi M.',
      quote:
        'The style of yoga taught here is authentic and retains the spiritual aspect that many studios have traded for fitness. That does not mean that the yoga is light and easy. I have been pushed harder and seen more progress in the year I have been here than I ever have.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Shanthi B.',
      quote:
        'The class was wonderful! The instructions were clear and easy to follow, making the practice smooth and enjoyable. The atmosphere was calm and soothing, which helped me fully relax and connect with the session. Highly recommend!',
      rating: 5,
    },
    {
      id: 3,
      name: 'Niren P.',
      quote:
        'Good class for learning and rejuvenation. Outstanding teacher with great depth of knowledge in every aspect of Yog.',
      rating: 5,
    },
  ];

  useEffect(() => {
    // Skip animations during SSR
    if (typeof window === 'undefined') return;

    // Main title animation
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 80%',
        },
      },
    );

    // Staggered animation for testimonial cards
    gsap.fromTo(
      testimonialRefs.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      },
    );

    return () => {
      // Clean up ScrollTrigger instances
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} id="testimonials" className="bg-white py-16 md:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          ref={titleRef}
          className="font-[Marcellus] text-[32px] md:text-[40px] lg:text-[45px] leading-tight text-center mb-10 text-black"
        >
          What Our <span className="text-primary underline italic">Students/Members</span> are Saying
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              ref={(el) => setTestimonialRef(el, index)}
              className="flex flex-col h-full p-6 rounded-3xl border border-dashed border-gray-300 transition-all duration-300 hover:border-amber-400 hover:shadow-md"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">{testimonial.name}</h3>

              <p className="text-gray-700 mb-auto italic text-sm">{testimonial.quote}</p>

              <div className="flex items-center mt-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
