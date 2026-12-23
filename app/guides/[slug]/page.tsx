import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header, Footer, ToolCard, AdSlot, RichText } from '@/components';
import {
  getAllGuides,
  getGuideBySlug,
  getToolById,
  getCategoryById,
} from '@/lib/data';
import { GuideBlock, guideReadingTime } from '@/data/guide-types';
import { absUrl, SITE_NAME, SITE_URL } from '@/lib/site';
import { pageMetadata, DEFAULT_OG_IMAGE } from '@/lib/seo';
import { AITool } from '@/types';

interface GuidePageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return getAllGuides().map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const guide = getGuideBySlug(params.slug);

  if (!guide) {
    return { title: 'Guide Not Found' };
  }

  return pageMetadata({
    title: guide.metaTitle,
    description: guide.description,
    path: `/guides/${guide.slug}/`,
    useTemplate: false,
  });
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function renderBlock(block: GuideBlock, key: number) {
  switch (block.type) {
    case 'h2':
      return (
        <h2 key={key} className="text-2xl font-bold text-gray-900 pt-4">
          {block.text}
        </h2>
      );
    case 'h3':
      return (
        <h3 key={key} className="text-xl font-semibold text-gray-900 pt-2">
          {block.text}
        </h3>
      );
    case 'p':
      return (
        <p key={key} className="text-gray-700 leading-relaxed">
          <RichText text={block.text} />
        </p>
      );
    case 'ul':
      return (
        <ul key={key} className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed">
          {block.items.map((item, i) => (
            <li key={i}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol key={key} className="list-decimal pl-6 space-y-2 text-gray-700 leading-relaxed">
          {block.items.map((item, i) => (
            <li key={i}>
              <RichText text={item} />
            </li>
          ))}
        </ol>
      );
    case 'tip':
      return (
        <div
          key={key}
          className="bg-primary-50 border border-primary-100 rounded-xl p-5 my-2"
        >
          <p className="font-semibold text-primary-800 mb-1">{block.title}</p>
          <p className="text-primary-900/80 leading-relaxed">
            <RichText text={block.text} />
          </p>
        </div>
      );
    case 'table':
      return (
        <div
          key={key}
          className="overflow-x-auto bg-white rounded-xl border border-gray-200"
        >
          <table className="w-full text-left text-sm min-w-[560px]">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                {block.headers.map((header) => (
                  <th key={header} className="px-4 py-3 font-semibold">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {block.rows.map((row, i) => (
                <tr key={i} className="align-top">
                  {row.map((cell, j) => (
                    <td
                      key={j}
                      className={`px-4 py-3 ${j === 0 ? 'font-medium text-gray-900' : 'text-gray-600'}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'tools': {
      const tools = block.toolIds
        .map((id) => getToolById(id))
        .filter((t): t is AITool => Boolean(t));
      if (tools.length === 0) return null;
      return (
        <div key={key} className="pt-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{block.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {tools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      );
    }
    case 'cta':
      return (
        <div
          key={key}
          className="bg-primary-600 text-white rounded-xl p-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between"
        >
          <div>
            <p className="font-bold text-lg mb-1">{block.title}</p>
            <p className="text-primary-100 text-sm">{block.text}</p>
          </div>
          <Link
            href={block.href}
            className="inline-flex items-center justify-center px-5 py-2.5 bg-white text-primary-700 rounded-lg font-semibold hover:bg-primary-50 transition-colors whitespace-nowrap"
          >
            {block.label}
          </Link>
        </div>
      );
    default:
      return null;
  }
}

export default function GuidePage({ params }: GuidePageProps) {
  const guide = getGuideBySlug(params.slug);

  if (!guide) {
    notFound();
  }

  const allGuides = getAllGuides();
  const relatedGuides = allGuides
    .filter((g) => g.slug !== guide.slug)
    .map((g) => ({
      guide: g,
      score:
        g.toolIds.filter((id) => guide.toolIds.includes(id)).length * 2 +
        g.categoryIds.filter((id) => guide.categoryIds.includes(id)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item) => item.guide);

  const mentionedTools = guide.toolIds
    .map((id) => getToolById(id))
    .filter((t): t is AITool => Boolean(t));

  const relatedCategories = guide.categoryIds
    .map((id) => getCategoryById(id as AITool['category']))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const readingTime = guideReadingTime(guide);
  const pageUrl = absUrl(`/guides/${guide.slug}/`);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: guide.title,
        description: guide.description,
        image: [DEFAULT_OG_IMAGE.url],
        datePublished: guide.datePublished,
        dateModified: guide.dateModified,
        author: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: `${SITE_URL}/`,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: `${SITE_URL}/`,
          logo: {
            '@type': 'ImageObject',
            url: `${SITE_URL}/icon.svg`,
          },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': pageUrl,
        },
        articleSection: guide.topic,
        inLanguage: 'en',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: absUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: absUrl('/guides/') },
          {
            '@type': 'ListItem',
            position: 3,
            name: guide.title,
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <Header />

      <main className="min-h-screen bg-gray-50">
        {/* Breadcrumb */}
        <div className="bg-white border-b">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <nav
              className="flex items-center flex-wrap gap-x-2 gap-y-1 text-sm"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="text-gray-500 hover:text-gray-900">
                Home
              </Link>
              <span className="text-gray-400">/</span>
              <Link href="/guides" className="text-gray-500 hover:text-gray-900">
                Guides
              </Link>
              <span className="text-gray-400">/</span>
              <span className="text-gray-900 font-medium line-clamp-1">
                {guide.title}
              </span>
            </nav>
          </div>
        </div>

        <article className="py-10 md:py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Article header */}
            <header className="mb-8">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-primary-50 text-primary-700 uppercase tracking-wide mb-4">
                {guide.topic}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                {guide.title}
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-4">
                {guide.excerpt}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500">
                <span>By the {SITE_NAME} editorial team</span>
                <span aria-hidden="true">·</span>
                <time dateTime={guide.datePublished}>
                  Published {formatDate(guide.datePublished)}
                </time>
                <span aria-hidden="true">·</span>
                <span>{readingTime} min read</span>
              </div>
            </header>

            {/* Key takeaways */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 md:p-6 mb-8">
              <h2 className="text-lg font-bold text-gray-900 mb-3">
                Key takeaways
              </h2>
              <ul className="space-y-2">
                {guide.keyTakeaways.map((item) => (
                  <li key={item} className="flex items-start text-gray-700 text-sm leading-relaxed">
                    <span className="text-primary-500 mr-2 font-bold" aria-hidden="true">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <AdSlot
              format="horizontal"
              wrapperClassName="bg-white rounded-xl shadow-sm mb-8 py-4"
            />

            {/* Body */}
            <div className="bg-white rounded-xl shadow-sm p-6 md:p-10 space-y-5">
              <p className="text-lg text-gray-700 leading-relaxed">
                <RichText text={guide.intro} />
              </p>
              {guide.blocks.map((block, index) => renderBlock(block, index))}
            </div>

            {/* Related categories */}
            {relatedCategories.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm p-6 mt-6">
                <h2 className="text-lg font-bold text-gray-900 mb-3">
                  Browse related categories
                </h2>
                <div className="flex flex-wrap gap-2">
                  {relatedCategories.map((category) => (
                    <Link
                      key={category.id}
                      href={`/category/${category.slug}`}
                      className="px-4 py-2 bg-gray-50 hover:bg-primary-50 rounded-lg text-sm font-medium text-gray-800 hover:text-primary-700 border border-gray-200 transition-colors"
                    >
                      <span aria-hidden="true" className="mr-1">
                        {category.icon}
                      </span>
                      {category.name} AI Tools
                    </Link>
                  ))}
                  <Link
                    href="/categories"
                    className="px-4 py-2 bg-primary-600 hover:bg-primary-700 rounded-lg text-sm font-semibold text-white transition-colors"
                  >
                    All categories →
                  </Link>
                </div>
              </div>
            )}

            {/* FAQ */}
            {guide.faqs.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 mt-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-5">
                  {guide.faqs.map((faq) => (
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

            {/* Tools mentioned */}
            {mentionedTools.length > 0 && (
              <div className="mt-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Tools mentioned in this guide
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {mentionedTools.map((tool) => (
                    <ToolCard key={tool.id} tool={tool} />
                  ))}
                </div>
              </div>
            )}

            <AdSlot
              format="horizontal"
              wrapperClassName="bg-white rounded-xl shadow-sm my-8 py-4"
            />

            {/* Related guides */}
            {relatedGuides.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm p-6 md:p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  More guides
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {relatedGuides.map((g) => (
                    <Link
                      key={g.slug}
                      href={`/guides/${g.slug}`}
                      className="group block p-4 rounded-lg border border-gray-200 hover:border-primary-200 hover:bg-primary-50/40 transition-colors"
                    >
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-primary-700">
                        {g.topic}
                      </span>
                      <p className="font-semibold text-gray-900 group-hover:text-primary-600 mt-1 leading-snug">
                        {g.title}
                      </p>
                      <span className="text-xs text-gray-500 mt-2 inline-block">
                        {guideReadingTime(g)} min read →
                      </span>
                    </Link>
                  ))}
                </div>
                <Link
                  href="/guides"
                  className="inline-block mt-4 text-sm font-medium text-primary-600 hover:text-primary-700"
                >
                  View all guides →
                </Link>
              </div>
            )}
          </div>
        </article>
      </main>

      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
