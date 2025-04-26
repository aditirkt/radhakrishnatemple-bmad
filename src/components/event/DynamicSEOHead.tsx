'use client';

import React from 'react';

import Head from 'next/head';

import { generateEventSchema, generateFAQSchema, processStrapiMetaData } from '@/utils/strapi-seo';
import { getDynamicSiteConfig } from '@/utils/dynamic-config';

// Define proper types for eventData and FAQ items
interface FAQItem {
  Question: string;
  Answer: string;
}

interface EventData {
  EventTitle: string;
  ImageURL?: string;
  BannerURL?: string;
  WebsiteURL?: string;
  FAQ?: FAQItem[];
  SeoContent?: {
    PageTitle?: string;
    MetaDescription?: string;
  };
  [key: string]: unknown; // For other potential properties
}

interface DynamicSeoHeadProps {
  eventData: EventData | null;
  eventSlug: string;
}

export default function DynamicSeoHead({ eventData, eventSlug }: DynamicSeoHeadProps) {
  // Get dynamic site config based on current route and event data
  // Convert null to undefined to match the expected parameter type
  const dynamicConfig = getDynamicSiteConfig(`/${eventSlug}`, eventData || undefined);

  // Process event data into our SEO format
  const seoProps = eventData ? processStrapiMetaData(eventData) : null;

  // Generate structured data
  const eventSchema = seoProps ? generateEventSchema(seoProps) : null;
  const faqSchema = eventData?.FAQ?.length
    ? generateFAQSchema(
        eventData.FAQ.map((faq: FAQItem) => ({
          question: faq.Question,
          answer: faq.Answer,
        })),
      )
    : null;

  // Format title for meta tags
  const pageTitle = eventData
    ? eventData.SeoContent?.PageTitle || `${eventData.EventTitle} | ${dynamicConfig.name}`
    : `Event Not Found | ${dynamicConfig.name}`;

  // Format description for meta tags
  const description = eventData
    ? eventData.SeoContent?.MetaDescription || seoProps?.description || dynamicConfig.description
    : `We couldn't find any event with the slug: ${eventSlug}. Please check our other events at ${dynamicConfig.name}.`;

  // Get image URL for Open Graph
  const imageUrl = eventData
    ? eventData.ImageURL || eventData.BannerURL || `${dynamicConfig.url}${dynamicConfig.defaultOgImage}`
    : `${dynamicConfig.url}${dynamicConfig.defaultOgImage}`;

  // Get canonical URL
  const canonicalUrl = eventData
    ? eventData.WebsiteURL || `${dynamicConfig.url}/${eventSlug}`
    : `${dynamicConfig.url}/${eventSlug}`;

  return (
    <Head>
      {/* Basic Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="description" content={description} />

      {/* Open Graph Tags */}
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:site_name" content={dynamicConfig.name} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {/* Canonical URL */}
      <link rel="canonical" href={canonicalUrl} />

      {/* Structured Data / Schema.org */}
      {eventSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }} />
      )}
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}
    </Head>
  );
}
