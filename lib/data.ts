import { AITool, Category, CategoryInfo, Comparison } from '@/types';
import toolsData from '@/data/tools.json';
import categoriesData from '@/data/categories.json';
import comparisonsData from '@/data/comparisons.json';
import { GUIDES } from '@/data/guides';
import { Guide } from '@/data/guide-types';
import { CATEGORY_COPY, CategoryCopy } from '@/data/category-copy';

export function getAllTools(): AITool[] {
  return toolsData as AITool[];
}

export function getToolById(id: string): AITool | undefined {
  const tools = getAllTools();
  return tools.find((tool) => tool.id === id);
}

export function getToolOutboundUrl(
  tool: Pick<AITool, 'url' | 'affiliateUrl'>
): string {
  return tool.affiliateUrl || tool.url;
}

export function getToolOutboundRel(
  tool: Pick<AITool, 'affiliateUrl'>
): string {
  return tool.affiliateUrl
    ? 'sponsored noopener noreferrer'
    : 'noopener noreferrer';
}

export function getToolsByCategory(category: Category): AITool[] {
  const tools = getAllTools();
  return tools.filter((tool) => tool.category === category);
}

export function getFeaturedTools(): AITool[] {
  const tools = getAllTools();
  return tools.filter((tool) => tool.featured);
}

export function getLatestTools(limit: number = 10): AITool[] {
  const tools = [...getAllTools()];
  return tools
    .sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime())
    .slice(0, limit);
}

export function searchTools(query: string): AITool[] {
  const tools = getAllTools();
  const lowercaseQuery = query.toLowerCase();
  return tools.filter(
    (tool) =>
      tool.name.toLowerCase().includes(lowercaseQuery) ||
      tool.description.toLowerCase().includes(lowercaseQuery) ||
      tool.tags.some((tag) => tag.toLowerCase().includes(lowercaseQuery))
  );
}

export function getAllCategories(): CategoryInfo[] {
  return categoriesData as CategoryInfo[];
}

export function getCategoryById(id: Category): CategoryInfo | undefined {
  const categories = getAllCategories();
  return categories.find((cat) => cat.id === id);
}

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  const categories = getAllCategories();
  return categories.find((cat) => cat.slug === slug);
}

export function getAllTags(): string[] {
  const tools = getAllTools();
  const tagsSet = new Set<string>();
  tools.forEach((tool) => {
    tool.tags.forEach((tag) => tagsSet.add(tag));
  });
  return Array.from(tagsSet).sort();
}

export function getToolsByTag(tag: string): AITool[] {
  const tools = getAllTools();
  return tools.filter((tool) => tool.tags.includes(tag));
}

function sharedTagCount(a: AITool, b: AITool): number {
  return a.tags.filter((tag) => b.tags.includes(tag)).length;
}

export function getRelatedTools(tool: AITool, limit: number = 4): AITool[] {
  return getAllTools()
    .filter((t) => t.id !== tool.id)
    .map((t) => ({
      tool: t,
      score: sharedTagCount(tool, t) * 2 + (t.category === tool.category ? 1 : 0),
    }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.tool);
}

export function getAlternatives(tool: AITool, limit: number = 8): AITool[] {
  return getAllTools()
    .filter((t) => t.id !== tool.id)
    .map((t) => ({
      tool: t,
      score:
        sharedTagCount(tool, t) * 2 +
        (t.category === tool.category ? 2 : 0) +
        (t.featured ? 1 : 0),
    }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.tool.name.localeCompare(b.tool.name))
    .slice(0, limit)
    .map((item) => item.tool);
}

export function getFreeTools(): AITool[] {
  return getAllTools().filter(
    (tool) => tool.pricing === 'free' || tool.pricing === 'freemium'
  );
}

interface RawComparison {
  slug: string;
  a: string;
  b: string;
}

export function getComparisons(): Comparison[] {
  const byId = new Map(getAllTools().map((t) => [t.id, t]));
  return (comparisonsData as RawComparison[])
    .map((c) => {
      const a = byId.get(c.a);
      const b = byId.get(c.b);
      if (!a || !b) return null;
      return { slug: c.slug, a, b };
    })
    .filter((c): c is Comparison => c !== null);
}

export function getComparisonBySlug(slug: string): Comparison | undefined {
  return getComparisons().find((c) => c.slug === slug);
}

export function getComparisonsForTool(toolId: string): Comparison[] {
  return getComparisons().filter((c) => c.a.id === toolId || c.b.id === toolId);
}

export function getAllGuides(): Guide[] {
  return GUIDES;
}

export function getGuideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}

export function getGuidesForTool(tool: AITool, limit: number = 3): Guide[] {
  const byTool = GUIDES.filter((guide) => guide.toolIds.includes(tool.id));
  const byCategory = GUIDES.filter(
    (guide) =>
      !guide.toolIds.includes(tool.id) && guide.categoryIds.includes(tool.category)
  );
  return [...byTool, ...byCategory].slice(0, limit);
}

export function getGuidesForCategory(categoryId: string, limit: number = 3): Guide[] {
  const primary = GUIDES.filter((guide) => guide.categoryIds[0] === categoryId);
  const secondary = GUIDES.filter(
    (guide) =>
      guide.categoryIds[0] !== categoryId && guide.categoryIds.includes(categoryId)
  );
  return [...primary, ...secondary].slice(0, limit);
}

export function getCategoryCopy(categoryId: string): CategoryCopy | undefined {
  return CATEGORY_COPY[categoryId];
}
