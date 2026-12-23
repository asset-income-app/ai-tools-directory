import { Header, Footer, ToolCard } from '@/components';
import { getTopRatedTools } from '@/lib/data';

export const metadata = {
  title: 'Trending AI Tools - AI Tools Directory',
  description: 'Discover the most popular and highest-rated AI tools. See what tools are trending right now.',
};

export default function TrendingPage() {
  const tools = getTopRatedTools(20);

  return (
    <>
      <Header />

      <main className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-50 to-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Trending AI Tools
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                The most popular and highest-rated AI tools in our directory
              </p>
            </div>
          </div>
        </section>

        {/* Tools Grid */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {tools.map((tool, index) => (
                <div key={tool.id} className="relative">
                  <div className="absolute -top-2 -left-2 bg-primary-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm z-10">
                    {index + 1}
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