import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header, Footer, AdSlot } from '@/components';
import {
  getToolById,
  getRelatedTools,
  getAllTools,
  getCategoryById,
  getComparisonsForTool,
  getGuidesForTool,
  getToolOutboundUrl,
  getToolOutboundRel,
} from '@/lib/data';
import { absUrl, withBase } from '@/lib/site';
import { buildPricingAnswer, ToolFaq } from '@/lib/tool-content';
import { pageMetadata, DEFAULT_OG_IMAGE, OgImage } from '@/lib/seo';
import { guideReadingTime } from '@/data/guide-types';

interface ToolPageProps {
  params: {
    id: string;
  };
}

const schemaCategoryMap: Record<string, string> = {
  chatbots: 'CommunicationApplication',
  'image-generation': 'DesignApplication',
  'video-generation': 'MultimediaApplication',
  'audio-generation': 'MultimediaApplication',
  'code-assistant': 'DeveloperApplication',
  'writing-assistant': 'BusinessApplication',
  'design-tools': 'DesignApplication',
  'research-tools': 'EducationalApplication',
  productivity: 'BusinessApplication',
  marketing: 'BusinessApplication',
  education: 'EducationalApplication',
  'data-analysis': 'DeveloperApplication',
  automation: 'BusinessApplication',
  other: 'UtilitiesApplication',
};

export async function generateStaticParams() {
  const tools = getAllTools();
  return tools.map((tool) => ({
    id: tool.id,
  }));
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const tool = getToolById(params.id);

  if (!tool) {
    return {
      title: 'Tool Not Found',
    };
  }

  const category = getCategoryById(tool.category);
  const title = `${tool.name}: Features, Pricing & Alternatives`;
  const description = `${tool.shortDescription}. ${tool.name} is listed under ${category?.name ?? tool.category} in our AI tools directory.`;
  const image: OgImage = tool.imageUrl
    ? { url: absUrl(tool.imageUrl), width: 800, height: 450, alt: tool.name }
    : DEFAULT_OG_IMAGE;

  return pageMetadata({
    title,
    description,
    path: `/tool/${tool.id}/`,
    useTemplate: false,
    image,
  });
}

function buildFaqs(toolName: string, description: string, pricing: string, categoryName: string, tags: string[], relatedNames: string[]): ToolFaq[] {
  const faqs: ToolFaq[] = [];

  faqs.push({
    q: `What is ${toolName}?`,
    a: description,
  });

  faqs.push({
    q: `Is ${toolName} free?`,
    a: buildPricingAnswer(toolName, pricing),
  });

  faqs.push({
    q: `Who is ${toolName} best for?`,
    a: `${toolName} is listed in the ${categoryName} category. Its tags cover ${tags
      .slice(0, 4)
      .map((t) => t.replace(/-/g, ' '))
      .join(', ')}, so it is a good fit if those capabilities match your workflow. Browse the ${categoryName} category for similar options.`,
  });

  if (relatedNames.length > 0) {
    faqs.push({
      q: `What are alternatives to ${toolName}?`,
      a: `Popular alternatives in our directory include ${relatedNames.join(
        ', '
      )}. Compare their features, pricing models, and tags on our directory to pick the best fit for your needs.`,
    });
  }

  return faqs;
}

