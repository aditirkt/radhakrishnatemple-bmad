'use client';

import React, { useState, useRef, useEffect } from 'react';

const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_URL || '';

// Sample print media data - this would typically come from a CMS or API
const printMediaData = [
  {
    id: 1,
    title: 'Radha Krishna Temple Inaugural Ceremony',
    date: '04 July 2017',
    year: 2017,
    image: '/images/temple.jpg',
    description:
      'The grand opening ceremony of the Radha Krishna Temple in Dallas, marking a significant milestone for the Hindu community in North Texas.',
    source: 'Local News Coverage',
    readMoreUrl: 'https://www.radhakrishnatemple.net/radha-krishna-temple-inaugural-ceremony',
    isLatest: false,
  },
  {
    id: 2,
    title: 'Gujarat Samachar Coverage',
    date: '13 October 2025',
    year: 2025,
    image: '/media/gujarat-samachaar.jpeg',
    source: 'Gujarat Samachar',
    readMoreUrl: '#',
    isLatest: true,
  },
  {
    id: 3,
    title: 'India Abroad Gujarat - Temple Feature',
    date: '11 October 2025',
    year: 2025,
    image: '/media/india-abroad-gujarat.jpeg',
    source: 'India Abroad Gujarat',
    readMoreUrl: '#',
    isLatest: true,
  },
  {
    id: 4,
    title: 'ડલાસમાં રાવણ દહન - Grand Navratri & Dussehra Celebration',
    date: '13 October 2025',
    year: 2025,
    image: '/media/gujarat-samachaar.jpeg',
    source: 'Sacharachar',
    readMoreUrl: 'https://sacharachar.com/ડલાસમાં-રાવણ-દહન/',
    isLatest: true,
  },
];

// Group articles by year
const groupArticlesByYear = (articles: typeof printMediaData) => {
  const grouped: Record<number, typeof printMediaData> = {};
  articles.forEach((article) => {
    if (!grouped[article.year]) {
      grouped[article.year] = [];
    }
    grouped[article.year].push(article);
  });
  return grouped;
};

// Get latest articles for stories (last 10 articles)
const getLatestArticles = (articles: typeof printMediaData) => {
  return articles.filter((article) => article.isLatest).slice(0, 10);
};

