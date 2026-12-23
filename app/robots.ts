import { MetadataRoute } from 'next';
import { absUrl } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/search/'],
      },
    ],
    sitemap: absUrl('/sitemap.xml'),
  };
}
