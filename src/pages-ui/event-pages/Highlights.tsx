import { useState, useEffect } from 'react';
import React from 'react';
import Image from 'next/image';
import MothersDaySpecial from './MothersDay';

// Interface for the data structure expected by the component
interface ContentItem {
  __component: string;
  Title: string;
  SelectedTabContent?: Array<{
    id: string;
    Title: string;
    Description: string;
    Image?: {
      data?: {
        attributes?: {
          url?: string;
        };
      };
    };
  }>;
  // Replace any with unknown for better type safety
  [key: string]: unknown;
}

// Updated EventData to match the actual data structure
interface EventData {
  Content?: ContentItem[];
  HighlightsTitle?: string;
  EventURLSlug?: string;
  // Replace any with unknown for better type safety
  [key: string]: unknown;
}

// Interface for the processed content items
interface ProcessedContentItem {
  id: string;
  Title: string;
  Description?: string;
  formattedDescription?: string;
  formattedHTMLDescription?: string; // New property to store HTML content
  Image?: {
    data?: {
      attributes?: {
        url?: string;
      };
    };
  };
  [key: string]: unknown;
}

export default function HighlightsSection({ eventData, eventSlug }: { eventData?: EventData; eventSlug?: string }) {
  // Client-side state for processed content with proper typing
  const [processedContent, setProcessedContent] = useState<ProcessedContentItem[]>([]);
  const [isClient, setIsClient] = useState(false);

  // Process HTML content on the client side only
  useEffect(() => {
    setIsClient(true);

    const formatDescription = (htmlString: string): { text: string; html: string } => {
      // Create a temporary div to parse HTML
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = htmlString;

      // Handle conditional HTML tags if present (e.g., <if condition>content</if>)
      const ifTags = tempDiv.querySelectorAll('if[condition]');
      ifTags.forEach((ifTag) => {
        const condition = ifTag.getAttribute('condition');
        let shouldRender = false;

        // Instead of using new Function(), implement a simple condition parser
        if (condition) {
          // Safe evaluation of basic conditions
          // This is a simplified approach - expand based on your specific needs
          if (condition === 'true') {
            shouldRender = true;
          } else if (condition === 'false') {
            shouldRender = false;
          } else if (condition.includes('==')) {
            const [left, right] = condition.split('==').map((part) => part.trim());
            shouldRender = left === right;
          } else if (condition.includes('!=')) {
            const [left, right] = condition.split('!=').map((part) => part.trim());
            shouldRender = left !== right;
          } else {
            // Log unsupported condition for debugging
            console.warn('Unsupported condition format:', condition);
          }
        }

        if (!shouldRender) {
          // Remove the tag if condition is false
          ifTag.parentNode?.removeChild(ifTag);
        } else {
          // Replace the tag with its contents if condition is true
          const fragment = document.createDocumentFragment();
          while (ifTag.firstChild) {
            fragment.appendChild(ifTag.firstChild);
          }
          ifTag.parentNode?.replaceChild(fragment, ifTag);
        }
      });

      // Return both plain text and HTML content
      return {
        text: tempDiv.textContent || tempDiv.innerText || '',
        html: tempDiv.innerHTML,
      };
    };

    // Try to get highlights from Content array
    const highlightsTab = eventData?.Content?.find(
      (item) => item.__component === 'app-event.select-tab' && item.Title === 'Highlights',
    );

    const highlightsContent = highlightsTab?.SelectedTabContent || [];

    // Process the content with formatted descriptions
    const processed = highlightsContent.map((item) => {
      const formattedContent = formatDescription(item.Description || '');
      return {
        ...item,
        formattedDescription: formattedContent.text,
        formattedHTMLDescription: formattedContent.html, // Store HTML content
        id: item.id || Math.random().toString(36).substring(7), // Ensure there's always an id
      };
    });

    setProcessedContent(processed);
  }, [eventData, eventSlug]);

  // Determine layout based on content properties
  // If any highlight has an image, use column layout for better image showcase
  // Otherwise use grid layout for text-based highlights
  const hasImages = processedContent.some((item) => item.Image?.data?.attributes?.url);
  const useGridLayout = !hasImages;

  // Use a skeleton loader for server-side rendering to prevent hydration issues
  if (!isClient) {
    return (
      <>
        <section className="py-12 sm:py-16 bg-white text-darkGray50 text-center" id="highlights">
          <h2 className="font-[Marcellus] text-[32px] md:text-[40px] lg:text-[45px] leading-tight">
            Special Highlights
          </h2>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="flex flex-col items-center text-center p-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-200 rounded-full animate-pulse"></div>
                <div className="h-5 sm:h-6 bg-gray-200 rounded w-3/4 mt-3 sm:mt-4 animate-pulse"></div>
                <div className="h-3 sm:h-4 bg-gray-200 rounded w-full mt-2 animate-pulse"></div>
                <div className="h-3 sm:h-4 bg-gray-200 rounded w-5/6 mt-1 animate-pulse"></div>
              </div>
            ))}
          </div>
        </section>
        {/* Skeleton for Mother's Day Special - will only show when appropriate */}
        <div className="py-12 bg-pink-50">
          <div className="h-8 bg-gray-200 rounded w-1/2 mx-auto animate-pulse"></div>
        </div>
      </>
    );
  }

  // If there's no content, don't render the highlights section, but still check for Mother's Day
  if (processedContent.length === 0) {
    return <MothersDaySpecial eventSlug={eventSlug} />;
  }

  return (
    <>
      <section className="py-12 sm:py-16 bg-white text-darkGray50 text-center" id="highlights">
        <h2 className="mb-6 md:mb-12 text-center font-[Marcellus] text-[32px] md:text-[40px] lg:text-[45px] leading-tight text-primary">
          Special Highlights
        </h2>

        {useGridLayout ? (
          // Grid layout for most events
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {processedContent.map((item, index) => (
              <div
                key={item.id || index}
                className="flex flex-col items-center text-center p-4 hover:shadow-lg rounded-lg transition-shadow duration-300"
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 relative">
                  <Image
                    src={
                      item.Image?.data?.attributes?.url ||
                      process.env.NEXT_PUBLIC_IMAGE_URL + '/images/default-icon.png'
                    }
                    alt={item.Title}
                    width={80}
                    height={80}
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gold mt-3 sm:mt-4">{item.Title}</h3>
                <div
                  className="text-black mt-2 font-sans text-base sm:text-lg"
                  dangerouslySetInnerHTML={{ __html: item.formattedHTMLDescription || item.Description || '' }}
                />
              </div>
            ))}
          </div>
        ) : (
          // Column layout for Akshaya Tritiya and special events
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            {processedContent.map((item, index) => (
              <div
                key={item.id || index}
                className="flex flex-col md:flex-row items-center justify-between mb-8 sm:mb-12 pb-8 sm:pb-12 border-b border-gold"
              >
                {/* On mobile, always show content first, then image */}
                <div className="w-full md:hidden mb-6">
                  <h3 className="text-2xl sm:text-3xl font-bold text-center text-primaryDark mb-4 relative">
                    <span className="block">{item.Title}</span>
                    <span
                      className="block text-base sm:text-lg font-normal font-sans text-gray-600 mt-1 italic px-2"
                      dangerouslySetInnerHTML={{ __html: item.formattedHTMLDescription || item.Description || '' }}
                    />
                  </h3>
                </div>

                {/* For desktop view, alternate layout */}
                {index % 2 === 0 ? (
                  <>
                    {/* Image on the left for even items (desktop only) */}
                    {item.Image?.data?.attributes?.url && (
                      <div className="w-full sm:w-4/5 md:w-1/2 overflow-hidden rounded-[30px] md:rounded-[50px] shadow-md">
                        <div className="relative w-full h-56 sm:h-64 md:h-80 transform transition-all duration-700 ease-out hover:scale-105">
                          <Image
                            src={item.Image.data.attributes.url}
                            alt={item.Title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                            unoptimized={true}
                          />
                        </div>
                      </div>
                    )}

                    {/* Content on the right for even items (desktop only) */}
                    <div className="hidden md:block md:w-1/2 md:pl-8">
                      <h3 className="text-3xl font-bold text-start text-primaryDark mb-5 relative pl-4 border-l-4 border-[#c99b24]">
                        <span className="block transform transition-all duration-300 hover:translate-x-1">
                          {item.Title}
                        </span>
                        <span
                          className="block text-lg font-normal font-sans text-gray-600 mt-1 italic"
                          dangerouslySetInnerHTML={{ __html: item.formattedHTMLDescription || item.Description || '' }}
                        />
                      </h3>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Content on the left for odd items (desktop only) */}
                    <div className="hidden md:block md:w-1/2 md:pr-8">
                      <h3 className="text-3xl font-bold text-end text-primaryDark mb-5 relative pr-4 border-r-4 border-[#c99b24]">
                        <span className="block transform transition-all duration-300 hover:translate-x-1">
                          {item.Title}
                        </span>
                        <span
                          className="block text-lg font-normal font-sans text-gray-600 mt-1 italic"
                          dangerouslySetInnerHTML={{ __html: item.formattedHTMLDescription || item.Description || '' }}
                        />
                      </h3>
                    </div>

                    {/* Image on the right for odd items (desktop only) */}
                    {item.Image?.data?.attributes?.url && (
                      <div className="w-full sm:w-4/5 md:w-1/2 overflow-hidden rounded-[30px] md:rounded-[50px] shadow-md">
                        <div className="relative w-full h-56 sm:h-64 md:h-80 transform transition-all duration-700 ease-out hover:scale-105">
                          <Image
                            src={item.Image.data.attributes.url}
                            alt={item.Title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                            unoptimized={true}
                          />
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Add the Mother's Day Special section - it will only render when appropriate */}
      {eventSlug === 'mothers-day' && <MothersDaySpecial eventSlug={eventSlug} />}
    </>
  );
}
