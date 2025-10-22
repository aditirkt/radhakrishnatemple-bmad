'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_URL || '';

// Counter Animation Component
function CounterAnimation({
  target,
  suffix = '+',
  duration = 2000,
}: {
  target: number;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const startTime = Date.now();
          const endTime = startTime + duration;

          const animate = () => {
            const now = Date.now();
            const progress = Math.min((now - startTime) / duration, 1);
            const easeOutQuad = 1 - Math.pow(1 - progress, 3); // Ease-out cubic
            const currentCount = Math.floor(easeOutQuad * target);

            setCount(currentCount);

            if (now < endTime) {
              requestAnimationFrame(animate);
            } else {
              setCount(target);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 },
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, [target, duration, hasAnimated]);

  return (
    <div ref={counterRef} className="text-3xl md:text-4xl font-marcellus text-gray-900 mb-2">
      {count}
      {suffix}
    </div>
  );
}

export default function MediaHeroSection() {
  return (
    <section className="relative min-h-screen bg-primaryLight overflow-hidden">
      {/* Geometric Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute top-0 left-0 w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      {/* Asymmetric Layout */}
      <div className="container mx-auto px-4 py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[70vh]">
          {/* Left Content - Takes 7 columns */}
          <div className="lg:col-span-7 space-y-8" data-aos="fade-right">
            {/* Breadcrumb */}
            <nav className="mb-8">
              <div className="flex items-center space-x-3 text-gray-500 text-sm font-medium">
                <Link href="/" className="hover:text-gray-900 transition-colors duration-200">
                  Home
                </Link>
                <span className="text-gray-300">→</span>
                <span className="text-gray-900 font-semibold">Media</span>
              </div>
            </nav>

            {/* Main Title with Creative Typography */}
            <div className="space-y-4">
              <h1 className="font-marcellus text-5xl md:text-6xl lg:text-7xl text-gray-900 leading-none">
                <span className="block">Media</span>
                <span className="block text-2xl md:text-3xl lg:text-4xl text-gray-600 font-light mt-2">
                  Stories & Insights
                </span>
              </h1>
            </div>

            {/* Description */}
            <p className="font-satoshi-regular text-lg md:text-xl text-gray-600 leading-relaxed max-w-lg">
              Discover inspiring stories, spiritual insights, and temple updates through our curated media collection
            </p>

            {/* Creative CTA Section */}
            <div className="flex flex-col sm:flex-row gap-4 pt-8">
              <a
                href="#content"
                className="inline-flex items-center px-6 py-3 bg-gray-900 text-white rounded-none hover:bg-gray-800 transition-colors duration-200 font-medium group"
              >
                Explore Stories
                <svg
                  className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href="https://www.radhakrishnatemple.net/newsletter"
                className="inline-flex items-center px-6 py-3 border-2 border-gray-900 text-gray-900 rounded-none hover:bg-gray-900 hover:text-white transition-all duration-200 font-medium"
              >
                Subscribe
              </a>
            </div>
          </div>

          {/* Right Visual - Takes 5 columns */}
          <div className="lg:col-span-5" data-aos="fade-left" data-aos-delay="200">
            <div className="relative">
              {/* Main Image */}
              <div className="relative h-96 lg:h-[500px] overflow-hidden">
                <img
                  src={`${IMAGE_BASE_PATH}/images/temple.jpg`}
                  alt="Radha Krishna Temple"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>

              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 shadow-lg border border-gray-100">
                <div className="space-y-2">
                  <div className="text-sm text-gray-500 font-medium">First Story</div>
                  <h3 className="font-marcellus text-lg text-gray-900">Temple Inaugural Ceremony</h3>
                  <p className="text-sm text-gray-600">July 4, 2017</p>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-gray-900"></div>
              <div className="absolute -bottom-4 -right-4 w-4 h-4 bg-gray-300"></div>
            </div>
          </div>
        </div>

        {/* Bottom Stats Section */}
        <div className="mt-20 pt-16 border-t border-gray-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8" data-aos="fade-up" data-aos-delay="400">
            <div className="text-center">
              <CounterAnimation target={50} />
              <div className="text-sm text-gray-600 font-medium">Articles</div>
            </div>
            <div className="text-center">
              <CounterAnimation target={25} />
              <div className="text-sm text-gray-600 font-medium">Press Releases</div>
            </div>
            <div className="text-center">
              <CounterAnimation target={100} />
              <div className="text-sm text-gray-600 font-medium">Media Mentions</div>
            </div>
            <div className="text-center">
              <CounterAnimation target={5} />
              <div className="text-sm text-gray-600 font-medium">Years</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
