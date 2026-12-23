import Link from 'next/link';
import { Header, Footer, ToolCard, CategoryNav, AdSlot } from '@/components';
import {
  getFeaturedTools,
  getLatestTools,
  getAllCategories,
  getAllTools,
  getAllTags,
  getComparisons,
  getFreeTools,
  getAllGuides,
} from '@/lib/data';
import { guideReadingTime } from '@/data/guide-types';
import { pageMetadata } from '@/lib/seo';

const TOOL_COUNT = getAllTools().length;
const CATEGORY_COUNT = getAllCategories().length;

export const metadata = pageMetadata({
  title: 'AI Tools Directory - Find the Best AI Tools for Your Needs',
  description: `Discover and compare ${TOOL_COUNT} curated AI tools across ${CATEGORY_COUNT} categories — chatbots, image generation, video, coding, writing and more — plus guides and comparisons.`,
  path: '/',
  useTemplate: false,
});

export default function Home() {
  const featuredTools = getFeaturedTools();
  const latestTools = getLatestTools(8);
  const categories = getAllCategories();
  const totalTools = getAllTools().length;
  const totalTags = getAllTags().length;
  const comparisons = getComparisons();
  const freeToolCount = getFreeTools().length;
  const guides = getAllGuides().slice(0, 6);

  return (
    <>
      <Header />

      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-50 via-white to-purple-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Discover the Best{' '}
                <span className="text-primary-600">AI Tools</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                A hand-curated directory of AI-powered applications for content
                creation, image generation, coding assistance, and more. Compare
                pricing models, key features, and alternatives in one place.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/categories"
                  className="px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                >
                  Browse Categories
                </Link>
                <Link
                  href="/trending"
                  className="px-6 py-3 bg-white text-primary-600 border-2 border-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
                >
                  View Featured
                </Link>
              </div>
              <p className="mt-6 text-sm text-gray-500">
                Independent editorial directory · No paid rankings · Supported by display ads
              </p>
            </div>
          </div>
        </section>

        {/* AdSense - After Hero */}
        <AdSlot format="horizontal" wrapperClassName="bg-gray-50 py-4" />

        {/* Featured Tools */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">
                  Featured AI Tools
                </h2>
                <p className="text-gray-600 mt-2">
                  Editor-picked tools worth trying first
                </p>
              </div>
              <Link
                href="/trending"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                View all →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {featuredTools.slice(0, 8).map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">
                  Browse by Category
                </h2>
                <p className="text-gray-600 mt-2">
                  Find AI tools for your specific needs
                </p>
              </div>
              <Link
                href="/categories"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                View all categories →
              </Link>
            </div>

            <CategoryNav categories={categories} />
          </div>
        </section>

        {/* AdSense - Middle Content */}
        <AdSlot format="horizontal" wrapperClassName="bg-white py-4" />

        {/* Latest Tools */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">
                  New AI Tools
                </h2>
                <p className="text-gray-600 mt-2">
                  Recently added to our directory
                </p>
              </div>
              <Link
                href="/new"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                View all →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {latestTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>
        </section>

        {/* Popular Comparisons */}
        <section className="py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">
                  Popular AI Tool Comparisons
                </h2>
                <p className="text-gray-600 mt-2">
                  Head-to-head breakdowns to help you pick between top tools
                </p>
              </div>
              <Link
                href="/compare"
                className="text-primary-600 hover:text-primary-700 font-medium whitespace-nowrap"
              >
                View all comparisons →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {comparisons.slice(0, 8).map((c) => (
                <Link
                  key={c.slug}
                  href={`/compare/${c.slug}`}
                  className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-5 border border-gray-100 block"
                >
                  <div className="font-bold text-gray-900 group-hover:text-primary-600 mb-1">
                    {c.a.name}{' '}
                    <span className="text-gray-400 font-normal">vs</span>{' '}
                    {c.b.name}
                  </div>
                  <p className="text-sm text-gray-500">
                    Compare pricing, features &amp; best fit →
                  </p>
                </Link>
              ))}
            </div>

            <div className="mt-8 bg-white rounded-xl shadow-sm p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  Looking for free options?
                </h3>
                <p className="text-gray-600 text-sm">
                  {`Browse ${freeToolCount} AI tools that are completely free or freemium with a free plan.`}
                </p>
              </div>
              <Link
                href="/free-ai-tools"
                className="px-5 py-2.5 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors whitespace-nowrap"
              >
                Free AI Tools →
              </Link>
            </div>
          </div>
        </section>

        {/* Guides */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">
                  AI Tool Guides
                </h2>
                <p className="text-gray-600 mt-2">
                  Practical buying advice and workflow tutorials from our editors
                </p>
              </div>
              <Link
                href="/guides"
                className="text-primary-600 hover:text-primary-700 font-medium whitespace-nowrap"
              >
                View all guides →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {guides.map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/guides/${guide.slug}`}
                  className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-100 flex flex-col"
                >
                  <span className="inline-block self-start px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-primary-50 text-primary-700 uppercase tracking-wide mb-3">
                    {guide.topic}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 mb-2 leading-snug">
                    {guide.title}
                  </h3>
                  <p className="text-sm text-gray-600 flex-grow">{guide.excerpt}</p>
                  <span className="mt-4 text-xs text-gray-500">
                    {guideReadingTime(guide)} min read →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-primary-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">{totalTools}</div>
                <div className="text-primary-100">AI Tools Listed</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">{categories.length}</div>
                <div className="text-primary-100">Categories</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">{totalTags}</div>
                <div className="text-primary-100">Topics &amp; Tags</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
