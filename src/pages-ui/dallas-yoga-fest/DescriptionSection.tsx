'use client';

import { useEffect, useRef } from 'react';

import gsap from 'gsap';

import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DescriptionSection = () => {
  const textRef = useRef(null);
  const sectionRef = useRef(null);

  const mandalaImages = {
    mandala1: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/mandala-1.png',

    mandala2: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/mandala-2.png',

    mandala3: process.env.NEXT_PUBLIC_IMAGE_URL + '/dallas-yoga-fest/mandala-3.png',
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // We could add additional functionality here when the section comes into view
          console.log('Section visibility:', entry.isIntersecting);
        });
      },
      { threshold: 1.0 }, // Trigger when 100% of the section is in view
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (textRef.current) {
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 2.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        },
      );
    }
  }, []);

  return (
    <>
      <section ref={sectionRef} className="relative z-10 bg-white50 px-6 py-16">
        <div className="absolute top-2 w-64 h-64 z-0 animate-spin-slow" style={{ opacity: 0.2 }}>
          <img src={mandalaImages.mandala3} alt="Mandala" className="w-full h-full" />
        </div>
        <div
          className="absolute bottom-40 hidden md:block right-10 w-80 h-80 z-0 animate-spin-slower"
          style={{ opacity: 0.2 }}
        >
          <img src={mandalaImages.mandala2} alt="Mandala" className="w-full h-full" />
        </div>
        <div className="absolute -bottom-40 -left-20 w-96 h-96 z-0 animate-spin-slowest" style={{ opacity: 0.2 }}>
          <img src={mandalaImages.mandala1} alt="Mandala" className="w-full h-full" />
        </div>
        <div className="mx-auto max-w-5xl text-center font-marcellus">
          <h2 className="mb-8 text-3xl font-bold text-gold md:text-4xl">Dallas Yoga Fest 2025</h2>
          <div ref={textRef} className="mx-auto max-w-6xl space-y-6 text-sm text-primaryDark md:text-lg">
            <p className="leading-relaxed">
              Dallas Yoga Fest 2025, hosted at the Radha Krishna Temple of Dallas for the 11th consecutive year, is a
              <span className="text-primary"> FREE</span> three-day wellness celebration scheduled from June 20th to
              June 22nd, 2025. This exceptional event will provide attendees with over 30 hours of expert-led sessions
              in fields such as Yoga, Meditation and experts&apos; talks in the field of Internal medicine,
              Cardiovascular health, Alternative therapies, Nutrition, and Holistic Wellness. Attendees will have the
              chance to connect with like-minded individuals from diverse backgrounds and cultivate a heightened
              awareness and inner rejuvenation. The festival will also feature presentations by leading authorities in
              Yoga, Ayurveda, and integrative medicine, along with numerous yoga and meditation classes. Moreover,
              participants can immerse themselves in a global community of yogis and motivational instructors while
              taking advantage of a thorough full-body health assessment and participating in the 108 Surya Namaskar on
              the event&apos;s final day. Use this remarkable opportunity to enhance your life through yoga and holistic
              well-being at the Dallas Yoga Fest 2025.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default DescriptionSection;
