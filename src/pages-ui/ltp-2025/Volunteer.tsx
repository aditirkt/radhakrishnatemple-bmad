// pages/index.tsx
import { useEffect, useRef } from 'react';

import React from 'react';

import Image from 'next/image';
import Link from 'next/link';

export default function Volunteer() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const images = section.querySelectorAll('.cta-image');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // When section is fully visible
          if (entry.isIntersecting && entry.intersectionRatio > 0.7) {
            images.forEach((img: Element) => {
              img.classList.add('straighten');
            });
          } else {
            // When section is scrolled away
            images.forEach((img: Element) => {
              img.classList.remove('straighten');
            });
          }
        });
      },
      {
        threshold: [0, 0.7, 1],
      },
    );

    observer.observe(section);
    return () => {
      observer.unobserve(section);
    };
  }, []);

  return (
    <section ref={sectionRef} className="bg-white50 relative py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-3">
          {/* Left image group */}
          <div className="relative ml-auto hidden md:block">
            <Image
              src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Volunteer-1.jpg`}
              alt="Volunteer Image 1"
              width={256}
              height={384}
              className="cta-image z-0 h-96 w-64 rounded-lg object-cover transition-transform duration-1000 ease-in-out"
            />
            <Image
              src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Volunteer-2.jpg`}
              alt="Volunteer Image 2"
              width={256}
              height={384}
              className="cta-image second absolute -left-16 top-12 z-10 h-96 w-64 rotate-[-10deg] rounded-lg object-cover transition-transform duration-1000 ease-in-out"
            />
          </div>

          {/* Mobile Gallery */}
          <div className="mx-auto mt-20 block max-w-6xl sm:hidden">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="group overflow-hidden rounded-2xl shadow-lg">
                <Image
                  src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Volunteer-1.jpg`}
                  alt="Women singing kirtan with orange scarves"
                  width={500}
                  height={400}
                  className="size-full object-cover transition duration-700 group-hover:scale-110"
                />
              </div>
              <div className="group overflow-hidden rounded-2xl shadow-lg">
                <Image
                  src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Volunteer-2.jpg`}
                  alt="Swami Mukundananda leading kirtan"
                  width={500}
                  height={400}
                  className="size-full object-cover transition duration-700 group-hover:scale-110"
                />
              </div>
            </div>
          </div>

          {/* Center content */}
          <div className="flex flex-col items-center text-center">
            <h6 className="mb-4 font-marcellus text-xl uppercase text-primary">Serve, Grow, Inspire!</h6>
            <h2 className="mb-6 text-4xl font-bold font-marcellus text-gray-800 md:text-5xl">
              Volunteer For
              <br />
              Life
              <br />
              Transformation
            </h2>
            <p className="mb-8 text-gray-700">
              Join us as a volunteer for the Life Transformation Program and be a part of a divine mission! Serve
              selflessly, grow spiritually, and help create a life-changing experience for others. Sign up today!
            </p>
            <div>
              <Link
                href="/contact-us"
                className="rounded-md bg-primary px-8 py-3 text-white transition-colors duration-300 hover:bg-primaryLight"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Right image group */}
          <div className="relative hidden justify-center md:block">
            <Image
              src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Volunteer-3.jpg`}
              alt="Volunteer Image 3"
              width={256}
              height={384}
              className="cta-image z-0 h-96 w-64 rounded-lg object-cover transition-transform duration-1000 ease-in-out"
            />
            <Image
              src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Volunteer-4.JPG`}
              alt="Volunteer Image 4"
              width={256}
              height={384}
              className="cta-image third absolute left-16 top-12 z-10 h-96 w-64 rotate-[10deg] rounded-lg object-cover transition-transform duration-1000 ease-in-out"
            />
          </div>

          {/* Mobile Gallery */}
          <div className="mx-auto mt-20 block max-w-6xl sm:hidden">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="group overflow-hidden rounded-2xl shadow-lg">
                <Image
                  src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Volunteer-3.jpg`}
                  alt="Women singing kirtan with orange scarves"
                  width={500}
                  height={400}
                  className="size-full object-cover transition duration-700 group-hover:scale-110"
                />
              </div>
              <div className="group overflow-hidden rounded-2xl shadow-lg">
                <Image
                  src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Volunteer-4.JPG`}
                  alt="Swami Mukundananda leading kirtan"
                  width={500}
                  height={400}
                  className="size-full object-cover transition duration-700 group-hover:scale-110"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
