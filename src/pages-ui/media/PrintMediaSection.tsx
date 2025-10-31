'use client';

import React, { useState, useRef, useEffect } from 'react';

// --- TYPE DEFINITION ---
export type PrintMediaArticle = {
  id: number;
  title: string;
  date: string;
  year: number;
  image: string; // Absolute URL from the API or local path
  description: string;
  source: string;
  readMoreUrl: string;
  videoUrl?: string; // Optional video URL
  isLatest: boolean;
};

// Strapi API response types
/*interface StrapiItemAttributes {
  Title: string;
  Description: string;
  ImageURL: string;
  Source: string;
  ReadMoreUrl: string;
  VideoURL?: string;
  createdAt: string;
}

interface StrapiItem {
  id: number;
  attributes: StrapiItemAttributes;
}*/

/*interface StrapiApiResponse {
  data?: {
    attributes?: {
      LinkedStoryItems?: {
        data?: StrapiItem[];
      };
    };
  };
} */

// --- STATIC DATA (Using static images from media folder) ---
const STATIC_ARTICLES: PrintMediaArticle[] = [
  {
    id: 1,
    title: 'Radha Krishna Temple Inaugural Ceremony',
    date: '04 July, 2017',
    year: 2017,
    image: '/images/temple.jpg',
    description:
      'The grand opening ceremony of the Radha Krishna Temple in Dallas, marking a significant milestone for the Hindu community in North Texas.',
    source: 'Temple Inaugural Ceremony',
    readMoreUrl: 'https://www.radhakrishnatemple.net/radha-krishna-temple-inaugural-ceremony',
    isLatest: true,
  },
  {
    id: 2,
    title: 'Grand Navratri and Dussehra Festival at Radha Krishna Temple in Dallas',
    date: '13 October, 2025',
    year: 2025,
    image: '/media/gujarat-samachaar.jpeg',
    description: 'RKT of Dallas organized a grand Garba festival and dussehra',
    source: 'Gujarat Samachaar',
    readMoreUrl: '#',
    isLatest: true,
  },
  {
    id: 3,
    title: 'Grand Navratri and Dussehra Festival at Radha Krishna Temple in Dallas',
    date: '11 October, 2025',
    year: 2025,
    image: '/media/india-abroad-gujarat.jpeg',
    description: 'Grand Navratri and Dussehra festival celebrated at Radha Krishna Temple in Dallas.',
    source: 'India Abroad Gujarat',
    readMoreUrl: '#',
    isLatest: true,
  },
  {
    id: 4,
    title: 'Grand Navratri & Dussehra Celebration',
    date: '07 October, 2025',
    year: 2025,
    image: '/media/sacharachar.png',
    description: 'Dussehra celebration in Dallas - Grand Navratri & Dussehra Celebration at Radha Krishna Temple.',
    source: 'Sacharachar',
    readMoreUrl:
      'https://sacharachar.com/%E0%AA%A1%E0%AA%B2%E0%AA%BE%E0%AA%B8%E0%AA%AE%E0%AA%BE%E0%AA%82-%E0%AA%B0%E0%AA%BE%E0%AA%B5%E0%AA%A3-%E0%AA%A6%E0%AA%B9%E0%AA%A8',
    isLatest: true,
  },
];

// --- API URL ---
/*const API_URL = 'https://prod-strapi.jkyog.org/api/appstorycollections/226?populate=*';*/

// --- HELPER FUNCTIONS ---

/**
 * Converts the nested Strapi API response into a flat array of PrintMediaArticle objects.

const transformStrapiData = (apiData: StrapiApiResponse): PrintMediaArticle[] => {
  const items = apiData?.data?.attributes?.LinkedStoryItems?.data;
  if (!items) {
    return [];
  }

  const currentYear = new Date().getFullYear();

  return items.map((item: StrapiItem, index: number) => {
    // We use 'createdAt' from the API response for the article date.
    const dateString = item.attributes.createdAt.split('T')[0];
    const dateObject = new Date(dateString);
    const year = dateObject.getFullYear();

    return {
      id: item.id,
      title: item.attributes.Title || 'Untitled Article',
      date: dateObject.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      year: year,
      image: item.attributes.ImageURL, // Full absolute URL from the API
      description: item.attributes.Description || '',
      source: item.attributes.Source || item.attributes.Title || 'Untitled Article',
      readMoreUrl: item.attributes.ReadMoreUrl || '#',
      videoUrl: item.attributes.VideoURL, // Optional video URL from API
      // Simple logic to mark as latest: current year or one of the first 5 fetched
      isLatest: year === currentYear || index < 5,
    };
  });
}; */

