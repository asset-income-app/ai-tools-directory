import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header, Footer, ToolCard, AdSlot } from '@/components';
import {
  getAllTools,
  getToolById,
  getAlternatives,
  getCategoryById,
  getGuidesForTool,
  getToolOutboundUrl,
  getToolOutboundRel,
} from '@/lib/data';
import { absUrl } from '@/lib/site';
import { pageMetadata, DEFAULT_OG_IMAGE, OgImage } from '@/lib/seo';
import { guideReadingTime } from '@/data/guide-types';
import {
  PRICING_LABELS,
  PRICING_BADGE,
  describePricingMix,
} from '@/lib/pricing';
import { ToolFaq } from '@/lib/tool-content';
import { AITool } from '@/types';

interface AlternativesPageProps {
  params: {
    id: string;
  };
}

export async function generateStaticParams() {
  return getAllTools().map((tool) => ({ id: tool.id }));
}

export async function generateMetadata({
  params,
}: AlternativesPageProps): Promise<Metadata> {
  const tool = getToolById(params.id);

  if (!tool) {
    return { title: 'Tool Not Found' };
  }

  const alternatives = getAlternatives(tool, 8);
  const description = `Looking for a ${tool.name} alternative? Compare ${alternatives.length} options by pricing, category and features, including ${alternatives
    .slice(0, 3)
    .map((a) => a.name)
    .join(', ')}.`;
  const image: OgImage = tool.imageUrl
    ? { url: absUrl(tool.imageUrl), width: 800, height: 450, alt: tool.name }
    : DEFAULT_OG_IMAGE;

  return pageMetadata({
    title: `${tool.name} Alternatives: ${alternatives.length} Options Compared`,
    description,
    path: `/alternatives/${tool.id}/`,
    useTemplate: false,
    image,
  });
}

function buildAlternativeFaqs(
  tool: AITool,
  alternatives: AITool[],
  categoryName: string
): ToolFaq[] {
  const names = alternatives.map((a) => a.name);
  const freeAlts = alternatives.filter(
    (a) => a.pricing === 'free' || a.pricing === 'freemium'
  );

  return [
    {
      q: `What are the best ${tool.name} alternatives?`,
      a: `Based on shared tags and category, the closest alternatives to ${tool.name} in our directory are ${names.join(
        ', '
      )}. All of them are ${categoryName} tools or share capabilities with ${tool.name}, so you can compare pricing and features on their listing pages.`,
    },
    {
      q: `Are there free alternatives to ${tool.name}?`,
      a:
        freeAlts.length > 0
          ? `Yes. ${freeAlts
              .map((a) => a.name)
              .join(', ')} ${
              freeAlts.length === 1 ? 'offers' : 'offer'
            } a free or freemium plan among the alternatives listed here.${
              tool.pricing === 'paid'
                ? ` ${tool.name} itself is a paid tool, so these are good options to try before committing.`
                : ''
            } Check each official website for current free-tier limits.`
          : `None of the closest alternatives listed here are free — they are paid tools. Visit our Free AI Tools page for free and freemium options in other categories.`,
    },
    {
      q: `How do ${tool.name} alternatives compare in price?`,
      a: `${tool.name} is listed as ${PRICING_LABELS[
        tool.pricing
      ].toLowerCase()} in our directory. Of the ${
        alternatives.length
      } alternatives above, the pricing mix is ${describePricingMix(
        alternatives
      )}. Pricing changes often, so always confirm the current plans on each official website.`,
    },
    {
      q: `Which ${tool.name} alternative should I choose?`,
      a: `Start from the capabilities you use most in ${
        tool.name
      } — its tags include ${tool.tags.slice(0, 4).join(', ')}. ${
        names[0]
      } ranks as the closest match to ${
        tool.name
      } in our directory by shared tags and category, and ${
        names[1]
      } is another strong option. Compare their feature lists and pricing models above, then try free or trial versions where available.`,
    },
  ];
}

