/**
 * Helper function to generate donation page URLs with preselected seva
 * @param slug - The event slug (e.g., 'navratri-garba-dallas')
 * @param sevaTitle - The seva title to pre-select (e.g., 'Mukhya Yajman', 'Grand Sponsor', 'Durga Ma Archana')
 * @returns The complete URL with parameters
 * 
 * @example
 * generateSevaDonationUrl('navratri-garba-dallas', 'Mukhya Yajman')
 * // Returns: '/donation-page?slug=navratri-garba-dallas&seva=Mukhya%20Yajman'
 * 
 * generateSevaDonationUrl('chaitra-navratri', 'Grand Sponsor')
 * // Returns: '/donation-page?slug=chaitra-navratri&seva=Grand%20Sponsor'
 */
export const generateSevaDonationUrl = (slug: string, sevaTitle: string): string => {
  const baseUrl = '/donation-page';
  const params = new URLSearchParams({
    slug: slug,
    seva: sevaTitle
  });
  
  return `${baseUrl}?${params.toString()}`;
};

/**
 * Helper function to extract seva parameter from URL
 * @param url - The full URL or just the search params string
 * @returns The seva title or null if not found
 */
export const extractSevaFromUrl = (url: string): string | null => {
  try {
    const urlObj = new URL(url, window.location.origin);
    return urlObj.searchParams.get('seva');
  } catch {
    // If URL parsing fails, try to extract from search params directly
    const searchParams = new URLSearchParams(url);
    return searchParams.get('seva');
  }
};

/**
 * Helper function to check if a seva exists in the event sevas
 * @param sevaTitle - The seva title to check
 * @param eventSevas - Array of available sevas
 * @returns The matching seva object or null
 */
export const findMatchingSeva = (sevaTitle: string, eventSevas: Array<{ id: number; Title: string }>) => {
  return eventSevas.find(seva => 
    seva.Title.toLowerCase().trim() === sevaTitle.toLowerCase().trim()
  );
};
