// components/YoutubeLinks.jsx
import React, { useState, useEffect } from 'react';
import Image from 'next/image';

const YoutubeLinks = () => {
  // Convert YouTube watch URLs to embed URLs
  const convertToEmbedUrl = (watchUrl: string): string => {
    const videoId = watchUrl.match(/(?:v=|\/)([\w-]+)(?:\?|&|$)/)?.[1];
    return videoId ? `https://www.youtube.com/embed/${videoId}?rel=0&controls=1&autoplay=0&mute=0` : watchUrl;
  };

  // Video URLs
  const videos = [
    'https://www.youtube.com/embed/z0LMn7UQhNY?rel=0&controls=1&autoplay=0&mute=0&start=3',
    'https://www.youtube.com/embed/rP-gIuvK3Aw?rel=0&controls=1&autoplay=0&mute=0&start=0',
    'https://www.youtube.com/embed/CG6IRKWFyOM?rel=0&controls=1&autoplay=0&mute=0&start=0',
    convertToEmbedUrl('https://www.youtube.com/watch?v=Iz-KjqhaX9I&list=PL-bMvOs8WtWlhKCSl9kGywJCIKy2C4tKa&index=16'),
    convertToEmbedUrl('https://www.youtube.com/watch?v=SEn6qqZxrBk&list=PL-bMvOs8WtWlhKCSl9kGywJCIKy2C4tKa&index=18'),
    convertToEmbedUrl('https://www.youtube.com/watch?v=3eVXctv6YOY&list=PLPjec_aMDaZtS7kyf-h3jmlgIVSTbgw76&index=25'),
  ];

  // Client-side state only
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const totalSlides = videos.length;

  // Use useEffect to ensure client-side only code
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Function to move to the next slide
  const nextSlide = () => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setCurrentIndex((prevIndex) => (prevIndex + 1) % totalSlides);
    }
  };

  // Function to move to the previous slide
  const prevSlide = () => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setCurrentIndex((prevIndex) => (prevIndex - 1 + totalSlides) % totalSlides);
    }
  };

  // Reset transition flag after animation completes
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsTransitioning(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [currentIndex]);

  // Calculate visible indices only on the client
  const getVisibleIndices = () => {
    if (!isMounted) return [];

    const indices = [];
    const itemCount = totalSlides;

    // Responsive handling
    let visibleCount;
    if (typeof window !== 'undefined') {
      if (window.innerWidth >= 1024) visibleCount = 3;
      else if (window.innerWidth >= 768) visibleCount = 2;
      else visibleCount = 1;
    } else {
      visibleCount = 1; // Default for SSR
    }

    for (let i = 0; i < visibleCount; i++) {
      indices.push((currentIndex + i) % itemCount);
    }

    return indices;
  };

  // Get visible indices
  const visibleIndices = getVisibleIndices();

  return (
    <section id="video_section" className="bg-primaryDark py-16">
      <div className="w-full max-w-6xl mx-auto px-4">
        {/* Rotating text logo container */}
        <div className="relative flex justify-center items-center w-full pb-4">
          <div className="relative w-48 h-48">
            {/* Rotating text circle */}
            <div className="absolute inset-0 w-full h-full animate-spin-slow">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <defs>
                  <path id="circle" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                </defs>
                <text fontSize="7.5">
                  <textPath xlinkHref="#circle" className="text-xs uppercase tracking-widest fill-current text-gold">
                    • Transform • Breathe • Grow •
                  </textPath>
                </text>
              </svg>
            </div>
            {/* Center image */}
            <div className="absolute inset-0 w-full h-full flex items-center justify-center">
              <div className="w-36 h-36 rounded-full overflow-hidden">
                <Image
                  src={process.env.NEXT_PUBLIC_IMAGE_URL + `/prem-yoga-images/namaste.webp`}
                  alt="Yoga session"
                  width={144}
                  height={144}
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-[var(--primary-dark)] capitalize mt-[10px] font-[Marcellus] text-[52px] font-normal leading-[1.2em] text-center text-white mb-10">
          Discover Your <span className="text-gold underline italic">Practice</span>
        </h2>

        {/* YouTube Videos Carousel - Only render dynamic parts on client */}
        <div className="relative w-full">
          {/* Carousel container */}
          <div className="relative overflow-hidden">
            {isMounted ? (
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(-${
                    currentIndex *
                    (100 /
                      (typeof window !== 'undefined'
                        ? window.innerWidth >= 1024
                          ? 3
                          : window.innerWidth >= 768
                            ? 2
                            : 1
                        : 1))
                  }%)`,
                }}
              >
                {videos.map((videoUrl, index) => (
                  <div
                    key={index}
                    className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 p-2 transition-opacity duration-500"
                    style={{
                      opacity: visibleIndices.includes(index) ? '1' : '0.3',
                      pointerEvents: visibleIndices.includes(index) ? 'auto' : 'none',
                    }}
                  >
                    <div className="h-[350px] shadow-lg rounded-lg overflow-hidden">
                      <iframe
                        className="w-full h-full"
                        src={videoUrl}
                        title={`Yoga Video ${index + 1}`}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              // Static fallback for SSR - show first 3 videos without dynamic styles
              <div className="flex">
                {videos.slice(0, 3).map((videoUrl, index) => (
                  <div key={index} className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 p-2">
                    <div className="h-[350px] shadow-lg rounded-lg overflow-hidden">
                      <iframe
                        className="w-full h-full"
                        src={videoUrl}
                        title={`Yoga Video ${index + 1}`}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {isMounted && (
            <>
              {/* Navigation buttons - Only show on client */}
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 -ml-4 bg-white rounded-full p-2 shadow-md z-10 text-primary hover:text-white hover:bg-primary transition-colors"
                disabled={isTransitioning}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 -mr-4 bg-white rounded-full p-2 shadow-md z-10 text-primary hover:text-white hover:bg-primary transition-colors"
                disabled={isTransitioning}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {/* Pagination dots - Only show on client */}
              <div className="flex justify-center mt-6 space-x-2">
                {videos.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-3 w-3 rounded-full transition-colors ${
                      index === currentIndex ? 'bg-gold' : 'bg-white bg-opacity-50'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default YoutubeLinks;