export default function AlternativesPage({ params }: AlternativesPageProps) {
  const tool = getToolById(params.id);

  if (!tool) {
    notFound();
  }

  const category = getCategoryById(tool.category);
  const categoryName = category?.name ?? tool.category;
  const categorySlug = category?.slug ?? tool.category;
  const alternatives = getAlternatives(tool, 8);
  const faqs = buildAlternativeFaqs(tool, alternatives, categoryName);
  const priceSummary = describePricingMix(alternatives);
  const guides = getGuidesForTool(tool, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ItemList',
        name: `${tool.name} Alternatives`,
        numberOfItems: alternatives.length,
        itemListElement: alternatives.map((alt, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: alt.name,
          url: absUrl(`/tool/${alt.id}/`),
        })),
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
            name: tool.name,
            item: absUrl(`/tool/${tool.id}/`),
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Alternatives',
            item: absUrl(`/alternatives/${tool.id}/`),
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
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <nav
              className="flex items-center flex-wrap gap-x-2 gap-y-1 text-sm"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="text-gray-500 hover:text-gray-900">
                Home
              </Link>
              <span className="text-gray-400">/</span>
              <Link
                href={`/tool/${tool.id}`}
                className="text-gray-500 hover:text-gray-900"
              >
                {tool.name}
              </Link>
              <span className="text-gray-400">/</span>
              <span className="text-gray-900 font-medium">Alternatives</span>
            </nav>
          </div>
        </div>

        <section className="py-10 md:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-primary-50 text-primary-700 uppercase tracking-wide mb-3">
                Alternatives
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {tool.name} Alternatives: {alternatives.length} Best Options to
                Consider
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-4">
                {`${tool.name} is listed in our ${categoryName} category as a ${PRICING_LABELS[
                  tool.pricing
                ].toLowerCase()} tool: ${
                  tool.shortDescription
                }. If you want different pricing, features or focus, here are ${
                  alternatives.length
                } alternatives worth comparing — ranked by shared tags and category, not paid placement.`}
              </p>
              <p className="text-gray-600">
                <Link
                  href={`/tool/${tool.id}`}
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  Read the full {tool.name} listing →
                </Link>
              </p>
            </div>

            <AdSlot
              format="horizontal"
              wrapperClassName="bg-white rounded-xl shadow-sm my-8 py-4"
            />

            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {tool.name} alternatives at a glance
            </h2>
            <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-200 mb-10">
              <table className="w-full text-left text-sm min-w-[640px]">
                <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Tool</th>
                    <th className="px-4 py-3 font-semibold">Category</th>
                    <th className="px-4 py-3 font-semibold">Pricing</th>
                    <th className="px-4 py-3 font-semibold">Best for</th>
                    <th className="px-4 py-3 font-semibold">Website</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {alternatives.map((alt) => {
                    const altCategory = getCategoryById(alt.category);
                    return (
                      <tr key={alt.id} className="align-top">
                        <td className="px-4 py-3">
                          <Link
                            href={`/tool/${alt.id}`}
                            className="font-semibold text-gray-900 hover:text-primary-600"
                          >
                            {alt.name}
                          </Link>
                          {alt.featured && (
                            <span className="ml-2 px-1.5 py-0.5 rounded bg-yellow-100 text-yellow-800 text-[10px] font-semibold uppercase">
                              Featured
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-gray-600 whitespace-nowrap">
                          {altCategory?.name ?? alt.category}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap ${PRICING_BADGE[alt.pricing]}`}
                          >
                            {PRICING_LABELS[alt.pricing]}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gray-600">
                          {alt.shortDescription}
                        </td>
                        <td className="px-4 py-3">
                          <a
                            href={getToolOutboundUrl(alt)}
                            target="_blank"
                            rel={getToolOutboundRel(alt)}
                            className="text-primary-600 hover:text-primary-700 font-medium whitespace-nowrap"
                          >
                            Visit ↗
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {alternatives.some((alt) => alt.affiliateUrl) && (
              <p className="-mt-6 mb-10 text-xs leading-relaxed text-gray-500">
                Some links on this page are affiliate links: if you sign up
                through them, we may earn a commission at no extra cost to
                you. It never affects how we rank or describe tools. See our{' '}
                <Link href="/about" className="underline hover:text-gray-700">
                  About page
                </Link>{' '}
                for how the site is funded.
              </p>
            )}

            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Top {tool.name} alternatives in detail
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-10">
              {alternatives.map((alt) => (
                <ToolCard key={alt.id} tool={alt} />
              ))}
            </div>

            <AdSlot
              format="horizontal"
              wrapperClassName="bg-white rounded-xl shadow-sm mb-10 py-4"
            />

            <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                How to choose the right {tool.name} alternative
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>{`Pricing: ${tool.name} is listed as ${PRICING_LABELS[
                  tool.pricing
                ].toLowerCase()} in our directory. Among the alternatives above you will find ${priceSummary}, so if budget is the main reason you are switching, start with the free and freemium options and check their usage limits.`}</p>
                <p>{`Features: the alternatives were picked because they share tags with ${tool.name} (${tool.tags
                  .slice(0, 4)
                  .join(
                    ', '
                  )}) or belong to the ${categoryName} category. Open each listing to compare its feature list, tags and pricing model side by side.`}</p>
                <p>
                  Try before committing: most freemium tools offer a free tier,
                  and free tools cost nothing to test. Every listing links to
                  the official website — always confirm current pricing and
                  features there before you sign up.
                </p>
                <p>
                  Still unsure? Browse the{' '}
                  <Link
                    href={`/category/${categorySlug}`}
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    {categoryName} category
                  </Link>
                  , compare tools head to head on our{' '}
                  <Link
                    href="/compare"
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    comparison pages
                  </Link>
                  , or check the{' '}
                  <Link
                    href="/free-ai-tools"
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    free AI tools list
                  </Link>
                  .
                </p>
              </div>
            </div>

            {guides.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Further reading
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {guides.map((guide) => (
                    <Link
                      key={guide.slug}
                      href={`/guides/${guide.slug}`}
                      className="block group p-4 rounded-lg border border-gray-200 hover:border-primary-200 hover:bg-primary-50/40 transition-colors"
                    >
                      <p className="font-semibold text-gray-900 group-hover:text-primary-600 leading-snug">
                        {guide.title}
                      </p>
                      <span className="text-xs text-gray-500 mt-2 inline-block">
                        {guideReadingTime(guide)} min read →
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-white rounded-xl shadow-sm p-6 md:p-8">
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
