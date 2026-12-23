import { Header, Footer, ToolCard, CategoryNav } from '@/components';
import { getFeaturedTools, getLatestTools, getAllCategories } from '@/lib/data';

export default function Home() {
  const featuredTools = getFeaturedTools();
  const latestTools = getLatestTools(8);
  const categories = getAllCategories();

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
                Comprehensive directory of AI-powered applications for content
                creation, image generation, coding assistance, and more. Find
                the perfect tool for your needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/categories"
                  className="px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                >
                  Browse Categories
                </a>
                <a
                  href="/trending"
                  className="px-6 py-3 bg-white text-primary-600 border-2 border-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
                >
                  View Trending
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* AdSense - After Hero */}
        <div className="bg-gray-50 py-4">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <ins
              className="adsbygoogle"
              style={{ display: 'block' }}
              data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
              data-ad-slot="1111111111"
              data-ad-format="auto"
              data-full-width-responsive="true"
            />
          </div>
        </div>

        {/* Featured Tools */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">
                  Featured AI Tools
                </h2>
                <p className="text-gray-600 mt-2">
                  Top-rated and most popular AI tools
                </p>
              </div>
              <a
                href="/trending"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                View all →
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {featuredTools.map((tool) => (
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
              <a
                href="/categories"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                View all categories →
              </a>
            </div>

            <CategoryNav categories={categories} />
          </div>
        </section>

        {/* AdSense - Middle Content */}
        <div className="bg-white py-4">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <ins
              className="adsbygoogle"
              style={{ display: 'block' }}
              data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
              data-ad-slot="2222222222"
              data-ad-format="auto"
              data-full-width-responsive="true"
            />
          </div>
        </div>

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
              <a
                href="/new"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                View all →
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {latestTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-primary-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">500+</div>
                <div className="text-primary-100">AI Tools Listed</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">15+</div>
                <div className="text-primary-100">Categories</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">10K+</div>
                <div className="text-primary-100">Monthly Visitors</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}