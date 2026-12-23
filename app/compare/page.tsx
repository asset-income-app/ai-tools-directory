import type { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer, AdSlot } from '@/components';
import { getComparisons, getCategoryById } from '@/lib/data';
import { absUrl } from '@/lib/site';
import { PRICING_LABELS, PRICING_BADGE } from '@/lib/pricing';

export const metadata: Metadata = {
  title: 'AI Tool Comparisons: Side-by-Side Picks for 2026',
  description:
    'Head-to-head AI tool comparisons — pricing, categories, key features and which option to choose. Compare ChatGPT vs Claude, Midjourney vs DALL-E 3, GitHub Copilot vs Cursor and more.',
  alternates: {
    canonical: '/compare/',
  },
  openGraph: {
    type: 'website',
    title: 'AI Tool Comparisons — AI Tools Directory',
    description:
      'Head-to-head AI tool comparisons: pricing, features and which option to choose.',
    url: absUrl('/compare/'),
  },
};

export default function CompareHubPage() {
  const comparisons = getComparisons();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'AI Tool Comparisons',
        description:
          'Head-to-head comparisons of popular AI tools by pricing, features and use case.',
        url: absUrl('/compare/'),
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: comparisons.length,
          itemListElement: comparisons.map((c, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: `${c.a.name} vs ${c.b.name}`,
            url: absUrl(`/compare/${c.slug}/`),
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
            name: 'Compare',
            item: absUrl('/compare/'),
          },
        ],
      },
    ],
  };

  return (
    <>
      <Header />

      <main className="min-h-screen bg-gray-50">
        <section className="bg-gradient-to-br from-primary-50 to-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="text-5xl mb-4">⚖️</div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                AI Tool Comparisons
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                {`${comparisons.length} head-to-head comparisons to help you choose between popular AI tools. Each page breaks down pricing, category, key features and who each tool is best for.`}
              </p>
              <nav className="mt-6 text-sm text-gray-500">
                <Link href="/" className="hover:text-gray-900">
                  Home
                </Link>
                <span className="mx-2">/</span>
                <span className="text-gray-900 font-medium">Compare</span>
              </nav>
            </div>
          </div>
        </section>

        <AdSlot format="horizontal" wrapperClassName="bg-white py-4" />

        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {comparisons.map((c) => {
                const catA = getCategoryById(c.a.category);
                const catB = getCategoryById(c.b.category);
                return (
                  <Link
                    key={c.slug}
                    href={`/compare/${c.slug}`}
                    className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-100 flex flex-col"
                  >
                    <span className="inline-block self-start px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-primary-50 text-primary-700 uppercase tracking-wide mb-3">
                      Comparison
                    </span>
                    <h2 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 mb-4">
                      {c.a.name} vs {c.b.name}
                    </h2>

                    <div className="space-y-4 flex-grow">
                      <div>
                        <div className="flex items-center flex-wrap gap-2 mb-1">
                          <span className="font-semibold text-gray-900">
                            {c.a.name}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${PRICING_BADGE[c.a.pricing]}`}
                          >
                            {PRICING_LABELS[c.a.pricing]}
                          </span>
                          <span className="text-xs text-gray-500">
                            {catA?.name ?? c.a.category}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 line-clamp-2">
                          {c.a.shortDescription}
                        </p>
                      </div>

                      <div className="border-t border-gray-100 pt-4">
                        <div className="flex items-center flex-wrap gap-2 mb-1">
                          <span className="font-semibold text-gray-900">
                            {c.b.name}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${PRICING_BADGE[c.b.pricing]}`}
                          >
                            {PRICING_LABELS[c.b.pricing]}
                          </span>
                          <span className="text-xs text-gray-500">
                            {catB?.name ?? c.b.category}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 line-clamp-2">
                          {c.b.shortDescription}
                        </p>
                      </div>
                    </div>

                    <span className="mt-4 text-sm font-semibold text-primary-600 group-hover:text-primary-700">
                      Read comparison →
                    </span>
                  </Link>
                );
              })}
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 md:p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                How our comparisons work
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Every comparison is built from our directory listings: the
                  pricing model, category, key features, tags and official
                  website for each tool. We do not rank tools on commission —
                  the goal is to show where they differ so you can decide which
                  one fits your workflow and budget.
                </p>
                <p>
                  Looking for something else? Browse{' '}
                  <Link
                    href="/categories"
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    all categories
                  </Link>
                  , see{' '}
                  <Link
                    href="/free-ai-tools"
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    free AI tools
                  </Link>
                  , or check{' '}
                  <Link
                    href="/trending"
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    featured tools
                  </Link>
                  . Each tool page also lists its closest alternatives.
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
