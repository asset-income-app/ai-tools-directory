import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header, Footer, AdSlot } from '@/components';
import {
  getComparisons,
  getComparisonBySlug,
  getComparisonsForTool,
  getAlternatives,
  getCategoryById,
  getGuidesForTool,
  getToolOutboundUrl,
  getToolOutboundRel,
} from '@/lib/data';
import { absUrl, withBase } from '@/lib/site';
import { pageMetadata, DEFAULT_OG_IMAGE, OgImage } from '@/lib/seo';
import { guideReadingTime } from '@/data/guide-types';
import { PRICING_LABELS, PRICING_BADGE } from '@/lib/pricing';
import { buildPricingAnswer, ToolFaq } from '@/lib/tool-content';
import { AITool } from '@/types';

interface ComparePageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return getComparisons().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: ComparePageProps): Promise<Metadata> {
  const comparison = getComparisonBySlug(params.slug);

  if (!comparison) {
    return { title: 'Comparison Not Found' };
  }

  const { a, b } = comparison;
  const title = `${a.name} vs ${b.name}: Which Is Better for You?`;
  const description = `Compare ${a.name} vs ${b.name} side by side: pricing (${PRICING_LABELS[a.pricing]} vs ${PRICING_LABELS[b.pricing]}), category, key features, shared tags and which tool fits your workflow.`;
  const image = a.imageUrl ?? b.imageUrl;
  const ogImage: OgImage = image
    ? { url: absUrl(image), width: 800, height: 450, alt: `${a.name} vs ${b.name}` }
    : DEFAULT_OG_IMAGE;

  return pageMetadata({
    title,
    description,
    path: `/compare/${comparison.slug}/`,
    useTemplate: false,
    image: ogImage,
  });
}

function lowerFirst(text: string): string {
  return /^[A-Z][a-z]/.test(text) ? text[0].toLowerCase() + text.slice(1) : text;
}

function joinList(items: string[]): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