export default function PrintMediaSection() {
  const [selectedStory, setSelectedStory] = useState<number | null>(null);
  const storiesContainerRef = useRef<HTMLDivElement>(null);

  const groupedArticles = groupArticlesByYear(printMediaData);
  const latestArticles = getLatestArticles(printMediaData);
  const years = Object.keys(groupedArticles)
    .map(Number)
    .sort((a, b) => b - a); // Sort years in descending order

  // Handle ESC key to close modal
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedStory) {
        setSelectedStory(null);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [selectedStory]);

  const scrollStories = (direction: 'left' | 'right') => {
    if (storiesContainerRef.current) {
      const scrollAmount = 300;
      storiesContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-marcellus text-3xl md:text-4xl text-gray-900 mb-4" data-aos="fade-up">
            Print Media
          </h2>

          <p
            className="font-satoshi-regular text-lg text-gray-600 max-w-2xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Featured articles and coverage from newspapers and magazines highlighting our temple&apos;s impact in the
            community
          </p>
        </div>

        {/* Latest Stories Section - Instagram Style */}
        {latestArticles.length > 0 && (
          <div className="mb-16" data-aos="fade-up">
            <h3 className="font-marcellus text-2xl text-gray-900 mb-6">Latest News</h3>
            <div className="relative">
              {/* Left scroll button */}
              {latestArticles.length > 5 && (
                <button
                  onClick={() => scrollStories('left')}
                  className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 hover:bg-gray-50 transition-colors"
                  aria-label="Scroll left"
                >
                  <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
              )}

              {/* Stories Container */}
              <div
                ref={storiesContainerRef}
                className="flex gap-4 overflow-x-auto scrollbar-hide px-8 py-4"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {latestArticles.map((article) => (
                  <div
                    key={article.id}
                    className="flex-shrink-0 cursor-pointer group"
                    onClick={() => setSelectedStory(article.id)}
                  >
                    <div className="flex flex-col items-center">
                      {/* Story Circle */}
                      <div className="relative">
                        <div className="w-20 h-20 rounded-full p-[3px] bg-gradient-to-tr from-gold via-brightGold to-button">
                          <div className="w-full h-full rounded-full p-[3px] bg-white">
                            <img
                              src={`${IMAGE_BASE_PATH}${article.image}`}
                              alt={article.title}
                              className="w-full h-full object-cover rounded-full"
                            />
                          </div>
                        </div>
                      </div>
                      {/* Story Title */}
                      <p className="mt-2 text-xs font-satoshi-regular text-gray-700 text-center max-w-[80px] truncate">
                        {article.source}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right scroll button */}
              {latestArticles.length > 5 && (
                <button
                  onClick={() => scrollStories('right')}
                  className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 hover:bg-gray-50 transition-colors"
                  aria-label="Scroll right"
                >
                  <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Story Modal - Modern Squarespace Style */}
        {selectedStory && (
          <div
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm overflow-y-auto"
            onClick={() => setSelectedStory(null)}
          >
            <div className="min-h-screen flex items-start justify-center p-4 md:p-8">
              <div className="relative w-full max-w-7xl my-8" onClick={(e) => e.stopPropagation()}>
                {/* Close Button */}
                <button
                  onClick={() => setSelectedStory(null)}
                  className="fixed top-6 right-6 text-white/80 hover:text-white transition-all duration-200 z-20 group bg-black/50 backdrop-blur-sm rounded-full p-3"
                  aria-label="Close"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-satoshi-regular hidden md:inline">Press ESC</span>
                    <svg
                      className="w-6 h-6 transition-transform group-hover:rotate-90 duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                </button>

                {printMediaData
                  .filter((article) => article.id === selectedStory)
                  .map((article) => (
                    <div key={article.id} className="bg-white overflow-hidden animate-fadeIn">
                      {/* Full Readable Newspaper Image */}
                      <div className="relative w-full bg-gray-100">
                        <img
                          src={`${IMAGE_BASE_PATH}${article.image}`}
                          alt={article.title}
                          className="w-full h-auto cursor-zoom-in hover:opacity-95 transition-opacity"
                          onClick={(e) => {
                            e.stopPropagation();
                            window.open(`${IMAGE_BASE_PATH}${article.image}`, '_blank');
                          }}
                        />
                        {/* Zoom hint */}
                        <div className="absolute bottom-4 right-4 bg-black/70 text-white text-xs px-3 py-2 rounded-full font-satoshi-regular flex items-center gap-2">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"
                            />
                          </svg>
                          Click to view full size
                        </div>
                      </div>

                      {/* Content */}
                      <div className="px-8 md:px-16 py-10 md:py-14">
                        {/* Meta */}
                        <div className="flex items-center gap-4 text-xs uppercase tracking-wider text-gray-400 mb-6 font-satoshi-medium">
                          <span>{article.source}</span>
                          <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                          <span>{article.date}</span>
                        </div>

                        {/* Title */}
                        <h3 className="font-marcellus text-3xl md:text-4xl text-heading mb-6 leading-tight">
                          {article.title}
                        </h3>

                        {/* Description */}
                        <p className="font-satoshi-regular text-lg text-gray-600 leading-relaxed mb-8 max-w-3xl">
                          {article.description}
                        </p>

                        {/* Read More Link */}
                        {article.readMoreUrl !== '#' && (
                          <a
                            href={article.readMoreUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-heading hover:text-gold transition-colors duration-300 font-satoshi-medium group"
                          >
                            <span className="border-b border-heading group-hover:border-gold transition-colors duration-300">
                              Read Full Article
                            </span>
                            <svg
                              className="w-4 h-4 transition-transform group-hover:translate-x-1 duration-300"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M17 8l4 4m0 0l-4 4m4-4H3"
                              />
                            </svg>
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {/* Articles by Year */}
        {years.map((year) => (
          <div key={year} className="mb-16" data-aos="fade-up">
            <h3 className="font-marcellus text-2xl text-gray-900 mb-8 border-b pb-4">{year}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {groupedArticles[year].map((article, index) => (
                <article
                  key={article.id}
                  className="group cursor-pointer"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  {/* Article Image */}
                  <div className="relative h-64 overflow-hidden mb-6">
                    <img
                      src={`${IMAGE_BASE_PATH}${article.image}`}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                  </div>

                  {/* Article Content */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{article.source}</span>
                      <span>{article.date}</span>
                    </div>

                    <h3 className="font-marcellus text-xl text-gray-900 group-hover:text-gray-700 transition-colors duration-200">
                      {article.title}
                    </h3>

                    <p className="font-satoshi-regular text-gray-600 leading-relaxed">{article.description}</p>

                    <a
                      href={article.readMoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-gray-900 hover:text-gray-600 transition-colors duration-200 font-medium group"
                    >
                      Read More
                      <svg
                        className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}

        {/* Empty State */}
        {years.length === 0 && (
          <div className="text-center py-12">
            <p className="font-satoshi-regular text-gray-600">No articles available at the moment.</p>
          </div>
        )}
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
