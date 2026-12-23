import type { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer, CategoryNav, AdSlot } from '@/components';
import { getAllCategories, getAllTools, getAllGuides } from '@/lib/data';
import { absUrl } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'All AI Tool Categories',
  description:
    'Browse every AI tool category — chatbots, image generation, video, audio, coding, writing, design, research, marketing, productivity, data and automation.',
  path: '/categories/',
});

export default function CategoriesPage() {
  const categories = getAllCategories();
  const toolCount = getAllTools().length;
  const guideCount = getAllGuides().length;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'All AI Tool Categories',
        description: `Browse ${toolCount} AI tools across ${categories.length} categories.`,
        url: absUrl('/categories/'),
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: categories.length,
          itemListElement: categories.map((category, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: category.name,
            url: absUrl(`/category/${category.slug}/`),
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: absUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'Categories', item: absUrl('/categories/') },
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
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                All AI Tool Categories
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Browse {categories.length} categories covering {toolCount} AI
                tools. Find the right tool for your specific needs.
              </p>
              <nav
                className="mt-6 text-sm text-gray-500"
                aria-label="Breadcrumb"
              >
                <Link href="/" className="hover:text-gray-900">
                  Home
                </Link>
                <span className="mx-2">/</span>
                <span className="text-gray-900 font-medium">Categories</span>
              </nav>
            </div>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <CategoryNav categories={categories} showAll={true} />
          </div>
        </section>

        <section className="pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 max-w-4xl">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                How to use the directory
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Each category page collects every tool we list for that kind
                  of work, together with a quick buying guide, the criteria we
                  suggest looking for, and answers to common questions. Tools
                  are labelled with a pricing model — Free, Freemium, Paid or
                  Free Trial — so you can see the cost model at a glance before
                  opening a listing.
                </p>
                <p>
                  Not sure where to start? Read our{' '}
                  <Link
                    href="/guides/how-to-choose-ai-tool"
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    7-step framework for choosing an AI tool
                  </Link>
                  , browse the {guideCount} in-depth{' '}
                  <Link
                    href="/guides"
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    AI tool guides
                  </Link>
                  , see{' '}
                  <Link
                    href="/free-ai-tools"
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    free AI tools
                  </Link>{' '}
                  or compare popular picks head to head on our{' '}
                  <Link
                    href="/compare"
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    comparison pages
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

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