export default function ToolPage({ params }: ToolPageProps) {
  const tool = getToolById(params.id);

  if (!tool) {
    notFound();
  }

  const category = getCategoryById(tool.category);
  const categoryName = category?.name ?? tool.category;
  const categorySlug = category?.slug ?? tool.category;
  const relatedTools = getRelatedTools(tool);
  const comparisons = getComparisonsForTool(tool.id);
  const guides = getGuidesForTool(tool, 3);
  const faqs = buildFaqs(
    tool.name,
    tool.description,
    tool.pricing,
    categoryName,
    tool.tags,
    relatedTools.map((t) => t.name)
  );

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

  const toolUrl = absUrl(`/tool/${tool.id}/`);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: tool.name,
        description: tool.description,
        url: tool.url,
        ...(tool.imageUrl ? { image: absUrl(tool.imageUrl) } : {}),
        applicationCategory:
          schemaCategoryMap[tool.category] ?? 'UtilitiesApplication',
        operatingSystem: 'Web',
        dateModified: tool.lastUpdated,
        ...(tool.pricing === 'free' || tool.pricing === 'freemium'
          ? {
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
              },
            }
          : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: absUrl('/'),
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: categoryName,
            item: absUrl(`/category/${categorySlug}/`),
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: tool.name,
            item: toolUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
    ],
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
                href={`/category/${categorySlug}`}
                className="text-gray-500 hover:text-gray-900"
              >
                {categoryName}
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
                    <div className="relative aspect-video">
                      <Image
                        src={withBase(tool.imageUrl)}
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
                        <Link
                          href={`/category/${categorySlug}`}
                          className="text-sm text-primary-600 hover:text-primary-700"
                        >
                          {categoryName}
                        </Link>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6">{tool.description}</p>

                  <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6 text-sm">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <dt className="text-gray-500">Pricing model</dt>
                      <dd className="font-semibold text-gray-900 mt-0.5">
                        {pricingLabels[tool.pricing]}
                      </dd>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <dt className="text-gray-500">Category</dt>
                      <dd className="font-semibold text-gray-900 mt-0.5">
                        {categoryName}
                      </dd>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <dt className="text-gray-500">Topics</dt>
                      <dd className="font-semibold text-gray-900 mt-0.5">
                        {tool.tags.length}
                      </dd>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <dt className="text-gray-500">Last checked</dt>
                      <dd className="font-semibold text-gray-900 mt-0.5">
                        {tool.lastUpdated}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {tool.tags.map((tag) => (
                      <Link
                        key={tag}
                        href={`/search?tag=${encodeURIComponent(tag)}`}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-lg hover:bg-gray-200"
                      >
                        {tag}
                      </Link>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={getToolOutboundUrl(tool)}
                      target="_blank"
                      rel={getToolOutboundRel(tool)}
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
                    <Link
                      href={`/alternatives/${tool.id}`}
                      className="inline-flex items-center px-6 py-3 bg-white text-primary-600 border-2 border-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
                    >
                      See Alternatives
                    </Link>
                  </div>
                  {tool.affiliateUrl && (
                    <p className="mt-3 text-xs leading-relaxed text-gray-500">
                      Affiliate link: if you sign up through the button above,
                      we may earn a commission at no extra cost to you. It
                      never affects how we list or describe tools. See our{' '}
                      <Link
                        href="/about"
                        className="underline hover:text-gray-700"
                      >
                        About page
                      </Link>{' '}
                      for how the site is funded.
                    </p>
                  )}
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

                {/* Further reading */}
                {guides.length > 0 && (
                  <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                      Further reading
                    </h2>
                    <div className="space-y-3">
                      {guides.map((guide) => (
                        <Link
                          key={guide.slug}
                          href={`/guides/${guide.slug}`}
                          className="block group p-4 rounded-lg border border-gray-200 hover:border-primary-200 hover:bg-primary-50/40 transition-colors"
                        >
                          <p className="font-semibold text-gray-900 group-hover:text-primary-600">
                            {guide.title}
                          </p>
                          <p className="text-sm text-gray-600 mt-1">
                            {guide.excerpt}
                          </p>
                          <span className="text-xs text-gray-500 mt-2 inline-block">
                            {guideReadingTime(guide)} min read →
                          </span>
                        </Link>
                      ))}
                    </div>
                    <Link
                      href="/guides"
                      className="inline-block mt-4 text-sm font-medium text-primary-600 hover:text-primary-700"
                    >
                      All AI tool guides →
                    </Link>
                  </div>
                )}

                {/* FAQ */}
                <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-5">
                    {faqs.map((faq) => (
                      <div key={faq.q}>
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                          {faq.q}
                        </h3>
                        <p className="text-gray-600">{faq.a}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AdSense - In Content */}
                <AdSlot
                  format="rectangle"
                  wrapperClassName="bg-white rounded-xl shadow-sm p-6 mb-6"
                />
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                {/* AdSense - Sidebar */}
                <AdSlot
                  format="vertical"
                  wrapperClassName="bg-white rounded-xl shadow-sm p-6 mb-6"
                />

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
                                  src={withBase(relatedTool.imageUrl)}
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

                {/* Comparisons */}
                {comparisons.length > 0 && (
                  <div className="bg-white rounded-xl shadow-sm p-6 mt-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">
                      Compare {tool.name} with
                    </h3>
                    <ul className="space-y-2">
                      {comparisons.map((c) => {
                        const other = c.a.id === tool.id ? c.b : c.a;
                        return (
                          <li key={c.slug}>
                            <Link
                              href={`/compare/${c.slug}`}
                              className="flex items-center justify-between gap-2 text-sm text-gray-700 hover:text-primary-600 py-1"
                            >
                              <span>
                                {tool.name} vs {other.name}
                              </span>
                              <span aria-hidden="true">→</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                    <Link
                      href={`/alternatives/${tool.id}`}
                      className="inline-block mt-3 text-sm font-medium text-primary-600 hover:text-primary-700"
                    >
                      All {tool.name} alternatives →
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
