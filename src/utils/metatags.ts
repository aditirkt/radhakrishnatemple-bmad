type MetadataOptions = {
  title: string;
  description: string;
  slug: string;
  image?: string;
  keywords?: string[];
};

export function getPageMetadata({
  title,
  description,
  slug,
  image = '/images/default-meta.jpg', // fallback image
  keywords = [],
}: MetadataOptions) {
  const siteName = 'Radhakrishna Temple';
  const baseUrl = 'https://radhakrishnatemple.net';
  const url = `${baseUrl}/${slug}`;
  const imageUrl = `${baseUrl}${image}`;

  return {
    title: `${title} | ${siteName}`,
    description,
    keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${title} Banner`,
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  };
}
