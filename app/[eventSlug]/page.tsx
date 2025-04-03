// src/app/[eventSlug]/page.tsx
import { Suspense } from 'react';
import LoadingPage from '@/pages-ui/layout/LoadingPage';
import { getEventSlugs } from '@/api/events';
import EventPageClient from '@/modules/events/components/EventPageClient';
import { logEnvironmentInfo } from '@/api/debug';
import fs from 'fs';
import path from 'path';

// Log environment info when this component is loaded
logEnvironmentInfo();

// Define the revalidation time - this is still needed for incremental static regeneration
export const revalidate = 3600; // Revalidate once per hour

// Enhanced getEventData function with better debugging
// Enhanced getEventData function with corrected API URLs
const getEventData = async (slug: string) => {
  console.log(`Starting getEventData for slug: ${slug}`);
  console.log(`Current NODE_ENV: ${process.env.NODE_ENV}`);

  // Try local file first, regardless of environment
  try {
    const filePath = path.join(process.cwd(), 'public', 'data', `${slug}.json`);
    console.log(`Looking for file at: ${filePath}`);

    if (fs.existsSync(filePath)) {
      console.log(`File exists for ${slug}`);
      const fileContent = fs.readFileSync(filePath, 'utf8');

      const data = JSON.parse(fileContent);

      if (data && data.data && data.data.length > 0) {
        console.log(`Found valid event data in file for ${slug}`);
        return data.data[0].attributes;
      }
    } else {
      console.log(`File does not exist for ${slug}`);
    }
  } catch (fileError) {
    console.error(`Error loading from file:`, fileError);
  }

  // If no file or in development, try API
  if (process.env.NODE_ENV === 'development') {
    console.log(`Trying to fetch ${slug} from API in development mode`);
    try {
      // Try multiple API URLs with different formats
      const endpoints = [
        // Original URL from your environment variables
        `${
          process.env.NEXT_PUBLIC_API_URL || 'https://api.jkyog.org/api'
        }/appevents?filters[EventURLSlug][$eq]=${slug}&populate=*`,

        // Try with different URL structure
        `${
          process.env.NEXT_PUBLIC_STRAPI_URL || 'https://prod-strapi.jkyog.org'
        }/api/appevents?filters[EventURLSlug][$eq]=${slug}&populate=*`,

        // Try with simpler query structure
        `${
          process.env.NEXT_PUBLIC_API_URL || 'https://api.jkyog.org/api'
        }/appevents?filters[EventURLSlug]=${slug}&populate=*`,

        // Try with additional path segment
        `/api/appevents?filters[EventURLSlug][$eq]=${slug}&populate=*`,
      ];

      for (const endpoint of endpoints) {
        console.log(`Trying endpoint: ${endpoint}`);
        try {
          const response = await fetch(endpoint);
          console.log(`API response status: ${response.status} for ${endpoint}`);

          if (!response.ok) {
            console.log(`Endpoint ${endpoint} returned ${response.status}, trying next endpoint`);
            continue;
          }

          const data = await response.json();

          if (data && data.data && data.data.length > 0) {
            console.log(`Valid data found in API response from ${endpoint}`);
            return data.data[0].attributes;
          } else {
            console.log(`No valid data in API response from ${endpoint}`);
          }
        } catch (endpointError) {
          console.error(`Error with endpoint ${endpoint}:`, endpointError);
        }
      }

      console.log(`All API endpoints failed, no data found for ${slug}`);
    } catch (error) {
      console.error('Error fetching event data from API:', error);
    }
  }

  console.log(`No data found for ${slug} from any source`);
  return null;
};

// Static paths generation
export async function generateStaticParams() {
  console.log('⚡ generateStaticParams() called');

  try {
    // First try to read from manifest file
    const manifestPath = path.join(process.cwd(), 'public', 'data', 'manifest.json');
    if (fs.existsSync(manifestPath)) {
      const manifestContent = fs.readFileSync(manifestPath, 'utf8');
      const manifest = JSON.parse(manifestContent);
      if (manifest && manifest.events && manifest.events.length > 0) {
        console.log(`Found ${manifest.events.length} events in manifest`);
        return manifest.events.map((event: { slug: string }) => ({
          eventSlug: event.slug,
        }));
      }
    }

    // Fallback to API if manifest doesn't exist or is empty
    console.log('No manifest found, trying API');
    const slugs = await getEventSlugs();
    console.log(`Found ${slugs.length} slugs from API`);
    return slugs.map((slug: string) => ({ eventSlug: slug }));
  } catch (error) {
    console.error('❌ Error in generateStaticParams:', error);

    // Return fallback slugs with clear logging
    console.log('🚨 Using fallback slugs due to error');
    return [{ eventSlug: 'chaitra-navratri' }, { eventSlug: 'akshaya-tritiya' }];
  }
}