function prettyUrl(url: string): string {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

function categoryName(tool: AITool): string {
  return getCategoryById(tool.category)?.name ?? tool.category;
}

function categorySlug(tool: AITool): string {
  return getCategoryById(tool.category)?.slug ?? tool.category;
}

function buildKeyDifferences(
  a: AITool,
  b: AITool,
  sharedTags: string[]
): { title: string; body: string }[] {
  const catA = categoryName(a);
  const catB = categoryName(b);

  const pricing: string[] = [];
  if (a.pricing === b.pricing) {
    if (a.pricing === 'paid') {
      pricing.push(
        `Both ${a.name} and ${b.name} are listed as paid tools in our directory, so neither is the budget pick. The decision comes down to features and workflow fit — confirm current plans and prices on each official website.`
      );
    } else if (a.pricing === 'free') {
      pricing.push(
        `Both ${a.name} and ${b.name} are listed as free in our directory, so cost is not the deciding factor. Compare their features above and check each official website for usage limits.`
      );
    } else {
      pricing.push(
        `Both ${a.name} and ${b.name} are listed as ${PRICING_LABELS[
          a.pricing
        ].toLowerCase()} in our directory. With the same pricing model, the decision comes down to features, workflow fit and the limits of each plan — check the official websites for current allowances.`
      );
    }
  } else {
    pricing.push(
      `${a.name} is listed as ${PRICING_LABELS[
        a.pricing
      ].toLowerCase()}, while ${b.name} is listed as ${PRICING_LABELS[
        b.pricing
      ].toLowerCase()}.`
    );
    const aEntry = a.pricing !== 'paid';
    const bEntry = b.pricing !== 'paid';
    if (aEntry && !bEntry) {
      pricing.push(
        `${a.name} gives you a free or trial way to start, so it is the lower-risk option to test first. ${b.name} is paid, so choose it when you already know you need its specific capabilities.`
      );
    } else if (!aEntry && bEntry) {
      pricing.push(
        `${b.name} gives you a free or trial way to start, so it is the lower-risk option to test first. ${a.name} is paid, so choose it when you already know you need its specific capabilities.`
      );
    } else {
      pricing.push(
        `Both offer a way to try before paying, so compare what each free tier or trial includes on the official websites before committing to a plan.`
      );
    }
  }

  const category =
    a.category === b.category
      ? `Both tools are listed in the ${catA} category, so they compete for the same kind of work. Compare their feature lists above to see which one matches your tasks more closely.`
      : `${a.name} is listed in ${catA}, while ${b.name} is listed in ${catB}. They are built for different workflows${
          sharedTags.length > 0
            ? `, though they overlap on ${sharedTags.join(', ')}`
            : ''
        }, so teams often use tools like these together rather than replacing one with the other.`;

  const features = `${a.name} highlights ${joinList(
    a.features.slice(0, 3).map(lowerFirst)
  )}, while ${b.name} highlights ${joinList(
    b.features.slice(0, 3).map(lowerFirst)
  )}. Match these capabilities against the work you do most often.`;

  let tags: string;
  if (sharedTags.length > 0) {
    tags = `${a.name} and ${b.name} share ${
      sharedTags.length === 1 ? 'one tag' : `${sharedTags.length} tags`
    } in our directory (${sharedTags.join(
      ', '
    )}), which is why they often end up on the same shortlist.`;
    const onlyA = a.tags.filter((t) => !b.tags.includes(t)).slice(0, 3);
    const onlyB = b.tags.filter((t) => !a.tags.includes(t)).slice(0, 3);
    if (onlyA.length > 0 && onlyB.length > 0) {
      tags += ` Tags unique to ${a.name} include ${onlyA.join(
        ', '
      )}, while ${b.name} adds ${onlyB.join(', ')}.`;
    }
  } else {
    tags = `${a.name} and ${b.name} have no tags in common in our directory, which suggests they solve different problems rather than being direct substitutes.`;
  }

  return [
    { title: 'Pricing', body: pricing.join(' ') },
    {
      title:
        a.category === b.category ? 'Category fit' : 'Different categories',
      body: category,
    },
    { title: 'Key features', body: features },
    { title: 'Tags & overlap', body: tags },
  ];
}

function buildChooseReasons(
  tool: AITool,
  other: AITool,
  sharedTags: string[]
): string[] {
  const reasons: string[] = [];

  if (tool.pricing !== other.pricing) {
    if (tool.pricing === 'free') {
      reasons.push(
        `Budget matters: ${tool.name} is completely free, while ${other.name} is listed as ${PRICING_LABELS[
          other.pricing
        ].toLowerCase()}.`
      );
    } else if (tool.pricing === 'freemium' && other.pricing === 'paid') {
      reasons.push(
        `You want to start free: ${tool.name} is freemium with a free tier, while ${other.name} is paid.`
      );
    } else if (tool.pricing === 'free-trial' && other.pricing === 'paid') {
      reasons.push(
        `You want to try before buying: ${tool.name} offers a free trial, while ${other.name} is paid.`
      );
    } else if (tool.pricing === 'paid' && other.pricing !== 'paid') {
      reasons.push(
        `You are ready to pay for a dedicated tool: ${other.name} is listed as ${PRICING_LABELS[
          other.pricing
        ].toLowerCase()}, while ${tool.name} is paid.`
      );
    } else {
      reasons.push(
        `Its pricing model fits you better: ${tool.name} is listed as ${PRICING_LABELS[
          tool.pricing
        ].toLowerCase()} versus ${PRICING_LABELS[
          other.pricing
        ].toLowerCase()} for ${other.name}.`
      );
    }
  }

  const cat = categoryName(tool);
  reasons.push(
    `Your work centers on ${cat.toLowerCase()}: ${tool.name} is listed in the ${cat} category.`
  );
  reasons.push(
    `You need ${joinList(
      tool.features.slice(0, 3).map(lowerFirst)
    )} — the capabilities highlighted for ${tool.name}.`
  );

  if (sharedTags.length === 0) {
    reasons.push(
      `You want a tool built for ${cat} rather than ${categoryName(other)}.`
    );
  } else {
    const ownTags = tool.tags
      .filter((t) => !other.tags.includes(t))
      .slice(0, 3);
    if (ownTags.length > 0) {
      reasons.push(
        `You care about ${ownTags.join(
          ', '
        )} — tags that are specific to ${tool.name} in this comparison.`
      );
    } else {
      reasons.push(
        `You want a tool that leans into ${tool.tags.slice(0, 3).join(', ')}.`
      );
    }
  }

  return reasons;
}

function buildCompareFaqs(
  a: AITool,
  b: AITool,
  altsA: AITool[],
  altsB: AITool[]
): ToolFaq[] {
  const catA = categoryName(a);
  const catB = categoryName(b);
  const altANames = altsA
    .filter((t) => t.id !== b.id)
    .slice(0, 3)
    .map((t) => t.name);
  const altBNames = altsB
    .filter((t) => t.id !== a.id)
    .slice(0, 3)
    .map((t) => t.name);

  return [
    {
      q: `Is ${a.name} or ${b.name} better?`,
      a: `Neither tool is universally better — it depends on your workflow and budget. ${a.name} is listed as a ${PRICING_LABELS[
        a.pricing
      ].toLowerCase()} tool in our ${catA} category: ${
        a.shortDescription
      }. ${b.name} is listed as a ${PRICING_LABELS[
        b.pricing
      ].toLowerCase()} tool in our ${catB} category: ${
        b.shortDescription
      }. Compare the features and pricing above, then try the free or trial option where available before committing.`,
    },
    {
      q: `Is ${a.name} free?`,
      a: buildPricingAnswer(a.name, a.pricing),
    },
    {
      q: `Is ${b.name} free?`,
      a: buildPricingAnswer(b.name, b.pricing),
    },
    {
      q: `What are alternatives to ${a.name} and ${b.name}?`,
      a: `Closest alternatives to ${a.name} in our directory include ${joinList(
        altANames
      )}, and alternatives to ${b.name} include ${joinList(
        altBNames
      )}. Each tool page also links to its full alternatives list with pricing and features.`,
    },
  ];
}

function ToolSummaryCard({ tool }: { tool: AITool }) {
  const catName = categoryName(tool);
  const catSlug = categorySlug(tool);

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 flex flex-col">
      <div className="relative aspect-video bg-gray-100">
        {tool.imageUrl && (
          <Image
            src={withBase(tool.imageUrl)}
            alt={tool.name}
            fill
            className="object-cover"
          />
        )}
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center flex-wrap gap-2 mb-1">
          <h3 className="text-2xl font-bold text-gray-900">
            <Link href={`/tool/${tool.id}`} className="hover:text-primary-600">
              {tool.name}
            </Link>
          </h3>
          <span
            className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${PRICING_BADGE[tool.pricing]}`}
          >
            {PRICING_LABELS[tool.pricing]}
          </span>
        </div>
        <Link
          href={`/category/${catSlug}`}
          className="text-sm text-primary-600 hover:text-primary-700 mb-3"
        >
          {catName}
        </Link>
        <p className="text-gray-600 mb-4">{tool.shortDescription}</p>
        <ul className="space-y-2 mb-5">
          {tool.features.slice(0, 4).map((feature) => (
            <li key={feature} className="flex items-start text-sm text-gray-700">
              <svg
                className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0"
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
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-2">
          <a
            href={getToolOutboundUrl(tool)}
            target="_blank"
            rel={getToolOutboundRel(tool)}
            className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-semibold hover:bg-primary-700 transition-colors"
          >
            Visit {tool.name} ↗
          </a>
          <Link
            href={`/tool/${tool.id}`}
            className="inline-flex items-center px-4 py-2 bg-gray-100 text-gray-800 rounded-lg text-sm font-semibold hover:bg-gray-200 transition-colors"
          >
            Full listing
          </Link>
          <Link
            href={`/alternatives/${tool.id}`}
            className="inline-flex items-center px-4 py-2 bg-gray-100 text-gray-800 rounded-lg text-sm font-semibold hover:bg-gray-200 transition-colors"
          >
            Alternatives
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ComparePage({ params }: ComparePageProps) {
  const comparison = getComparisonBySlug(params.slug);

  if (!comparison) {
    notFound();
  }

  const { a, b } = comparison;
  const catAName = categoryName(a);
  const catBName = categoryName(b);
  const catASlug = categorySlug(a);
  const catBSlug = categorySlug(b);
  const sharedTags = a.tags.filter((t) => b.tags.includes(t));
  const differences = buildKeyDifferences(a, b, sharedTags);
  const alternativesA = getAlternatives(a, 8);
  const alternativesB = getAlternatives(b, 8);
  const faqs = buildCompareFaqs(a, b, alternativesA, alternativesB);
  const reasonsA = buildChooseReasons(a, b, sharedTags);
  const reasonsB = buildChooseReasons(b, a, sharedTags);

  const related = [
    ...getComparisonsForTool(a.id),
    ...getComparisonsForTool(b.id),
  ]
    .filter(
      (c, index, arr) =>
        c.slug !== comparison.slug &&
        arr.findIndex((x) => x.slug === c.slug) === index
    )
    .slice(0, 6);

  const relatedGuides = [
    ...getGuidesForTool(a, 3),
    ...getGuidesForTool(b, 3),
  ]
    .filter(
      (g, index, arr) => arr.findIndex((x) => x.slug === g.slug) === index
    )
    .slice(0, 3);

  const pageUrl = absUrl(`/compare/${comparison.slug}/`);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ItemList',
        name: `${a.name} vs ${b.name}`,
        numberOfItems: 2,
        itemListElement: [a, b].map((t, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: t.name,
          url: absUrl(`/tool/${t.id}/`),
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
            name: 'Compare',
            item: absUrl('/compare/'),
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: `${a.name} vs ${b.name}`,
            item: pageUrl,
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
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <nav
              className="flex items-center flex-wrap gap-x-2 gap-y-1 text-sm"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="text-gray-500 hover:text-gray-900">
                Home
              </Link>
              <span className="text-gray-400">/</span>
              <Link href="/compare" className="text-gray-500 hover:text-gray-900">
                Compare
              </Link>
              <span className="text-gray-400">/</span>
              <span className="text-gray-900 font-medium">
                {a.name} vs {b.name}
              </span>
            </nav>
          </div>
        </div>

        <section className="bg-gradient-to-br from-primary-50 to-white py-10 md:py-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-white text-primary-700 uppercase tracking-wide mb-3 border border-primary-100">
              Head-to-Head
            </span>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {a.name} vs {b.name}: Which Is Better for You?
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
              {`${a.name} (${PRICING_LABELS[
                a.pricing
              ].toLowerCase()}, ${catAName}) and ${b.name} (${PRICING_LABELS[
                b.pricing
              ].toLowerCase()}, ${catBName}) compared side by side. Below you will find pricing, key features, shared tags and a practical breakdown of who each tool is for — based on our directory listings, not paid placement.`}
            </p>
          </div>
        </section>

        <section className="py-10 md:py-12">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Quick overview */}
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Quick overview
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <ToolSummaryCard tool={a} />
              <ToolSummaryCard tool={b} />
            </div>

            <AdSlot
              format="horizontal"
              wrapperClassName="bg-white rounded-xl shadow-sm mb-10 py-4"
            />

            {/* Side-by-side table */}
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {a.name} vs {b.name}: side-by-side comparison
            </h2>
            <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-200 mb-10">
              <table className="w-full text-left text-sm min-w-[640px]">
                <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                  <tr>
                    <th className="px-4 py-3 font-semibold w-36"> </th>
                    <th className="px-4 py-3 font-semibold">
                      <Link
                        href={`/tool/${a.id}`}
                        className="text-gray-900 hover:text-primary-600 normal-case text-sm"
                      >
                        {a.name}
                      </Link>
                    </th>
                    <th className="px-4 py-3 font-semibold">
                      <Link
                        href={`/tool/${b.id}`}
                        className="text-gray-900 hover:text-primary-600 normal-case text-sm"
                      >
                        {b.name}
                      </Link>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 align-top">
                  <tr>
                    <th
                      scope="row"
                      className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap"
                    >
                      Category
                    </th>
                    <td className="px-4 py-3">
                      <Link
                        href={`/category/${catASlug}`}
                        className="text-primary-600 hover:text-primary-700"
                      >
                        {catAName}
                      </Link>
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/category/${catBSlug}`}
                        className="text-primary-600 hover:text-primary-700"
                      >
                        {catBName}
                      </Link>
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap"
                    >
                      Pricing
                    </th>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap ${PRICING_BADGE[a.pricing]}`}
                      >
                        {PRICING_LABELS[a.pricing]}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap ${PRICING_BADGE[b.pricing]}`}
                      >
                        {PRICING_LABELS[b.pricing]}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap"
                    >
                      Best for
                    </th>
                    <td className="px-4 py-3 text-gray-600">
                      {a.shortDescription}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {b.shortDescription}
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap"
                    >
                      Key features
                    </th>
                    <td className="px-4 py-3">
                      <ul className="list-disc pl-4 space-y-1 text-gray-600">
                        {a.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="px-4 py-3">
                      <ul className="list-disc pl-4 space-y-1 text-gray-600">
                        {b.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap"
                    >
                      Tags
                    </th>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1.5">
                        {a.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1.5">
                        {b.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap"
                    >
                      Official website
                    </th>
                    <td className="px-4 py-3">
                      <a
                        href={getToolOutboundUrl(a)}
                        target="_blank"
                        rel={getToolOutboundRel(a)}
                        className="text-primary-600 hover:text-primary-700 font-medium"
                      >
                        Visit {prettyUrl(a.url)} ↗
                      </a>
                    </td>
                    <td className="px-4 py-3">
                      <a
                        href={getToolOutboundUrl(b)}
                        target="_blank"
                        rel={getToolOutboundRel(b)}
                        className="text-primary-600 hover:text-primary-700 font-medium"
                      >
                        Visit {prettyUrl(b.url)} ↗
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {(a.affiliateUrl || b.affiliateUrl) && (
              <p className="-mt-6 mb-10 text-xs leading-relaxed text-gray-500">
                Some links on this page are affiliate links: if you sign up
                through them, we may earn a commission at no extra cost to
                you. It never affects how we compare or describe tools. See
                our{' '}
                <Link href="/about" className="underline hover:text-gray-700">
                  About page
                </Link>{' '}
                for how the site is funded.
              </p>
            )}

            {/* Key differences */}
            <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Key differences between {a.name} and {b.name}
              </h2>
              <div className="space-y-5">
                {differences.map((item) => (
                  <div key={item.title}>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Which to choose */}
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Which should you choose?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
              <div className="bg-white rounded-xl shadow-sm p-6 border-t-4 border-primary-500">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Choose {a.name} if…
                </h3>
                <ul className="space-y-2.5">
                  {reasonsA.map((reason) => (
                    <li
                      key={reason}
                      className="flex items-start text-sm text-gray-700"
                    >
                      <span className="text-primary-500 mr-2 font-bold">→</span>
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-6 border-t-4 border-primary-500">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Choose {b.name} if…
                </h3>
                <ul className="space-y-2.5">
                  {reasonsB.map((reason) => (
                    <li
                      key={reason}
                      className="flex items-start text-sm text-gray-700"
                    >
                      <span className="text-primary-500 mr-2 font-bold">→</span>
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="text-sm text-gray-500 mb-10">
              Prices, features and plan limits change often — always confirm
              the current details on each official website before you sign up.
              For more options, see the{' '}
              <Link
                href={`/alternatives/${a.id}`}
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                {a.name} alternatives
              </Link>{' '}
              and{' '}
              <Link
                href={`/alternatives/${b.id}`}
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                {b.name} alternatives
              </Link>{' '}
              pages.
            </p>

            <AdSlot
              format="horizontal"
              wrapperClassName="bg-white rounded-xl shadow-sm mb-10 py-4"
            />

            {/* FAQ */}
            <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {a.name} vs {b.name}: Frequently Asked Questions
              </h2>
              <div className="space-y-5">
                {faqs.map((faq) => (
                  <div key={faq.q}>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {faq.q}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Related guides */}
            {relatedGuides.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Related guides
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {relatedGuides.map((guide) => (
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

            {/* Related comparisons */}
            {related.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm p-6 md:p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  More tool comparisons
                </h2>
                <div className="flex flex-wrap gap-3">
                  {related.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/compare/${c.slug}`}
                      className="px-4 py-2 bg-gray-50 hover:bg-primary-50 rounded-lg text-sm font-medium text-gray-800 hover:text-primary-700 border border-gray-200 transition-colors"
                    >
                      {c.a.name} vs {c.b.name}
                    </Link>
                  ))}
                  <Link
                    href="/compare"
                    className="px-4 py-2 bg-primary-600 hover:bg-primary-700 rounded-lg text-sm font-semibold text-white transition-colors"
                  >
                    All comparisons →
                  </Link>
                </div>
              </div>
            )}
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
