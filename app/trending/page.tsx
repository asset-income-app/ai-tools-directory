import type { Metadata } from 'next';
import { Header, Footer, ToolCard } from '@/components';
import { getFeaturedTools } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Featured AI Tools',
  description:
    "Editor-picked AI tools worth trying first. A shortlist of standout tools across chatbots, image generation, video, coding, and productivity.",
  alternates: {
    canonical: '/trending/',
  },
};

export default function FeaturedPage() {
  const tools = getFeaturedTools();

  return (
    <>
      <Header />

      <main className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-50 to-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Featured AI Tools
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Editor-picked tools worth trying first — a shortlist of
                standout AI applications from our directory
              </p>
            </div>
          </div>
        </section>

        {/* Tools Grid */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {tools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