// Page component
export default async function Page(props: { params: any }) {
  console.log('⚡ Page component rendering started');
  console.log('📝 Received props:', JSON.stringify(props));

  try {
    // Ensure we have valid params
    if (!props || !props.params) {
      console.error('❌ No params received in Page component');
      return renderErrorState('Invalid page parameters');
    }

    // Get the event slug
    const eventSlug = props.params.eventSlug;
    if (!eventSlug) {
      console.error('❌ No eventSlug found in params');
      return renderErrorState('Missing event slug');
    }

    console.log(`🔍 Processing event with slug: "${eventSlug}"`);

    try {
      console.log(`🔍 Fetching data for event slug: ${eventSlug}`);

      // Record start time for performance measurement
      const startTime = Date.now();

      // Get event data from pre-fetched JSON file
      const eventData = await getEventData(eventSlug);

      // Calculate and log duration
      const duration = Date.now() - startTime;
      console.log(`⏱️ getEventData took ${duration}ms`);

      // Log what we received
      console.log('📦 Event data received:', {
        exists: Boolean(eventData),
        title: eventData?.EventTitle || 'N/A',
        keys: eventData ? Object.keys(eventData).slice(0, 5) : [],
      });

      if (!eventData) {
        console.error('❌ No event data found for slug:', eventSlug);
        return renderNotFoundState(eventSlug);
      }

      console.log(`✅ Successfully retrieved data for event: ${eventData.EventTitle}`);

      // Render the successful state
      return (
        <Suspense fallback={<LoadingPage />}>
          {/* Hidden debug info */}
          <div data-testid="debug-info" style={{ display: 'none' }}>
            Loaded event: {eventData.EventTitle}
            Time: {new Date().toISOString()}
            Environment: {process.env.NODE_ENV}
          </div>
          <EventPageClient eventSlug={eventSlug} eventData={eventData} />
        </Suspense>
      );
    } catch (error) {
      console.error(`❌ Error fetching event data for slug ${eventSlug}:`, error);
      if (error instanceof Error) {
        console.error('Stack trace:', error.stack);
      }

      return renderErrorState(`Error loading event: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  } catch (pageError) {
    console.error('❌ Critical error in page rendering:', pageError);
    if (pageError instanceof Error) {
      console.error('Stack trace:', pageError.stack);
    }

    return renderCriticalErrorState();
  }
}

// Helper function to render the not found state
function renderNotFoundState(eventSlug: string) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
      <h1 className="text-2xl font-bold text-primary mb-4">Event Not Found</h1>
      <p className="text-gray-600 mb-6">We couldn't find any event with the slug: {eventSlug}</p>
      <div className="text-xs text-gray-400 mb-4 max-w-lg">
        Debug Info:{' '}
        {JSON.stringify({
          time: new Date().toISOString(),
          env: process.env.NODE_ENV,
          slug: eventSlug,
        })}
      </div>

      <a href="/" className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark transition">
        Return to Home
      </a>
    </div>
  );
}

// Helper function to render the error state
function renderErrorState(errorMessage: string) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
      <h1 className="text-2xl font-bold text-primary mb-4">Error Loading Event</h1>
      <p className="text-gray-600 mb-6">We encountered a problem while loading this event. Please try again later.</p>
      <div className="text-xs text-gray-400 mb-4 max-w-lg overflow-auto">Error details: {errorMessage}</div>

      <a href="/" className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark transition">
        Return to Home
      </a>
    </div>
  );
}

// Helper function to render the critical error state
function renderCriticalErrorState() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
      <h1 className="text-2xl font-bold text-red-600 mb-4">Something Went Wrong</h1>
      <p className="text-gray-600 mb-6">We encountered an unexpected error. Our team has been notified.</p>

      <a href="/" className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark transition">
        Return to Home
      </a>
    </div>
  );
}
