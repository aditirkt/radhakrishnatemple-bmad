import Head from 'next/head';
import { FC } from 'react';

// Here we can be more flexible with OG types
type ExtendedOGType = 'website' | 'article' | 'event' | 'profile' | 'video' | 'product';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: ExtendedOGType; // More flexible for direct HTML meta tags
  keywords?: string;
  author?: string;
  twitterHandle?: string;
}

const SEO: FC<SEOProps> = ({
  title,
  description,
  canonical,
  ogImage,
  ogType = 'website',
  keywords,
  author,
  twitterHandle,
}) => {
  const siteTitle = title ? `${title} | Site Name` : 'Site Name';

  return (
    <Head>
      <title>{siteTitle}</title>
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}
      {author && <meta name="author" content={author} />}
      {canonical && <link rel="canonical" href={canonical} />}

      {/* Open Graph */}
      <meta property="og:title" content={title || 'Site Name'} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:type" content={ogType} />
      {ogImage && <meta property="og:image" content={ogImage} />}
      {canonical && <meta property="og:url" content={canonical} />}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      {twitterHandle && <meta name="twitter:site" content={twitterHandle} />}
      <meta name="twitter:title" content={title || 'Site Name'} />
      {description && <meta name="twitter:description" content={description} />}
      {ogImage && <meta name="twitter:image" content={ogImage} />}
    </Head>
  );
};

export default SEO;
