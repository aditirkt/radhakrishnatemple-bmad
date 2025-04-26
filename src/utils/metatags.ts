// utils/metadata.ts
import { Metadata } from 'next';

// Using the correct OpenGraph type as defined in Next.js
type OpenGraphType = 'website' | 'article' | 'profile';

interface GenerateMetadataParams {
  title?: string;
  description?: string;
  image?: string;
  canonical?: string;
  type?: OpenGraphType; // Restricted to match Next.js types
  keywords?: string[];
  author?: string;
}

// Function to generate metadata for App Router pages
export function generateSEOMetadata({
  title,
  description,
  image,
  canonical,
  type = 'website',
  keywords,
  author,
}: GenerateMetadataParams): Metadata {
  return {
    title: title,
    description: description,
    keywords: keywords,
    authors: author ? [{ name: author }] : undefined,
    alternates: {
      canonical: canonical,
    },
    openGraph: {
      title: title,
      description: description,
      url: canonical,
      type: type, // Now correctly typed
      images: image ? [{ url: image }] : undefined, // Next.js expects objects, not strings
    },
    twitter: {
      card: 'summary_large_image',
      title: title,
      description: description,
      images: image ? [image] : undefined,
    },
  };
}
