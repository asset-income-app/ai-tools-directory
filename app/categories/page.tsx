import type { Metadata } from 'next';
import { Header, Footer, CategoryNav, AdSlot } from '@/components';
import { getAllCategories } from '@/lib/data';

export const metadata: Metadata = {
  title: 'All Categories',
  description:
    'Browse all AI tool categories including chatbots, image generation, video tools, audio, coding assistants, and more.',
  alternates: {
    canonical: '/categories/',
  },
};

export default function CategoriesPage() {
  const categories = getAllCategories();

  return (
    <>
      <Header />

      <main className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-50 to-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                All Categories
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Browse {categories.length} categories of AI tools. Find the
                perfect tool for your specific needs.
              </p>
            </div>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <CategoryNav categories={categories} showAll={true} />
          </div>
        </section>

        <AdSlot format="horizontal" wrapperClassName="bg-white py-4" />
      </main>

      <Footer />
    </>
  );
}
