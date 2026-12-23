import { AITool, Category, CategoryInfo } from '@/types';
import toolsData from '@/data/tools.json';
import categoriesData from '@/data/categories.json';

export function getAllTools(): AITool[] {
  return toolsData as AITool[];
}

export function getToolById(id: string): AITool | undefined {
  const tools = getAllTools();
  return tools.find((tool) => tool.id === id);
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
  const tools = getAllTools();
  return tools
    .sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime())
    .slice(0, limit);
}

export function getTopRatedTools(limit: number = 10): AITool[] {
  const tools = getAllTools();
  return tools
    .filter((tool) => tool.rating)
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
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

export function getRelatedTools(tool: AITool, limit: number = 4): AITool[] {
  const allTools = getAllTools();
  return allTools
    .filter((t) => t.id !== tool.id && t.category === tool.category)
    .slice(0, limit);
}