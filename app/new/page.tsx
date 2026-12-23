import type { Metadata } from 'next';
import { Header, Footer, ToolCard } from '@/components';
import { getLatestTools } from '@/lib/data';

export const metadata: Metadata = {
  title: 'New AI Tools',
  description:
    'Discover the latest AI tools added to our directory. Stay updated with the newest AI applications.',
  alternates: {
    canonical: '/new/',
  },
};

export default function NewPage() {
  const tools = getLatestTools(20);

  return (
    <>
      <Header />

      <main className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-50 to-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                New AI Tools
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Recently added AI tools to our directory
              </p>
            </div>
          </div>
        </section>

        {/* Tools Grid */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {tools.map((tool) => (
                <div key={tool.id} className="relative">
                  <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-semibold z-10">
                    NEW
                  </div>
                  <ToolCard tool={tool} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
