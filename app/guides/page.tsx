import Link from 'next/link';
import { Header, Footer, AdSlot } from '@/components';
import { getAllGuides } from '@/lib/data';
import { guideReadingTime } from '@/data/guide-types';
import { pageMetadata } from '@/lib/seo';
import { absUrl } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'AI Tool Guides: Buying Advice & Tutorials',
  description:
    'Practical guides to choosing and using AI tools: buying frameworks, pricing models, category comparisons and workflow tutorials from our editors.',
  path: '/guides/',
});

export default function GuidesHubPage() {
  const guides = getAllGuides();
  const topics = Array.from(new Set(guides.map((g) => g.topic)));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'AI Tool Guides',
        description:
          'Practical guides to choosing and using AI tools, written and edited by AI Tools Directory.',
        url: absUrl('/guides/'),
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: guides.length,
          itemListElement: guides.map((guide, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: guide.title,
            url: absUrl(`/guides/${guide.slug}/`),
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: absUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: absUrl('/guides/') },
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
            <div className="max-w-3xl mx-auto text-center">
              <nav className="mb-4 text-sm text-gray-500" aria-label="Breadcrumb">
                <Link href="/" className="hover:text-gray-900">
                  Home
                </Link>
                <span className="mx-2">/</span>
                <span className="text-gray-900 font-medium">Guides</span>
              </nav>
              <div className="text-5xl mb-4" aria-hidden="true">
                📖
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                AI Tool Guides
              </h1>
              <p className="text-xl text-gray-600">
                {`${guides.length} practical guides to choosing and using AI tools — buying frameworks, pricing explainers, category comparisons and workflow tutorials, written and edited by our team.`}
              </p>
            </div>
          </div>
        </section>

        <AdSlot format="horizontal" wrapperClassName="bg-white py-4" />

        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-2 mb-8">
              {topics.map((topic) => (
                <span
                  key={topic}
                  className="px-3 py-1 rounded-full bg-white border border-gray-200 text-sm text-gray-600"
                >
                  {topic}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {guides.map((guide, index) => (
                <Link
                  key={guide.slug}
                  href={`/guides/${guide.slug}`}
                  className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-100 flex flex-col"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-primary-50 text-primary-700 uppercase tracking-wide">
                      {guide.topic}
                    </span>
                    {index === 0 && (
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-green-100 text-green-800 uppercase tracking-wide">
                        Start here
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 mb-2 leading-snug">
                    {guide.title}
                  </h2>
                  <p className="text-sm text-gray-600 flex-grow">{guide.excerpt}</p>
                  <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
                    <span>
                      {new Date(guide.datePublished).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                    <span>{guideReadingTime(guide)} min read</span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 mt-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                How these guides are written
              </h2>
              <div className="space-y-3 text-gray-600 leading-relaxed">
                <p>
                  Every guide is written and edited by a human, based on the
                  official websites and documentation of the tools mentioned and
                  on our structured directory data. We do not accept payment
                  for coverage or placement. Prices and plan limits change
                  often, so guides point you to each tool&apos;s official
                  website for the current details.
                </p>
                <p>
                  Read more about our editorial standards on the{' '}
                  <Link
                    href="/guides/how-we-review-ai-tools"
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    How We Review AI Tools
                  </Link>{' '}
                  page. Looking for the directory itself? Browse{' '}
                  <Link
                    href="/categories"
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    all categories
                  </Link>
                  ,{' '}
                  <Link
                    href="/compare"
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    head-to-head comparisons
                  </Link>{' '}
                  or{' '}
                  <Link
                    href="/free-ai-tools"
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    free AI tools
                  </Link>
                  .
                </p>
              </div>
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
