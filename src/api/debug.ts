// lib/api/debug.ts
/**
 * Helper module for debugging API issues between environments
 */

/**
 * Function to test API connectivity with detailed logging
 */
export const testApiConnection = async (url: string): Promise<boolean> => {
  console.log(`[DEBUG] Testing API connection to: ${url}`);
  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-Debug-Source": "api-test",
      },
    });

    console.log(
      `[DEBUG] API response status: ${response.status} ${response.statusText}`
    );

    // Log headers
    console.log("[DEBUG] Response headers:");
    for (const [key, value] of response.headers.entries()) {
      console.log(`[DEBUG] ${key}: ${value}`);
    }

    // Try to log response body
    try {
      const text = await response.text();
      console.log(
        `[DEBUG] Response body (first 200 chars): ${text.substring(0, 200)}`
      );
    } catch (e) {
      console.error("[DEBUG] Failed to read response body:", e);
    }

    return response.ok;
  } catch (error) {
    console.error("[DEBUG] API connection test failed:", error);

    // Log error details
    if (error instanceof Error) {
      console.error("[DEBUG] Error name:", error.name);
      console.error("[DEBUG] Error message:", error.message);
      console.error("[DEBUG] Error stack:", error.stack);

      // Additional checks for specific error types
      if (error.name === "TypeError" && error.message.includes("fetch")) {
        console.error("[DEBUG] This appears to be a fetch-related error");

        if (error.message.includes("network")) {
          console.error(
            "[DEBUG] This appears to be a network connectivity issue"
          );
        }

        if (error.message.includes("CORS")) {
          console.error("[DEBUG] This appears to be a CORS issue");
        }
      }
    }

    return false;
  }
};

/**
 * Compare two URLs to detect differences
 */
export const compareUrls = (url1: string, url2: string): void => {
  console.log("[DEBUG] Comparing URLs:");
  console.log(`[DEBUG] URL1: ${url1}`);
  console.log(`[DEBUG] URL2: ${url2}`);

  try {
    const parsedUrl1 = new URL(url1);
    const parsedUrl2 = new URL(url2);

    console.log("[DEBUG] Hostname comparison:");
    console.log(`[DEBUG] Hostname1: ${parsedUrl1.hostname}`);
    console.log(`[DEBUG] Hostname2: ${parsedUrl2.hostname}`);
    console.log(
      `[DEBUG] Hostnames match: ${parsedUrl1.hostname === parsedUrl2.hostname}`
    );

    console.log("[DEBUG] Path comparison:");
    console.log(`[DEBUG] Path1: ${parsedUrl1.pathname}`);
    console.log(`[DEBUG] Path2: ${parsedUrl2.pathname}`);
    console.log(
      `[DEBUG] Paths match: ${parsedUrl1.pathname === parsedUrl2.pathname}`
    );

    console.log("[DEBUG] Query parameters:");
    console.log(`[DEBUG] Search1: ${parsedUrl1.search}`);
    console.log(`[DEBUG] Search2: ${parsedUrl2.search}`);
  } catch (error) {
    console.error("[DEBUG] Error comparing URLs:", error);
  }
};

/**
 * Log environment information
 */
export const logEnvironmentInfo = (): void => {
  console.log("[DEBUG] Environment Information:");
  console.log(`[DEBUG] Node Environment: ${process.env.NODE_ENV}`);
  console.log(
    `[DEBUG] Runtime: ${
      typeof window === "undefined" ? "Server-Side" : "Client-Side"
    }`
  );

  // Log relevant environment variables (without exposing secrets)
  console.log("[DEBUG] Environment Variables:");

  const safeEnvVars = [
    "NEXT_PUBLIC_STRAPI_URL",
    "VERCEL",
    "VERCEL_ENV",
    "VERCEL_URL",
    "VERCEL_REGION",
    "NODE_VERSION",
  ];

  for (const key of safeEnvVars) {
    console.log(`[DEBUG] ${key}: ${process.env[key] || "not set"}`);
  }
};

export const testAllEndpoints = async (): Promise<void> => {
  console.log("[DEBUG] Testing all API endpoints");

  const endpoints = [
    {
      name: "API URL",
      url: process.env.NEXT_PUBLIC_API_URL || "https://api.jkyog.org/api",
      healthPath: "/health",
    },
    {
      name: "STRAPI URL",
      url:
        process.env.NEXT_PUBLIC_STRAPI_URL || "https://prod-strapi.jkyog.org",
      healthPath: "/api/health",
    },
  ];

  for (const endpoint of endpoints) {
    console.log(`[DEBUG] Testing ${endpoint.name}: ${endpoint.url}`);
    try {
      const healthUrl = `${endpoint.url}${endpoint.healthPath}`;
      console.log(`[DEBUG] Health check URL: ${healthUrl}`);

      const connected = await testApiConnection(healthUrl);
      console.log(
        `[DEBUG] ${endpoint.name} connection status: ${
          connected ? "SUCCESS" : "FAILED"
        }`
      );

      // Try a basic event endpoint as well
      if (connected) {
        const eventTestUrl = `${endpoint.url}/appevents?filters[EventURLSlug][$eq]=chaitra-navratri&populate=*`;
        console.log(`[DEBUG] Testing events endpoint: ${eventTestUrl}`);
        const eventsConnected = await testApiConnection(eventTestUrl);
        console.log(
          `[DEBUG] Events endpoint status: ${
            eventsConnected ? "SUCCESS" : "FAILED"
          }`
        );
      }
    } catch (error) {
      console.error(`[DEBUG] Error testing ${endpoint.name}:`, error);
    }
  }

  // Test accessibility of both domains without specific paths
  console.log("[DEBUG] Testing basic domain connectivity");

  for (const endpoint of endpoints) {
    try {
      const domainUrl = new URL(endpoint.url).origin;
      console.log(`[DEBUG] Testing domain: ${domainUrl}`);
      const domainConnected = await testApiConnection(domainUrl);
      console.log(
        `[DEBUG] Domain connectivity: ${domainConnected ? "SUCCESS" : "FAILED"}`
      );
    } catch (error) {
      console.error(`[DEBUG] Error testing domain:`, error);
    }
  }
};
