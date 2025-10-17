import { useState, useEffect } from 'react';

import React from 'react';

import Image from 'next/image';

const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_URL || '';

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
  const [hasContent, setHasContent] = useState(false);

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
    // Set hasContent based on whether we have any processed content
    setHasContent(processed.length > 0);
  }, [eventData, eventSlug]);

  // Determine layout based on content properties
  // If any highlight has an image, use column layout for better image showcase
  // Otherwise use grid layout for text-based highlights
  const hasImages = processedContent.some((item) => item.Image?.data?.attributes?.url);
  const useGridLayout = !hasImages;

  // If there's no content, don't render anything
  if (isClient && !hasContent) {
    return null;
  }

  // Updated skeleton loader with improved styling - only show if we're expecting content
  if (!isClient) {
    return (
      <section className="bg-white py-12 text-center text-darkGray50 sm:py-16" id="highlights">
        <h2 className="mb-6 font-[Marcellus] text-[32px] leading-tight text-primary md:mb-10 md:text-[40px] lg:text-[45px]">
          Special Highlights
        </h2>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Shimmer effect */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="overflow-hidden rounded-lg bg-white p-6 shadow-md">
                <div className="mx-auto mb-4 h-16 w-16 animate-pulse rounded-full bg-gray-200 sm:h-20 sm:w-20"></div>
                <div className="mx-auto mb-3 h-6 w-3/4 animate-pulse rounded bg-gray-200"></div>
                <div className="mx-auto mb-2 h-4 w-full animate-pulse rounded bg-gray-100"></div>
                <div className="mx-auto mb-2 h-4 w-5/6 animate-pulse rounded bg-gray-100"></div>
                <div className="mx-auto h-4 w-4/6 animate-pulse rounded bg-gray-100"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white py-12 text-center text-darkGray50 sm:py-16" id="highlights">
      <h2 className="mb-6 text-center font-[Marcellus] text-[32px] leading-tight text-primary md:mb-12 md:text-[40px] lg:text-[45px]">
        Special Highlights
      </h2>

      {useGridLayout ? (
        // Grid layout for most events
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:grid-cols-2 sm:px-6 md:grid-cols-3">
          {processedContent.map((item, index) => (
            <div
              key={item.id || index}
              className="flex flex-col items-center rounded-lg p-4 text-center transition-shadow duration-300 hover:shadow-lg"
            >
              <div className="relative h-16 w-16 sm:h-20 sm:w-20">
                <Image
                  src={item.Image?.data?.attributes?.url || `${IMAGE_BASE_PATH}/images/default-icon.png`}
                  alt={item.Title}
                  width={80}
                  height={80}
                  className="object-cover"
                  unoptimized
                />
              </div>
              <h3 className="mt-3 text-lg font-semibold text-gold sm:mt-4 sm:text-xl">{item.Title}</h3>
              <div
                className="mt-2 font-sans text-base text-black sm:text-lg"
                dangerouslySetInnerHTML={{ __html: item.formattedHTMLDescription || item.Description || '' }}
              />
            </div>
          ))}
        </div>
      ) : (
        // Column layout for Akshaya Tritiya and special events
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {processedContent.map((item, index) => (
            <div
              key={item.id || index}
              className="mb-8 flex flex-col items-center justify-between border-b border-gold pb-8 sm:mb-12 sm:pb-12 md:flex-row"
            >
              {/* On mobile, always show content first, then image */}
              <div className="mb-6 w-full md:hidden">
                <h3 className="relative mb-4 text-center text-2xl font-bold text-primaryDark sm:text-3xl">
                  <span className="block">{item.Title}</span>
                  <span
                    className="mt-1 block px-2 font-sans text-base font-normal italic text-gray-600 sm:text-lg"
                    dangerouslySetInnerHTML={{ __html: item.formattedHTMLDescription || item.Description || '' }}
                  />
                </h3>
              </div>

              {/* For desktop view, alternate layout */}
              {index % 2 === 0 ? (
                <>
                  {/* Image on the left for even items (desktop only) */}
                  {item.Image?.data?.attributes?.url && (
                    <div className="w-full overflow-hidden rounded-[30px] shadow-md sm:w-4/5 md:w-1/2 md:rounded-[50px]">
                      <div className="relative h-56 w-full transition-all duration-700 ease-out hover:scale-105 sm:h-64 md:h-80">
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
                  <div className="hidden pl-8 md:block md:w-1/2">
                    <h3 className="relative mb-5 border-l-4 border-[#c99b24] pl-4 text-start text-3xl font-bold text-primaryDark">
                      <span className="block transform transition-all duration-300 hover:translate-x-1">
                        {item.Title}
                      </span>
                      <span
                        className="mt-1 block font-sans text-lg font-normal italic text-gray-600"
                        dangerouslySetInnerHTML={{ __html: item.formattedHTMLDescription || item.Description || '' }}
                      />
                    </h3>
                  </div>
                </>
              ) : (
                <>
                  {/* Content on the left for odd items (desktop only) */}
                  <div className="hidden pr-8 md:block md:w-1/2">
                    <h3 className="relative mb-5 border-r-4 border-[#c99b24] pr-4 text-end text-3xl font-bold text-primaryDark">
                      <span className="block transform transition-all duration-300 hover:translate-x-1">
                        {item.Title}
                      </span>
                      <span
                        className="mt-1 block font-sans text-lg font-normal italic text-gray-600"
                        dangerouslySetInnerHTML={{ __html: item.formattedHTMLDescription || item.Description || '' }}
                      />
                    </h3>
                  </div>

                  {/* Image on the right for odd items (desktop only) */}
                  {item.Image?.data?.attributes?.url && (
                    <div className="w-full overflow-hidden rounded-[30px] shadow-md sm:w-4/5 md:w-1/2 md:rounded-[50px]">
                      <div className="relative h-56 w-full transition-all duration-700 ease-out hover:scale-105 sm:h-64 md:h-80">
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
  );
}
