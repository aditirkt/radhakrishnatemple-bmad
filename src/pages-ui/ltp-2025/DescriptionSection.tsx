'use client';

import React from 'react';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

const DescriptionSection = () => {
  const textRef = useRef(null);
  const sectionRef = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Set isInView to true when section is in view, false when out of view
          setIsInView(entry.isIntersecting);
        });
      },
      { threshold: 1.0 }, // Trigger when 50% of the section is in view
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
      <section className="bg-white50 relative z-10 px-6 py-16">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="mb-8 text-3xl font-bold font-marcellus text-gold md:text-4xl">
            Life transformation with Swami Mukundananda
          </h2>

          <div className="mx-auto max-w-4xl space-y-6 text-lg text-primaryDark md:text-2xl font-marcellus">
            <p className="leading-relaxed">
              Are you seeking peace, purpose, and divine bliss in life? Have you longed for clarity, inner strength, and
              a deep connection with God? Now is your chance!✨ Join the Life Transformation Program with Swami
              Mukundananda, a soul-stirring journey of self-discovery and divine awakening. Over seven extraordinary
              days, experience life-altering wisdom, devotional bliss, and practical techniques to overcome obstacles
              and unlock your full potential. Join the <span className="font-bold text-primary">FREE</span> program to
              experience true & lasting transformation.
            </p>
            <div className="pt-6 border-t border-primary/10">
              <h3 className="text-2xl font-semibold text-primary">
                Enlightening Discourses on 7 Divine Laws to Awaken Your Bestself
              </h3>
              <p className="text-xl text-gray-600 mt-2">Aug 2nd - Aug 8th • 7:15 PM - 9:00 PM</p>
            </div>
          </div>
        </div>

        {/* Desktop Gallery */}
        <div className="hidden md:block" ref={sectionRef}>
          <div className="relative m-24 flex items-center justify-center space-x-8">
            {/* First Image */}
            <div
              className={`relative w-1/3 max-w-sm transition-transform duration-300 ease-in-out 
          ${isInView ? '' : 'translate-x-5 translate-y-10 rotate-[-10deg]'}`}
            >
              <Image
                src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Yoga.JPG`}
                alt="Yoga Practice"
                width={400}
                height={500}
                className="rounded-lg object-cover hover:scale-105"
              />
            </div>

            {/* Second Image */}
            <div
              className={`relative z-10 w-1/3 max-w-sm transition-transform duration-300 ease-in-out
          ${isInView ? '' : 'scale-110'}`}
            >
              <Image
                src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Swamiji.JPG`}
                alt="Swamiji"
                width={400}
                height={500}
                className="rounded-lg object-cover hover:scale-105"
              />
            </div>

            {/* Third Image */}
            <div
              className={`relative w-1/3 max-w-sm transition-transform duration-300 ease-in-out
          ${isInView ? '' : '-translate-x-5 translate-y-10 rotate-[10deg]'}`}
            >
              <Image
                src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Audience.JPG`}
                alt="Audience"
                width={400}
                height={500}
                className="rounded-lg object-cover hover:scale-105"
              />
            </div>
          </div>
        </div>

        {/* Mobile Gallery */}
        <div className="mx-auto mt-20 block max-w-6xl sm:hidden">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="group overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/images/Yoga.JPG"
                alt="Women singing kirtan with orange scarves"
                width={500}
                height={400}
                className="size-full object-cover transition duration-700 group-hover:scale-110"
              />
            </div>
            <div className="group overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/images/Swamiji.JPG"
                alt="Swami Mukundananda leading kirtan"
                width={500}
                height={400}
                className="size-full object-cover transition duration-700 group-hover:scale-110"
              />
            </div>
            <div className="group overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/images/Audience.JPG"
                alt="Musicians performing kirtan"
                width={500}
                height={400}
                className="size-full object-cover transition duration-700 group-hover:scale-110"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative h-screen bg-gray-900 bg-cover bg-center px-6 py-20 text-white"
        style={{
          backgroundImage:
            "url('https://cdn.prod.website-files.com/67bfb315a4e7f06cb1ff6e94/67bfb315a4e7f06cb1ff7127_DSC01335.JPG')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="absolute bottom-8 left-8 max-w-2xl" ref={textRef}>
          <h2 className="text-5xl font-bold font-marcellus leading-tight">
            About <br /> Swami Mukundananda
          </h2>
          <p className="mt-4 text-2xl font-marcellus opacity-90">
            Charismatic JKYog founder Swami Mukundananda, an alumnus of IIT/IIM, is a beloved spiritual leader for
            millions worldwide. He is deeply revered for his transformational divine wisdom and compassionate persona.
            Swamiji is a master yogi, an international authority on mind management, and the bestselling author of
            several books.
          </p>
        </div>
      </section>
    </>
  );
};

export default DescriptionSection;