// Group articles by year (remains unchanged)
const groupArticlesByYear = (articles: PrintMediaArticle[]) => {
  const grouped: Record<number, PrintMediaArticle[]> = {};
  articles.forEach((article) => {
    if (!grouped[article.year]) {
      grouped[article.year] = [];
    }
    grouped[article.year].push(article);
  });
  return grouped;
};

// Get latest articles for stories (remains unchanged)
const getLatestArticles = (articles: PrintMediaArticle[]) => {
  return articles.filter((article) => article.isLatest).slice(0, 10);
};

// --- COMPONENT ---

export default function PrintMediaSection() {
  const [articles, setArticles] = useState<PrintMediaArticle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedStory, setSelectedStory] = useState<number | null>(null);

  const storiesContainerRef = useRef<HTMLDivElement>(null);

  // 1. Data Fetching Effect: Use static articles
  useEffect(() => {
    // Using static articles instead of API fetch
    setArticles(STATIC_ARTICLES);
    setIsLoading(false);

    // Uncomment below to fetch from API:
    // const fetchArticles = async () => {
    //   try {
    //     const response = await fetch(API_URL);
    //     if (!response.ok) {
    //       throw new Error('Failed to fetch print media data');
    //     }
    //     const data = (await response.json()) as StrapiApiResponse;
    //     const apiArticles = transformStrapiData(data);
    //     const combinedArticles = [...STATIC_ARTICLES, ...apiArticles];
    //     setArticles(combinedArticles);
    //   } catch (error) {
    //     console.error('Error fetching story collection data:', error);
    //     setArticles(STATIC_ARTICLES);
    //   } finally {
    //     setIsLoading(false);
    //   }
    // };
    // void fetchArticles();
  }, []);

  // Handle ESC key to close modal (unchanged)
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedStory) {
        setSelectedStory(null);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [selectedStory]);

  const groupedArticles = groupArticlesByYear(articles);
  const latestArticles = getLatestArticles(articles);
  const years = Object.keys(groupedArticles)
    .map(Number)
    .sort((a, b) => b - a);

  // --- UI: LOADING STATE ---
  if (isLoading && articles.length === 0) {
    return (
      <section className="bg-white py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="font-satoshi-regular text-gray-600">Loading print media articles...</p>
        </div>
      </section>
    );
  }

  // --- UI: MAIN CONTENT ---
  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-4">
        {/* Section Header (unchanged) */}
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
              {/* Scroll buttons (omitted for brevity) */}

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
                            {/* Image */}
                            <img
                              src={article.image}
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
            </div>
          </div>
        )}

        {/* Story Modal - Modern Style */}
        {selectedStory && (
          <div
            className="fixed inset-0 z-[70] bg-black/95 backdrop-blur-sm overflow-y-auto"
            onClick={() => setSelectedStory(null)}
          >
            <div className="min-h-screen flex items-start justify-center p-2 sm:p-4 md:p-8">
              <div className="relative w-full max-w-7xl my-2 sm:my-4 md:my-8" onClick={(e) => e.stopPropagation()}>
                {/* Close Button */}
                <button
                  onClick={() => setSelectedStory(null)}
                  className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 bg-black/50 hover:bg-black/70 text-white rounded-full p-1.5 sm:p-2 transition-colors duration-200"
                >
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                {articles
                  .filter((article) => article.id === selectedStory)
                  .map((article) => (
                    <div key={article.id} className="bg-white overflow-hidden animate-fadeIn">
                      {/* Full Readable Newspaper Image */}
                      <div className="relative w-full bg-gray-100">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-full h-auto cursor-zoom-in hover:opacity-95 transition-opacity"
                          onClick={(e) => {
                            e.stopPropagation();
                            window.open(article.image, '_blank');
                          }}
                        />
                        {/* Zoom hint */}
                        <div className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 bg-black/70 text-white text-xs px-2 py-1.5 sm:px-3 sm:py-2 rounded-full font-satoshi-regular flex items-center gap-1 sm:gap-2">
                          <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"
                            />
                          </svg>
                          <span className="hidden sm:inline">Click to view full size</span>
                          <span className="sm:hidden">Tap to zoom</span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="px-4 sm:px-6 md:px-16 py-6 sm:py-8 md:py-14">
                        {/* Meta */}
                        <div className="flex items-center gap-2 sm:gap-4 text-xs uppercase tracking-wider text-gray-400 mb-4 sm:mb-6 font-satoshi-medium">
                          <span>{article.source}</span>
                          <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                          <span>{article.date}</span>
                        </div>

                        {/* Title */}
                        <h3 className="font-marcellus text-xl sm:text-2xl md:text-3xl lg:text-4xl text-heading mb-4 sm:mb-6 leading-tight">
                          {article.title}
                        </h3>

                        {/* Description */}
                        <p className="font-satoshi-regular text-base sm:text-lg text-gray-600 leading-relaxed mb-6 sm:mb-8 max-w-3xl">
                          {article.description}
                        </p>

                        {/* Read More Link or View Image Button */}
                        <div className="flex flex-col sm:flex-row gap-4">
                          {article.readMoreUrl !== '#' ? (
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
                          ) : (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                window.open(article.image, '_blank');
                              }}
                              className="inline-flex items-center gap-2 text-heading hover:text-gold transition-colors duration-300 font-satoshi-medium group"
                            >
                              <span className="border-b border-heading group-hover:border-gold transition-colors duration-300">
                                View Full Image
                              </span>
                              <svg
                                className="w-5 h-5 transition-transform group-hover:scale-110 duration-300"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"
                                />
                              </svg>
                            </button>
                          )}

                          {/* Video Button - Show if videoUrl exists */}
                          {article.videoUrl && (
                            <a
                              href={article.videoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 text-heading hover:text-gold transition-colors duration-300 font-satoshi-medium group"
                            >
                              <span className="border-b border-heading group-hover:border-gold transition-colors duration-300">
                                Click Here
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
                  className="group cursor-pointer flex flex-col h-full"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  {/* Article Image */}
                  <div className="relative h-64 overflow-hidden mb-6">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                  </div>

                  {/* Article Content */}
                  <div className="space-y-4 flex-1 flex flex-col">
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{article.source}</span>
                      <span>{article.date}</span>
                    </div>

                    <h3 className="font-marcellus text-xl text-gray-900 group-hover:text-gray-700 transition-colors duration-200">
                      {article.title}
                    </h3>

                    <p className="font-satoshi-regular text-gray-600 leading-relaxed flex-1">{article.description}</p>

                    <div className="flex flex-col gap-2 mt-auto">
                      {article.readMoreUrl !== '#' ? (
                        <a
                          href={article.readMoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-gray-900 hover:text-gray-600 transition-colors duration-200 font-medium group"
                        >
                          Read Full Article
                          <svg
                            className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </a>
                      ) : (
                        <button
                          onClick={() => setSelectedStory(article.id)}
                          className="inline-flex items-center text-gray-900 hover:text-gray-600 transition-colors duration-200 font-medium group"
                        >
                          View Image
                          <svg
                            className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:scale-110"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"
                            />
                          </svg>
                        </button>
                      )}

                      {/* Video Button - Show if videoUrl exists */}
                      {article.videoUrl && (
                        <a
                          href={article.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-gray-900 hover:text-gray-600 transition-colors duration-200 font-medium group"
                        >
                          Click Here
                          <svg
                            className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1"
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
                </article>
              ))}
            </div>
          </div>
        ))}

        {/* Empty State */}
        {years.length === 0 && !isLoading && (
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
