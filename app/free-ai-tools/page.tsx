import type { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer, ToolCard, AdSlot } from '@/components';
import { getFreeTools, getAllCategories } from '@/lib/data';
import { absUrl } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';
import { PRICING_BADGE, PRICING_LABELS } from '@/lib/pricing';
import { ToolFaq } from '@/lib/tool-content';
import { AITool, CategoryInfo } from '@/types';

export function generateMetadata(): Metadata {
  const freeTools = getFreeTools();
  const freeCount = freeTools.filter((t) => t.pricing === 'free').length;
  const freemiumCount = freeTools.length - freeCount;
  const description = `${freeCount} completely free AI tools and ${freemiumCount} freemium tools with a free plan across image, video, writing, coding and productivity — with links to official sites.`;

  return pageMetadata({
    title: `Free AI Tools: ${freeCount} Free & ${freemiumCount} Freemium Options`,
    description,
    path: '/free-ai-tools/',
  });
}

export default function FreeToolsPage() {
  const freeAndFreemium = getFreeTools();
  const freeTools = freeAndFreemium.filter((t) => t.pricing === 'free');
  const freemiumTools = freeAndFreemium.filter((t) => t.pricing === 'freemium');
  const categories = getAllCategories();

  const freemiumGroups: { category: CategoryInfo; tools: AITool[] }[] = [];
  categories.forEach((category) => {
    const tools = freemiumTools.filter((t) => t.category === category.id);
    if (tools.length > 0) {
      freemiumGroups.push({ category, tools });
    }
  });

  const faqs: ToolFaq[] = [
    {
      q: 'Are these AI tools really free?',
      a: `${freeTools.length} tools listed on this page are completely free to use, and another ${freemiumTools.length} are freemium, meaning they have a free tier with optional paid upgrades. Prices and free-tier rules change often, so always check the official website before you sign up.`,
    },
    {
      q: 'What is the difference between free and freemium?',
      a: 'A free tool can be used without paying for the core product. A freemium tool offers a free plan with usage limits or basic features, and paid plans unlock higher limits or advanced capabilities. Tools listed as "Free Trial" are not included here because they require payment after the trial ends.',
    },
    {
      q: 'Do free AI tools have usage limits?',
      a: 'Sometimes. Completely free tools may limit daily generations, resolution or export options, while freemium tools typically cap usage on the free plan. Every tool page in our directory lists the pricing model and links to the official website so you can confirm the current limits.',
    },
    {
      q: 'How do you choose which free AI tools to list?',
      a: `We include free and freemium tools from across all ${categories.length} categories in our directory, from chatbots and image generators to coding assistants, writing tools and automation platforms. Listings are editorial — we do not accept payment for placement or pricing labels.`,
    },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Free AI Tools',
        description: `${freeTools.length} free and ${freemiumTools.length} freemium AI tools in our directory.`,
        url: absUrl('/free-ai-tools/'),
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: freeAndFreemium.length,
          itemListElement: freeAndFreemium.map((tool, index) => ({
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
            name: 'Free AI Tools',
            item: absUrl('/free-ai-tools/'),
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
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
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <nav
              className="flex items-center flex-wrap gap-x-2 gap-y-1 text-sm"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="text-gray-500 hover:text-gray-900">
                Home
              </Link>
              <span className="text-gray-400">/</span>
              <span className="text-gray-900 font-medium">Free AI Tools</span>
            </nav>
          </div>
        </div>

        <section className="bg-gradient-to-br from-primary-50 to-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="text-5xl mb-4">🆓</div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Free AI Tools
            </h1>
            <p className="text-xl text-gray-600 mb-6">
              {`${freeAndFreemium.length} free and freemium AI tools you can try without a paid plan`}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
              <span className="px-3 py-1 rounded-full bg-green-100 text-green-800 font-medium">
                {freeTools.length} completely free
              </span>
              <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 font-medium">
                {freemiumTools.length} freemium with a free plan
              </span>
            </div>
          </div>
        </section>

        <AdSlot format="horizontal" wrapperClassName="bg-white py-4" />

        <section className="py-10 md:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8">
              <p className="text-gray-600 leading-relaxed">
                {`Looking for AI tools that cost nothing to start? This page collects every tool in our directory that is either completely free or freemium (free tier with optional paid upgrades). Free tools require no payment for the core product; freemium tools let you start free and pay only if you need higher limits or advanced features. Pricing changes often — always confirm current plans on each official website.`}
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Completely free AI tools
            </h2>
            <p className="text-gray-600 mb-6">
              {`${freeTools.length} tools listed as Free in our directory — no paid plan required for the core product.`}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
              {freeTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>

            <AdSlot
              format="horizontal"
              wrapperClassName="bg-white rounded-xl shadow-sm mb-10 py-4"
            />

            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Freemium AI tools with a free plan
            </h2>
            <p className="text-gray-600 mb-6">
              {`${freemiumTools.length} freemium tools, grouped by category. Each one has a free tier you can start on today; paid plans unlock more usage or extra features.`}
            </p>

            {freemiumGroups.map(({ category, tools }) => (
              <div
                key={category.id}
                className="bg-white rounded-xl shadow-sm p-6 mb-6"
              >
                <div className="flex items-center justify-between gap-4 mb-4">
                  <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <span aria-hidden="true">{category.icon}</span>
                    <span>
                      {category.name}{' '}
                      <span className="text-gray-400 font-normal text-base">
                        ({tools.length})
                      </span>
                    </span>
                  </h3>
                  <Link
                    href={`/category/${category.slug}`}
                    className="text-sm font-medium text-primary-600 hover:text-primary-700 whitespace-nowrap"
                  >
                    View category →
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                  {tools.map((tool) => (
                    <Link
                      key={tool.id}
                      href={`/tool/${tool.id}`}
                      className="group flex items-start justify-between gap-3 py-3 border-b border-gray-100"
                    >
                      <div className="min-w-0">
                        <span className="font-medium text-gray-900 group-hover:text-primary-600">
                          {tool.name}
                        </span>
                        <p className="text-sm text-gray-500 line-clamp-1">
                          {tool.shortDescription}
                        </p>
                      </div>
                      <span
                        className={`flex-shrink-0 mt-0.5 px-2 py-0.5 rounded-full text-[11px] font-medium ${PRICING_BADGE.freemium}`}
                      >
                        {PRICING_LABELS.freemium}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 mt-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
              <div className="space-y-5">
                {faqs.map((faq) => (
                  <div key={faq.q}>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {faq.q}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-500 mt-6">
                New to free plans? Read our guide to{' '}
                <Link
                  href="/guides/free-vs-freemium-vs-paid-ai-tools"
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  free, freemium and paid AI tools
                </Link>
                . Also see our{' '}
                <Link
                  href="/compare"
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  head-to-head comparisons
                </Link>{' '}
                and{' '}
                <Link
                  href="/categories"
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  all categories
                </Link>
                .
              </p>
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
