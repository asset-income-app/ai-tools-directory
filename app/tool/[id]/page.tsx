import { Header, Footer, ToolCard } from '@/components';
import { getToolById, getRelatedTools, getAllTools } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface ToolPageProps {
  params: {
    id: string;
  };
}

export async function generateStaticParams() {
  const tools = getAllTools();
  return tools.map((tool) => ({
    id: tool.id,
  }));
}

export async function generateMetadata({ params }: ToolPageProps) {
  const tool = getToolById(params.id);

  if (!tool) {
    return {
      title: 'Tool Not Found',
    };
  }

  return {
    title: `${tool.name} - AI Tools Directory`,
    description: tool.description,
    openGraph: {
      title: tool.name,
      description: tool.shortDescription,
      images: tool.imageUrl ? [tool.imageUrl] : [],
    },
  };
}

export default function ToolPage({ params }: ToolPageProps) {
  const tool = getToolById(params.id);

  if (!tool) {
    notFound();
  }

  const relatedTools = getRelatedTools(tool);

  const pricingColors = {
    free: 'bg-green-100 text-green-800',
    freemium: 'bg-blue-100 text-blue-800',
    paid: 'bg-purple-100 text-purple-800',
    'free-trial': 'bg-yellow-100 text-yellow-800',
  };

  const pricingLabels = {
    free: 'Free',
    freemium: 'Freemium',
    paid: 'Paid',
    'free-trial': 'Free Trial',
  };

  return (
    <>
      <Header />

      <main className="min-h-screen bg-gray-50">
        {/* Breadcrumb */}
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <nav className="flex items-center space-x-2 text-sm">
              <Link href="/" className="text-gray-500 hover:text-gray-900">
                Home
              </Link>
              <span className="text-gray-400">/</span>
              <Link
                href={`/category/${tool.category}`}
                className="text-gray-500 hover:text-gray-900"
              >
                {tool.category.replace('-', ' ')}
              </Link>
              <span className="text-gray-400">/</span>
              <span className="text-gray-900 font-medium">{tool.name}</span>
            </nav>
          </div>
        </div>

        {/* Tool Details */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2">
                {/* Hero Image */}
                {tool.imageUrl && (
                  <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
                    <div className="relative h-96">
                      <Image
                        src={tool.imageUrl}
                        alt={tool.name}
                        fill
                        className="object-cover"
                        priority
                      />
                      {tool.featured && (
                        <div className="absolute top-4 left-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-semibold">
                          ⭐ Featured
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Info Card */}
                <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        {tool.name}
                      </h1>
                      <div className="flex items-center space-x-3">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${
                            pricingColors[tool.pricing]
                          }`}
                        >
                          {pricingLabels[tool.pricing]}
                        </span>
                        {tool.rating && (
                          <div className="flex items-center space-x-1">
                            <span className="text-yellow-500 text-lg">★</span>
                            <span className="text-gray-700 font-medium">
                              {tool.rating}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6">{tool.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {tool.tags.map((tag) => (
                      <Link
                        key={tag}
                        href={`/search?tag=${tag}`}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-lg hover:bg-gray-200"
                      >
                        {tag}
                      </Link>
                    ))}
                  </div>

                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                  >
                    Visit Website
                    <svg
                      className="w-5 h-5 ml-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </a>
                </div>

                {/* Features */}
                <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Key Features
                  </h2>
                  <ul className="space-y-3">
                    {tool.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <svg
                          className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* AdSense - In Content */}
                <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                  <ins
                    className="adsbygoogle"
                    style={{ display: 'block' }}
                    data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
                    data-ad-slot="5555555555"
                    data-ad-format="auto"
                    data-full-width-responsive="true"
                  />
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                {/* AdSense - Sidebar */}
                <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                  <ins
                    className="adsbygoogle"
                    style={{ display: 'block' }}
                    data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
                    data-ad-slot="6666666666"
                    data-ad-format="vertical"
                    data-full-width-responsive="true"
                  />
                </div>

                {/* Related Tools */}
                {relatedTools.length > 0 && (
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">
                      Related Tools
                    </h3>
                    <div className="space-y-4">
                      {relatedTools.map((relatedTool) => (
                        <Link
                          key={relatedTool.id}
                          href={`/tool/${relatedTool.id}`}
                          className="block group"
                        >
                          <div className="flex items-center space-x-3">
                            {relatedTool.imageUrl && (
                              <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                                <Image
                                  src={relatedTool.imageUrl}
                                  alt={relatedTool.name}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                            )}
                            <div className="flex-grow min-w-0">
                              <h4 className="font-semibold text-gray-900 group-hover:text-primary-600 truncate">
                                {relatedTool.name}
                              </h4>
                              <p className="text-sm text-gray-500 line-clamp-1">
                                {relatedTool.shortDescription}
                              </p>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}