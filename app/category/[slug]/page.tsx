import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header, Footer, ToolCard, AdSlot } from '@/components';
import { getToolsByCategory, getCategoryBySlug, getAllCategories } from '@/lib/data';
import { absUrl } from '@/lib/site';

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const category = getCategoryBySlug(params.slug);

  if (!category) {
    return {
      title: 'Category Not Found',
    };
  }

  return {
    title: `${category.name} AI Tools`,
    description: `${category.description}. Browse ${category.name} AI tools with pricing, features and alternatives.`,
    alternates: {
      canonical: `/category/${category.slug}/`,
    },
    openGraph: {
      type: 'website',
      title: `${category.name} AI Tools — AI Tools Directory`,
      description: category.description,
      url: absUrl(`/category/${category.slug}/`),
    },
  };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = getCategoryBySlug(params.slug);

  if (!category) {
    notFound();
  }

  const tools = getToolsByCategory(category.id);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: `${category.name} AI Tools`,
        description: category.description,
        url: absUrl(`/category/${category.slug}/`),
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: tools.length,
          itemListElement: tools.map((tool, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: tool.name,
            url: absUrl(`/tool/${tool.id}/`),
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: absUrl('/'),
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Categories',
            item: absUrl('/categories/'),
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: category.name,
            item: absUrl(`/category/${category.slug}/`),
          },
        ],
      },
    ],
  };

  return (
    <>
      <Header />

      <main className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-50 to-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="text-5xl mb-4">{category.icon}</div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {category.name} AI Tools
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                {category.description}
              </p>
              <nav className="mt-6 text-sm text-gray-500">
                <Link href="/" className="hover:text-gray-900">
                  Home
                </Link>
                <span className="mx-2">/</span>
                <Link href="/categories" className="hover:text-gray-900">
                  Categories
                </Link>
                <span className="mx-2">/</span>
                <span className="text-gray-900 font-medium">{category.name}</span>
              </nav>
            </div>
          </div>
        </section>

        {/* AdSense - Top */}
        <AdSlot format="horizontal" wrapperClassName="bg-white py-4" />

        {/* Tools Grid */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <p className="text-gray-600">
                Found {tools.length} {tools.length === 1 ? 'tool' : 'tools'} in this category
              </p>
            </div>

            {tools.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  No tools found in this category yet.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {tools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* AdSense - Bottom */}
        <AdSlot format="horizontal" wrapperClassName="bg-white py-4" />
      </main>

      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
