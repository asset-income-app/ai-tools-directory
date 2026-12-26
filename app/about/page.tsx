import type { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer } from '@/components';
import { getAllTools, getAllCategories, getAllGuides } from '@/lib/data';
import { absUrl, GITHUB_REPO, SITE_NAME, SITE_URL } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'About Us',
  description:
    'AI Tools Directory is an independent, hand-curated directory of AI tools — how we select and review tools, how we make money, and how to report corrections.',
  path: '/about/',
});

export default function AboutPage() {
  const tools = getAllTools();
  const categories = getAllCategories();
  const guides = getAllGuides();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        name: `About ${SITE_NAME}`,
        url: absUrl('/about/'),
        description:
          'How AI Tools Directory selects, reviews and updates its AI tool listings and guides.',
        isPartOf: {
          '@type': 'WebSite',
          name: SITE_NAME,
          url: `${SITE_URL}/`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: absUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'About', item: absUrl('/about/') },
        ],
      },
    ],
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-sm p-6 md:p-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              About AI Tools Directory
            </h1>
            <p className="text-sm text-gray-500 mb-8">
              Last updated: December 23, 2026
            </p>

            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p>
                AI Tools Directory is an independent, hand-curated guide to
                AI-powered software. It currently lists {tools.length} tools
                across {categories.length} categories — chatbots, image
                generation, video, audio, coding assistants, writing, design,
                research, marketing, productivity, education, data analysis,
                automation and more — alongside {guides.length} in-depth guides,
                head-to-head comparisons and alternatives pages.
              </p>
              <p>
                The directory is free to use and requires no account. Every
                page is written in plain English, follows the same structure,
                and links straight to the official website of each tool so you
                can verify details yourself before signing up or paying.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Why we built it
              </h2>
              <p>
                The AI tools space moves quickly and is full of noise:
                product-hunt launches, renamed products, pricing that changes
                overnight, and lists that rank whoever pays the most. We wanted
                a directory that is easy to scan, consistent from page to page,
                and upfront about how each tool is priced — free, freemium,
                paid or free trial — without paid rankings or sponsored
                placements.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                What each listing includes
              </h2>
              <p>
                Every tool page gives you a plain-English overview, a list of
                key features, the pricing model (Free, Freemium, Paid, or Free
                Trial), related topic tags, the category it belongs to, and a
                direct link to the tool&apos;s official website. Each page also
                answers common questions — such as whether the tool is free,
                who it is for, and which alternatives exist in our directory —
                and shows when the listing was last checked.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                How we select and review tools
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Tools are chosen by our editors based on relevance to a
                  category, whether the product is publicly available, and
                  whether it offers clear, useful capabilities.
                </li>
                <li>
                  Information is gathered from official websites and product
                  documentation. We summarize publicly available information
                  and do not claim hands-on testing of every tool we list.
                </li>
                <li>
                  Listings are re-checked periodically. In our latest pass
                  (December 2026) we verified official URLs, updated renamed
                  products and removed tools that had shut down or no longer
                  fit the directory.
                </li>
                <li>
                  Listings are editorial: we do not accept payment in exchange
                  for a listing, a ranking or a &ldquo;featured&rdquo; badge.
                </li>
              </ul>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                How our guides and comparisons are made
              </h2>
              <p>
                Our <Link href="/guides" className="text-primary-600 hover:text-primary-700">guides</Link>{' '}
                explain how to evaluate and choose tools — pricing models,
                buying criteria, and practical workflows by use case. Our{' '}
                <Link href="/compare" className="text-primary-600 hover:text-primary-700">comparisons</Link>{' '}
                and alternatives pages are generated from the same directory
                data: pricing model, category, features and shared tags. They
                are written to show where tools differ, not to declare one
                winner. You can read the full process in{' '}
                <Link
                  href="/guides/how-we-review-ai-tools"
                  className="text-primary-600 hover:text-primary-700"
                >
                  How we review AI tools
                </Link>
                .
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                How we make money
              </h2>
              <p>
                This site is free to use and is funded by display advertising
                served by third-party ad partners, and by affiliate links. Some
                outbound links to tools are affiliate links — for example, when
                a tool offers an affiliate program we may join. If you sign up
                or purchase through such a link, we may earn a commission at no
                extra cost to you. Affiliate links are disclosed on the pages
                where they appear. Advertising and affiliate relationships do
                not influence which tools we list, how they are described, or
                which tools appear in a &ldquo;featured&rdquo; section — those
                choices are editorial. See our{' '}
                <Link href="/privacy" className="text-primary-600 hover:text-primary-700">
                  Privacy Policy
                </Link>{' '}
                for how advertising and affiliate tracking work.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                What we are not
              </h2>
              <p>
                We do not own or operate any of the listed tools, and we are not
                affiliated with their makers beyond participating in some
                vendors&apos; affiliate programs. Prices, features, and
                availability change often — always confirm the current details
                on the official website before you buy. Product names and logos
                are trademarks of their respective owners.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Spot something out of date?
              </h2>
              <p>
                We rely on readers to help keep listings accurate. If a tool has
                changed its pricing, moved, or shut down, please let us know on
                our{' '}
                <Link href="/submit" className="text-primary-600 hover:text-primary-700">
                  Submit Tool
                </Link>{' '}
                or{' '}
                <Link href="/contact" className="text-primary-600 hover:text-primary-700">
                  Contact
                </Link>{' '}
                page. The project source is also available on{' '}
                <a
                  href={GITHUB_REPO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700"
                >
                  GitHub
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
