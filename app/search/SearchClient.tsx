'use client';

import { Header, Footer, ToolCard } from '@/components';
import { searchTools } from '@/lib/data';
import { useSearchParams } from 'next/navigation';
import { useMemo } from 'react';

export default function SearchClient() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const tag = searchParams.get('tag') || '';

  const searchQuery = tag || query;

  const tools = useMemo(() => {
    if (!searchQuery) return [];
    return searchTools(searchQuery);
  }, [searchQuery]);

  return (
    <>
      <Header />

      <main className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-50 to-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Search Results
              </h1>
              {searchQuery && (
                <p className="text-xl text-gray-600">
                  Results for &ldquo;{searchQuery}&rdquo; ({tools.length} tools found)
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {!searchQuery ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  Enter a search term to find AI tools.
                </p>
              </div>
            ) : tools.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  No tools found for &ldquo;{searchQuery}&rdquo;. Try a different search term.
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
      </main>

      <Footer />
    </>
  );
}
