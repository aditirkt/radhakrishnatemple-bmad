import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/wp-admin/', '/temp/', '/draft/', '/dev/', '/test/'],
    },
    sitemap: 'https://radhakrishnatemple.net/sitemap.xml',
  };
}
