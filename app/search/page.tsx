import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { Header, Footer } from '@/components';
import { pageMetadata } from '@/lib/seo';
import SearchClient from './SearchClient';

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Search',
    description: 'Search our directory of AI tools by name, feature, or tag.',
    path: '/search/',
  }),
  robots: {
    index: false,
    follow: true,
  },
};

function SearchFallback() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        <section className="bg-gradient-to-br from-primary-50 to-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Search AI Tools
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Use the search box above to find AI tools by name, feature, or
                tag — or browse the directory below.
              </p>
            </div>
          </div>
        </section>
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/categories"
                className="px-5 py-2.5 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
              >
                Browse categories
              </Link>
              <Link
                href="/guides"
                className="px-5 py-2.5 bg-white text-primary-600 border-2 border-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
              >
                AI tool guides
              </Link>
              <Link
                href="/free-ai-tools"
                className="px-5 py-2.5 bg-white text-primary-600 border-2 border-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
              >
                Free AI tools
              </Link>
              <Link
                href="/compare"
                className="px-5 py-2.5 bg-white text-primary-600 border-2 border-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
              >
                Comparisons
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<SearchFallback />}>
      <SearchClient />
    </Suspense>
  );
}
