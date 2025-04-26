'use client';
// components/StructuredData.tsx
import React from 'react';

interface StructuredDataProps {
  // Using a more specific type for JSON-LD data
  data: Record<string, unknown>;
}

/**
 * Generic component for injecting JSON-LD structured data
 */
export default function StructuredData({ data }: StructuredDataProps) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
