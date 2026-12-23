import type { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer, ToolCard } from '@/components';
import { getFeaturedTools } from '@/lib/data';
import { absUrl } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Featured AI Tools',
  description:
    'Editor-picked AI tools worth trying first — a shortlist of standout tools across chatbots, image generation, video, coding, and productivity.',
  path: '/trending/',
});

export default function FeaturedPage() {
  const tools = getFeaturedTools();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Featured AI Tools',
        description: 'Editor-picked AI tools worth trying first.',
        url: absUrl('/trending/'),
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
          { '@type': 'ListItem', position: 2, name: 'Featured', item: absUrl('/trending/') },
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
                Featured AI Tools
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Editor-picked tools worth trying first — a shortlist of
                standout AI applications from our directory
              </p>
              <nav
                className="mt-6 text-sm text-gray-500"
                aria-label="Breadcrumb"
              >
                <Link href="/" className="hover:text-gray-900">
                  Home
                </Link>
                <span className="mx-2">/</span>
                <span className="text-gray-900 font-medium">Featured</span>
              </nav>
            </div>
          </div>
        </section>

        {/* Tools Grid */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8">
              <p className="text-gray-600 leading-relaxed">
                {`These ${tools.length} tools are our editors' starting points for the most common AI tasks — chatting and research, image and video generation, coding, writing, voice and productivity. Featured tools are chosen editorially: we do not accept payment for a feature spot. If you are new to AI tools, read our guide to `}
                <Link
                  href="/guides/how-to-choose-ai-tool"
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  how to choose an AI tool
                </Link>{' '}
                first, then use the listings below to compare pricing models.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {tools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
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
