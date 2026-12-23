import { Header, Footer, CategoryNav } from '@/components';
import { getAllCategories } from '@/lib/data';

export const metadata = {
  title: 'All Categories - AI Tools Directory',
  description: 'Browse all AI tool categories including text generation, image generation, video tools, and more.',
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
                Browse AI tools by category. Find the perfect tool for your specific needs.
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
      </main>

      <Footer />
    </>
  );
}