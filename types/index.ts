export interface AITool {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  category: Category;
  tags: string[];
  url: string;
  affiliateUrl?: string;
  pricing: 'free' | 'freemium' | 'paid' | 'free-trial';
  features: string[];
  imageUrl?: string;
  featured?: boolean;
  dateAdded: string;
  lastUpdated: string;
}

export type Category =
  | 'image-generation'
  | 'video-generation'
  | 'audio-generation'
  | 'code-assistant'
  | 'writing-assistant'
  | 'design-tools'
  | 'chatbots'
  | 'research-tools'
  | 'productivity'
  | 'marketing'
  | 'education'
  | 'data-analysis'
  | 'automation'
  | 'other';

export interface CategoryInfo {
  id: Category;
  name: string;
  description: string;
  icon: string;
  slug: string;
}

export interface Comparison {
  slug: string;
  a: AITool;
  b: AITool;
}

export interface SearchFilters {
  category?: Category;
  pricing?: AITool['pricing'];
  tags?: string[];
  query?: string;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}