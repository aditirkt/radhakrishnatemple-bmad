import Image from "next/image";
import { useState, useEffect } from "react";

// Interface for the data structure expected by the component
interface HighlightsEventData {
  Content?: ContentItem[];
  HighlightsTitle?: string;
  EventURLSlug?: string;
  [key: string]: any;
}

interface DefaultHighlight {
  id: number;
  Title: string;
  Description: string;
  icon: string;
}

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
  [key: string]: any;
}

// Updated EventData to match the actual data structure
interface EventData {
  Content?: ContentItem[];
  HighlightsTitle?: string;
  EventURLSlug?: string;
  [key: string]: any;
}

export default function HighlightsSection({
  eventData,
  eventSlug,
}: {
  eventData?: EventData; // Use imported type
  eventSlug?: string;
}) {
  // Client-side state for processed content
  const [processedContent, setProcessedContent] = useState<Array<any>>([]);
  const [useDefaultHighlights, setUseDefaultHighlights] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const highlightsData: HighlightsEventData = eventData || {};
  // Default highlights for Ram Navami
  const defaultHighlights: DefaultHighlight[] = [
    {
      icon: process.env.NEXT_PUBLIC_IMAGE_URL + "/images/icon1.png",
      Title: "Ram Leela: Journey to Ayodhya",
      Description:
        "Experience the epic journey of Lord Rama in a grand Ram Leela performance, bringing the Ramayana to life.",
      id: 1,
    },
    {
      icon: process.env.NEXT_PUBLIC_IMAGE_URL + "/images/icon2.png",
      Title: "Cultural Program",
      Description:
        "Immerse yourself in vibrant cultural performances celebrating the glory of Lord Rama.",
      id: 2,
    },
    {
      icon: process.env.NEXT_PUBLIC_IMAGE_URL + "/images/icon3.png",
      Title: "Quiz & Live Characters",
      Description:
        "Engage in an exciting Ramayan-themed quiz and interact with live characters from the epic.",
      id: 3,
    },
    {
      icon: process.env.NEXT_PUBLIC_IMAGE_URL + "/images/icon4.png",
      Title: "Information & Learning",
      Description:
        "Gain insights into the Ramayana with informative sessions and storytelling.",
      id: 4,
    },
    {
      icon: process.env.NEXT_PUBLIC_IMAGE_URL + "/images/icon5.png",
      Title: "Fun Games & Interactive Activities",
      Description:
        "Enjoy fun-filled games and interactive activities for devotees of all ages.",
      id: 5,
    },
    {
      icon: process.env.NEXT_PUBLIC_IMAGE_URL + "/images/icon1.png",
      Title: "Sankshipt Ramayan",
      Description:
        "Listen to a beautiful rendition of the condensed Ramayana, capturing its essence in a short format.",
      id: 6,
    },
  ];

  // Special highlights for Chaitra Navratri
  const chaitraNavratriHighlights: DefaultHighlight[] = [
    {
      icon: process.env.NEXT_PUBLIC_IMAGE_URL + "/images/icon1.png",
      Title: "Navchandi Havan",
      Description:
        "A sacred fire ceremony dedicated to the nine forms of Goddess Durga, invoking her divine blessings.",
      id: 1,
    },
    {
      icon: process.env.NEXT_PUBLIC_IMAGE_URL + "/images/icon2.png",
      Title: "Kanya Pujan",
      Description:
        "Traditional worship of young girls as embodiments of the divine feminine energy.",
      id: 2,
    },
    {
      icon: process.env.NEXT_PUBLIC_IMAGE_URL + "/images/icon3.png",
      Title: "Cultural Performances",
      Description:
        "Vibrant dance and music performances celebrating the divine feminine.",
      id: 3,
    },
    {
      icon: process.env.NEXT_PUBLIC_IMAGE_URL + "/images/icon4.png",
      Title: "Prasad Distribution",
      Description:
        "Sacred food offerings blessed during the ceremonies and shared with all devotees.",
      id: 4,
    },
    {
      icon: process.env.NEXT_PUBLIC_IMAGE_URL + "/images/icon5.png",
      Title: "Spiritual Discourses",
      Description:
        "Enlightening talks on the significance of Navratri and the worship of Divine Mother.",
      id: 5,
    },
    {
      icon: process.env.NEXT_PUBLIC_IMAGE_URL + "/images/icon1.png",
      Title: "Community Celebration",
      Description:
        "A gathering of devotees coming together to celebrate the auspicious festival.",
      id: 6,
    },
  ];

  // Process HTML content on the client side only
  useEffect(() => {
    setIsClient(true);

    const formatDescription = (htmlString: string): string => {
      // Create a temporary div to parse HTML
      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = htmlString;

      // Handle conditional HTML tags if present (e.g., <if condition>content</if>)
      const ifTags = tempDiv.querySelectorAll("if[condition]");
      ifTags.forEach((ifTag) => {
        const condition = ifTag.getAttribute("condition");
        let shouldRender = false;

        try {
          // Safely evaluate the condition
          shouldRender = new Function("return " + condition)();
        } catch (error) {
          console.error("Error evaluating condition:", error);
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

      return tempDiv.textContent || tempDiv.innerText || "";
    };

    // Check if this is Chaitra Navratri event
    if (eventSlug === "chaitra-navratri") {
      setUseDefaultHighlights(true);
      setProcessedContent(chaitraNavratriHighlights);
      return;
    }

    // Try to get highlights from Content array
    const highlightsTab = eventData?.Content?.find(
      (item) =>
        item.__component === "app-event.select-tab" &&
        item.Title === "Highlights"
    );

    const highlightsContent = highlightsTab?.SelectedTabContent || [];

    if (!highlightsContent || highlightsContent.length === 0) {
      setUseDefaultHighlights(true);
      setProcessedContent(defaultHighlights);
    } else {
      setUseDefaultHighlights(false);
      // Process the content with formatted descriptions
      const processed = highlightsContent.map((item) => ({
        ...item,
        formattedDescription: formatDescription(item.Description || ""),
        id: item.id || Math.random().toString(36).substring(7), // Ensure there's always an id
      }));
      setProcessedContent(processed);
    }
  }, [eventData, eventSlug]);

  // Determine if we should use the grid layout or the flex column layout
  const isAkshayaTritiya = eventData?.EventURLSlug === "akshaya-tritiya";
  const useGridLayout = useDefaultHighlights || !isAkshayaTritiya;

  // Use a skeleton loader for server-side rendering to prevent hydration issues
  if (!isClient) {
    return (
      <section
        className="py-16 bg-white text-darkGray50 text-center"
        id="highlights"
      >
        <h2 className="text-4xl font-bold text-gold mb-12">
          Special Highlights
        </h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-gray-200 rounded-full animate-pulse"></div>
              <div className="h-6 bg-gray-200 rounded w-3/4 mt-4 animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded w-full mt-2 animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6 mt-1 animate-pulse"></div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      className="py-16 bg-white text-darkGray50 text-center"
      id="highlights"
    >
      <h2 className="text-4xl font-bold text-gold mb-12">
        {eventData?.HighlightsTitle || "Special Highlights"}
      </h2>

      {useGridLayout ? (
        // Grid layout for default highlights or most events
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {processedContent.map((item, index) => (
            <div
              key={item.id || index}
              className="flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 relative">
                <Image
                  src={
                    "icon" in item
                      ? item.icon
                      : item.Image?.data?.attributes?.url ||
                        process.env.NEXT_PUBLIC_IMAGE_URL +
                          "/images/default-icon.png"
                  }
                  alt={item.Title}
                  width={80}
                  height={80}
                  className="object-cover"
                  unoptimized
                />
              </div>
              <h3 className="text-xl font-semibold text-gold mt-4">
                {item.Title}
              </h3>
              <p className="text-black mt-2 font-sans text-lg">
                {"formattedDescription" in item
                  ? item.formattedDescription
                  : item.Description}
              </p>
            </div>
          ))}
        </div>
      ) : (
        // Column layout for Akshaya Tritiya and special events
        <div className="max-w-6xl mx-auto">
          {processedContent.map((item, index) => (
            <div
              key={item.id || index}
              className="flex flex-col md:flex-row items-center justify-between mb-12 pb-12 border-b border-gold"
            >
              {/* For even indexes (0, 2, 4...), show image first then content */}
              {index % 2 === 0 ? (
                <>
                  {/* Image on the left for even items */}
                  {item.Image?.data?.attributes?.url && (
                    <div className="w-80 md:w-1/2 mt-6 md:mt-0 overflow-hidden rounded-[30px] shadow-md">
                      <div className="relative w-full h-64 md:h-80 transform transition-all duration-700 ease-out hover:scale-105">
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

                  {/* Content on the right for even items */}
                  <div className="md:w-1/2 md:pl-8">
                    <h3 className="text-3xl font-bold text-start text-primaryDark mb-5 relative pl-4 border-l-4 border-[#c99b24]">
                      <span className="block transform transition-all duration-300 hover:translate-x-1">
                        {item.Title}
                      </span>
                      <span className="block text-lg font-normal font-sans text-gray-600 mt-1 italic">
                        {item.formattedDescription || item.Description}
                      </span>
                    </h3>
                  </div>
                </>
              ) : (
                <>
                  {/* Content on the left for odd items */}
                  <div className="md:w-1/2 md:pr-8">
                    <h3 className="text-3xl font-bold text-end text-primaryDark mb-5 relative pr-4 border-r-4 border-[#c99b24]">
                      <span className="block transform transition-all duration-300 hover:translate-x-1">
                        {item.Title}
                      </span>
                      <span className="block text-lg font-normal font-sans text-gray-600 mt-1 italic">
                        {item.formattedDescription || item.Description}
                      </span>
                    </h3>
                  </div>

                  {/* Image on the right for odd items */}
                  {item.Image?.data?.attributes?.url && (
                    <div className="w-80 md:w-1/2 mt-6 md:mt-0 overflow-hidden rounded-[30px] shadow-md">
                      <div className="relative w-full h-64 md:h-80 transform transition-all duration-700 ease-out hover:scale-105">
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
