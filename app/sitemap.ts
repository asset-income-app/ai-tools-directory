import { MetadataRoute } from 'next';
import {
  getAllTools,
  getAllCategories,
  getComparisons,
  getAllGuides,
} from '@/lib/data';
import { absUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const tools = getAllTools();
  const categories = getAllCategories();
  const comparisons = getComparisons();
  const guides = getAllGuides();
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

  // Alternatives pages
  const alternativesPages = tools.map((tool) => ({
    url: absUrl(`/alternatives/${tool.id}/`),
    lastModified: new Date(tool.lastUpdated),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  // Comparison pages
  const comparisonPages = comparisons.map((comparison) => ({
    url: absUrl(`/compare/${comparison.slug}/`),
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  // Guide pages
  const guidePages = guides.map((guide) => ({
    url: absUrl(`/guides/${guide.slug}/`),
    lastModified: new Date(guide.dateModified),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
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
      url: absUrl('/guides/'),
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: absUrl('/categories/'),
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: absUrl('/compare/'),
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: absUrl('/free-ai-tools/'),
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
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
      priority: 0.5,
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
    {
      url: absUrl('/terms/'),
      lastModified: now,
      changeFrequency: 'yearly' as const,
      priority: 0.2,
    },
  ];

  return [
    ...staticPages,
    ...guidePages,
    ...categoryPages,
    ...toolPages,
    ...comparisonPages,
    ...alternativesPages,
  ];
}
