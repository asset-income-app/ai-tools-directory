import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header, Footer, ToolCard, AdSlot, RichText } from '@/components';
import {
  getToolsByCategory,
  getCategoryBySlug,
  getAllCategories,
  getCategoryCopy,
  getGuidesForCategory,
} from '@/lib/data';
import { absUrl } from '@/lib/site';
import { pageMetadata, DEFAULT_OG_IMAGE } from '@/lib/seo';
import { guideReadingTime } from '@/data/guide-types';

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

  return pageMetadata({
    title: `${category.name} AI Tools`,
    description: `${category.description}. Browse ${category.name} AI tools with pricing, features and alternatives.`,
    path: `/category/${category.slug}/`,
    image: DEFAULT_OG_IMAGE,
  });
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = getCategoryBySlug(params.slug);

  if (!category) {
    notFound();
  }

  const tools = getToolsByCategory(category.id);
  const copy = getCategoryCopy(category.id);
  const guides = getGuidesForCategory(category.id, 3);

  const graph: Record<string, unknown>[] = [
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
  ];

  if (copy && copy.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: copy.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    });
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': graph,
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
              <nav
                className="mt-6 text-sm text-gray-500"
                aria-label="Breadcrumb"
              >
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

        {/* Editorial guide to the category */}
        {copy && (
          <section className="pb-4">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    A quick guide to {category.name} AI tools
                  </h2>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    <RichText text={copy.intro} />
                  </p>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    What to look for
                  </h3>
                  <ul className="space-y-3">
                    {copy.whatToLookFor.map((item) => (
                      <li key={item.title} className="flex items-start">
                        <svg
                          className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span className="text-gray-700">
                          <strong className="font-semibold text-gray-900">
                            {item.title}:
                          </strong>{' '}
                          {item.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-6">
                  {guides.length > 0 && (
                    <div className="bg-white rounded-xl shadow-sm p-6">
                      <h2 className="text-lg font-bold text-gray-900 mb-3">
                        Related guides
                      </h2>
                      <div className="space-y-3">
                        {guides.map((guide) => (
                          <Link
                            key={guide.slug}
                            href={`/guides/${guide.slug}`}
                            className="block group p-3 rounded-lg border border-gray-200 hover:border-primary-200 hover:bg-primary-50/40 transition-colors"
                          >
                            <p className="font-semibold text-gray-900 group-hover:text-primary-600 text-sm leading-snug">
                              {guide.title}
                            </p>
                            <span className="text-xs text-gray-500 mt-1 inline-block">
                              {guideReadingTime(guide)} min read →
                            </span>
                          </Link>
                        ))}
                      </div>
                      <Link
                        href="/guides"
                        className="inline-block mt-3 text-sm font-medium text-primary-600 hover:text-primary-700"
                      >
                        All guides →
                      </Link>
                    </div>
                  )}

                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-3">
                      More ways to browse
                    </h2>
                    <ul className="space-y-2 text-sm">
                      <li>
                        <Link
                          href="/free-ai-tools"
                          className="text-primary-600 hover:text-primary-700 font-medium"
                        >
                          Free &amp; freemium AI tools →
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/compare"
                          className="text-primary-600 hover:text-primary-700 font-medium"
                        >
                          Head-to-head comparisons →
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/categories"
                          className="text-primary-600 hover:text-primary-700 font-medium"
                        >
                          All {getAllCategories().length} categories →
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Category FAQ */}
              {copy.faqs.length > 0 && (
                <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 mt-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    {category.name} AI tools: Frequently Asked Questions
                  </h2>
                  <div className="space-y-5">
                    {copy.faqs.map((faq) => (
                      <div key={faq.q}>
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                          {faq.q}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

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
