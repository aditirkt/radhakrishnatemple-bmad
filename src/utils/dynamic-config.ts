import { siteConfig as baseSiteConfig, SPECIAL_PAGES } from './strapi-seo';

// Define the event data interface to replace 'any'
interface EventData {
  EventTitle: string;
  ImageURL?: string;
  BannerURL?: string;
  SeoContent?: {
    PageTitle?: string;
    MetaDescription?: string;
  };
}

/**
 * Get dynamic site configuration based on the current path
 * @param path Current page path (e.g., '/prem-yoga', '/dallas-yoga-fest')
 * @param eventData Optional event data for dynamic pages
 * @returns Customized site configuration for the current page
 */
export function getDynamicSiteConfig(path: string, eventData?: EventData): typeof baseSiteConfig {
  // Start with base config
  const dynamicConfig = { ...baseSiteConfig };
  // Normalize path for matching
  const normalizedPath = path.startsWith('/') ? path.substring(1) : path;

  // Handle specific routes
  switch (normalizedPath) {
    case '':
    case 'home':
      // Home page customizations
      return {
        ...dynamicConfig,
        defaultOgImage: SPECIAL_PAGES.HOME.image || dynamicConfig.defaultOgImage,
        description: SPECIAL_PAGES.HOME.description || dynamicConfig.description,
      };
    case 'prem-yoga':
      // Prem Yoga page customizations
      return {
        ...dynamicConfig,
        name: 'Prem Yoga - Radha Krishna Temple Dallas',
        description: SPECIAL_PAGES.PREM_YOGA.description,
        defaultOgImage: SPECIAL_PAGES.PREM_YOGA.image,
      };
    case 'dallas-yoga-fest':
      // Dallas Yoga Fest page customizations
      return {
        ...dynamicConfig,
        name: 'Dallas Yoga Fest - Radha Krishna Temple Dallas',
        description: SPECIAL_PAGES.DALLAS_YOGA_FEST.description,
        defaultOgImage: SPECIAL_PAGES.DALLAS_YOGA_FEST.image,
      };
    case 'ltp-2025':
      // LTP page customizations
      return {
        ...dynamicConfig,
        name: 'Leaders Training Program - Radha Krishna Temple Dallas',
        description: SPECIAL_PAGES.LTP.description,
        defaultOgImage: SPECIAL_PAGES.LTP.image,
      };
    default:
      // Handle dynamic event pages
      if (eventData) {
        const eventTitle = eventData.SeoContent?.PageTitle || eventData.EventTitle;
        return {
          ...dynamicConfig,
          name: `${eventTitle} - Radha Krishna Temple Dallas`,
          description:
            eventData.SeoContent?.MetaDescription ||
            `Join us for ${eventData.EventTitle} at Radha Krishna Temple Dallas. Experience spiritual growth through collective prayers and activities.`,
          defaultOgImage: eventData.ImageURL || eventData.BannerURL || dynamicConfig.defaultOgImage,
        };
      }
      // Default behavior for other pages
      return dynamicConfig;
  }
}
