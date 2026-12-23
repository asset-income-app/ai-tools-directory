import Link from 'next/link';
import Image from 'next/image';
import { AITool } from '@/types';

interface ToolCardProps {
  tool: AITool;
}

export default function ToolCard({ tool }: ToolCardProps) {
  const pricingColors = {
    free: 'bg-green-100 text-green-800',
    freemium: 'bg-blue-100 text-blue-800',
    paid: 'bg-purple-100 text-purple-800',
    'free-trial': 'bg-yellow-100 text-yellow-800',
  };

  const pricingLabels = {
    free: 'Free',
    freemium: 'Freemium',
    paid: 'Paid',
    'free-trial': 'Free Trial',
  };

  return (
    <Link href={`/tool/${tool.id}`}>
      <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-200 overflow-hidden h-full flex flex-col">
        {/* Image */}
        {tool.imageUrl && (
          <div className="relative h-48 w-full bg-gray-100">
            <Image
              src={tool.imageUrl}
              alt={tool.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            {tool.featured && (
              <div className="absolute top-2 left-2 bg-yellow-400 text-yellow-900 px-2 py-1 rounded-md text-xs font-semibold">
                Featured
              </div>
            )}
          </div>
        )}

        {/* Content */}
        <div className="p-5 flex flex-col flex-grow">
          {/* Header */}
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
              {tool.name}
            </h3>
            {tool.rating && (
              <div className="flex items-center space-x-1 text-sm">
                <span className="text-yellow-500">★</span>
                <span className="text-gray-600">{tool.rating}</span>
              </div>
            )}
          </div>

          {/* Category */}
          <div className="mb-2">
            <span className="text-xs text-gray-500 uppercase tracking-wide">
              {tool.category.replace('-', ' ')}
            </span>
          </div>

          {/* Description */}
          <p className="text-sm text-gray-600 line-clamp-2 mb-3 flex-grow">
            {tool.shortDescription}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {tool.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                pricingColors[tool.pricing]
              }`}
            >
              {pricingLabels[tool.pricing]}
            </span>
            <span className="text-primary-600 text-sm font-medium hover:text-primary-700">
              Learn more →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}