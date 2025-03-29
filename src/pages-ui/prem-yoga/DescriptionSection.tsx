'use client';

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
        <div className="w-full max-w-6xl mx-auto py-4 px-4">
          {/* Rotating text logo container */}
          <div className="relative flex justify-center items-center w-full">
            <div className="relative w-48 h-48">
              {/* Rotating text circle */}
              <div className="absolute inset-0 w-full h-full animate-spin-slow">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <defs>
                    <path id="circle" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                  </defs>
                  <text fontSize="7.5">
                    <textPath
                      xlinkHref="#circle"
                      className="text-xs uppercase tracking-widest fill-current text-primary"
                    >
                      - Wellness- Devotion- Service
                    </textPath>
                  </text>
                </svg>
              </div>

              {/* Center image */}
              <div className="absolute inset-0 w-full h-full flex items-center justify-center">
                <div className="w-36 h-36 rounded-full overflow-hidden">
                  <Image
                    src={process.env.NEXT_PUBLIC_IMAGE_URL + `/prem-yoga-images/1.webp`}
                    alt="Yoga session"
                    width={144}
                    height={144}
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        )
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="mb-8 text-xl font-bold text-gold md:text-xl">
            || शरीरमाद्यं खलु धर्मसाधनम् ||
            <br />
            ‍|| śarīramādyaṃ khalu dharmasādhanam ||
          </h2>

          <div className="mx-auto max-w-4xl space-y-6 text-md text-primaryDark md:text-lg">
            <p className="leading-relaxed">The body is the primary means of fulfillment of dharma.</p>
            <p>
              Yoga is more than just movement—it is a path to balance, strength, and spiritual well-being. A healthy
              body and a peaceful mind help us live a life of dharma, devotion, and service. Join us in embracing yoga
              as a way of life. Let's nourish the body, uplift the spirit, and walk the path of wellness together!
            </p>
            <p>✨ Start your practice today! ✨</p>
          </div>
        </div>
        {/* Desktop Gallery */}
        <div className="hidden md:block" ref={sectionRef}>
          <div className="relative m-24 flex items-center justify-center space-x-8">
            {/* First Image */}
            <div
              className={`relative w-1/4 max-w-sm transition-transform duration-300 ease-in-out 
          ${isInView ? '' : 'translate-x-5 translate-y-10 rotate-[-10deg]'}`}
            >
              <div className="absolute inset-0 rounded-lg bg-primary/20 z-10"></div>
              <Image
                src={process.env.NEXT_PUBLIC_IMAGE_URL + `/prem-yoga-images/left-image.webp`}
                alt="Tripod Headstand"
                width={400}
                height={500}
                className="rounded-lg object-cover hover:scale-105 relative z-0"
              />
            </div>

            {/* Second Image */}
            <div
              className={`relative z-10 w-1/4 max-w-sm transition-transform duration-300 ease-in-out
          ${isInView ? '' : 'scale-110'}`}
            >
              <div className="absolute inset-0 rounded-lg bg-primary/20 z-10"></div>
              <Image
                src={process.env.NEXT_PUBLIC_IMAGE_URL + `/prem-yoga-images/center-image.webp`}
                alt="Namaste"
                width={400}
                height={500}
                className="rounded-lg object-cover hover:scale-105 relative z-0"
              />
            </div>

            {/* Third Image */}
            <div
              className={`relative w-1/4 max-w-sm transition-transform duration-300 ease-in-out
          ${isInView ? '' : '-translate-x-5 translate-y-10 rotate-[10deg]'}`}
            >
              <div className="absolute inset-0 rounded-lg bg-primary/20 z-10"></div>
              <Image
                src={process.env.NEXT_PUBLIC_IMAGE_URL + `/prem-yoga-images/right-image.webp`}
                alt="Trikonasana"
                width={400}
                height={500}
                className="rounded-lg object-cover hover:scale-105 relative z-0"
              />
            </div>
          </div>
        </div>
        {/* Mobile Gallery */}
        <div className="mx-auto mt-20 block max-w-6xl sm:hidden">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="group relative overflow-hidden rounded-2xl shadow-lg">
              <div className="absolute inset-0 bg-primary/20 z-10"></div>
              <Image
                src={process.env.NEXT_PUBLIC_IMAGE_URL + `/prem-yoga-images/left-image.webp`}
                alt="headstand"
                width={500}
                height={400}
                className="size-full object-cover transition duration-700 group-hover:scale-110 relative z-0"
              />
            </div>
            <div className="group relative overflow-hidden rounded-2xl shadow-lg">
              <div className="absolute inset-0 bg-primary/20 z-10"></div>
              <Image
                src={process.env.NEXT_PUBLIC_IMAGE_URL + `/prem-yoga-images/center-image.webp`}
                alt="Namaste"
                width={500}
                height={400}
                className="size-full object-cover transition duration-700 group-hover:scale-110 relative z-0"
              />
            </div>
            <div className="group relative overflow-hidden rounded-2xl shadow-lg">
              <div className="absolute inset-0 bg-primary/20 z-10"></div>
              <Image
                src={process.env.NEXT_PUBLIC_IMAGE_URL + `/prem-yoga-images/right-image.webp`}
                alt="trikonasana"
                width={500}
                height={400}
                className="size-full object-cover transition duration-700 group-hover:scale-110 relative z-0"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default DescriptionSection;
