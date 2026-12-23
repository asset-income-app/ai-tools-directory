import type { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer, ToolCard } from '@/components';
import { getLatestTools, getAllTools } from '@/lib/data';
import { absUrl } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'New AI Tools',
  description:
    'Discover the latest AI tools added to our directory — recently added AI applications across image, video, writing, coding, data and automation.',
  path: '/new/',
});

export default function NewPage() {
  const tools = getLatestTools(20);
  const total = getAllTools().length;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'New AI Tools',
        description: 'Recently added AI tools in our directory.',
        url: absUrl('/new/'),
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
          { '@type': 'ListItem', position: 1, name: 'Home', item: absUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'New Tools', item: absUrl('/new/') },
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
                New AI Tools
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Recently added AI tools to our directory
              </p>
              <nav
                className="mt-6 text-sm text-gray-500"
                aria-label="Breadcrumb"
              >
                <Link href="/" className="hover:text-gray-900">
                  Home
                </Link>
                <span className="mx-2">/</span>
                <span className="text-gray-900 font-medium">New Tools</span>
              </nav>
            </div>
          </div>
        </section>

        {/* Tools Grid */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8">
              <p className="text-gray-600 leading-relaxed">
                {`The ${tools.length} most recently added listings from our directory of ${total} AI tools, ordered by the date they were added. Each listing shows its pricing model, category and key features; open a listing to see alternatives and comparisons. Looking for advice first? Start with our `}
                <Link
                  href="/guides"
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  AI tool guides
                </Link>
                .
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {tools.map((tool) => (
                <div key={tool.id} className="relative">
                  <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-semibold z-10">
                    NEW
                  </div>
                  <ToolCard tool={tool} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
