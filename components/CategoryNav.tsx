import Link from 'next/link';
import { CategoryInfo } from '@/types';

interface CategoryNavProps {
  categories: CategoryInfo[];
  showAll?: boolean;
}

export default function CategoryNav({ categories, showAll = false }: CategoryNavProps) {
  const displayCategories = showAll ? categories : categories.slice(0, 8);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {displayCategories.map((category) => (
        <Link
          key={category.id}
          href={`/category/${category.slug}`}
          className="bg-white rounded-lg p-4 border border-gray-200 hover:border-primary-300 hover:shadow-md transition-all group"
        >
          <div className="text-3xl mb-2">{category.icon}</div>
          <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 mb-1">
            {category.name}
          </h3>
          <p className="text-xs text-gray-600 line-clamp-2">
            {category.description}
          </p>
        </Link>
      ))}
    </div>
  );
}