import type { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer } from '@/components';
import { getAllTools, getAllCategories } from '@/lib/data';
import { GITHUB_REPO } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'AI Tools Directory is a hand-curated directory of AI tools across 14 categories — how tools are selected, reviewed, and kept up to date.',
  alternates: {
    canonical: '/about/',
  },
};

export default function AboutPage() {
  const tools = getAllTools();
  const categories = getAllCategories();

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
              Last updated: December 2026
            </p>

            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p>
                AI Tools Directory is a hand-curated guide to AI-powered
                applications. It currently lists {tools.length} tools across{' '}
                {categories.length} categories, including chatbots, image
                generation, video and audio tools, coding assistants, writing
                assistants, design, research, marketing, productivity, education,
                data analysis, and automation.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                What each listing includes
              </h2>
              <p>
                Every tool page gives you a plain-English overview, a list of key
                features, the pricing model (Free, Freemium, Paid, or Free Trial),
                related tags, and a direct link to the tool&apos;s official
                website. Each page also answers common questions such as whether
                the tool is free, who it is for, and which alternatives exist in
                our directory.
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
                  documentation, and reviewed periodically for accuracy.
                </li>
                <li>
                  Listings are editorial: we do not accept payment in exchange
                  for a listing or a &ldquo;featured&rdquo; badge.
                </li>
              </ul>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                What we are not
              </h2>
              <p>
                We do not own or operate any of the listed tools, and we are not
                affiliated with their makers unless stated otherwise. Prices,
                features, and availability change often — always confirm the
                current details on the official website before you buy. Product
                names and logos are trademarks of their respective owners.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Spot something out of date?
              </h2>
              <p>
                We rely on readers to help keep listings accurate. If a tool has
                changed its pricing, moved, or shut down, please let us know on
                our <Link href="/submit" className="text-primary-600 hover:text-primary-700">Submit Tool</Link>{' '}
                or <Link href="/contact" className="text-primary-600 hover:text-primary-700">Contact</Link>{' '}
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
    </>
  );
}
