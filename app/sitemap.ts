import { MetadataRoute } from 'next';
import { getAllTools, getAllCategories } from '@/lib/data';
import { absUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const tools = getAllTools();
  const categories = getAllCategories();
  const now = new Date();

  // Tool pages
  const toolPages = tools.map((tool) => ({
    url: absUrl(`/tool/${tool.id}/`),
    lastModified: new Date(tool.lastUpdated),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // Category pages
  const categoryPages = categories.map((category) => ({
    url: absUrl(`/category/${category.slug}/`),
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  // Static pages
  const staticPages = [
    {
      url: absUrl('/'),
      lastModified: now,
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    {
      url: absUrl('/categories/'),
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: absUrl('/trending/'),
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
    {
      url: absUrl('/new/'),
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
    {
      url: absUrl('/about/'),
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.4,
    },
    {
      url: absUrl('/contact/'),
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.3,
    },
    {
      url: absUrl('/submit/'),
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.3,
    },
    {
      url: absUrl('/privacy/'),
      lastModified: now,
      changeFrequency: 'yearly' as const,
      priority: 0.2,
    },
  ];

  return [...staticPages, ...categoryPages, ...toolPages];
}
