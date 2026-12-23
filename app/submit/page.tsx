import type { Metadata } from 'next';
import { Header, Footer } from '@/components';
import { GITHUB_REPO } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

const NEW_ISSUE_URL = `${GITHUB_REPO}/issues/new`;

export const metadata: Metadata = pageMetadata({
  title: 'Submit a Tool',
  description:
    'How to suggest a new AI tool for the directory, or report corrections to an existing listing. Listings are editorial — no paid placement.',
  path: '/submit/',
});

export default function SubmitPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-sm p-6 md:p-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">
              Submit a Tool
            </h1>

            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p>
                Suggestions are welcome. We accept submissions through our GitHub
                issue tracker so that every change is public and traceable.
              </p>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                  Suggest a new tool
                </h2>
                <p className="mb-3">
                  Open an issue titled &ldquo;[Tool Suggestion] Tool
                  Name&rdquo; and include:
                </p>
                <ul className="list-disc pl-6 space-y-1 mb-4">
                  <li>Tool name and official website URL</li>
                  <li>Suggested category (from our 14 categories)</li>
                  <li>Pricing model: Free, Freemium, Paid, or Free Trial</li>
                  <li>A short description and key features</li>
                </ul>
                <a
                  href={NEW_ISSUE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-5 py-2.5 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                >
                  Open New Issue
                </a>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                  Report a correction
                </h2>
                <p className="mb-3">
                  Found wrong pricing, a dead link, or outdated features? Open
                  an issue titled &ldquo;[Correction] Tool Name&rdquo; and tell
                  us what should change.
                </p>
                <a
                  href={NEW_ISSUE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-5 py-2.5 bg-white text-primary-600 border-2 border-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
                >
                  Report a Correction
                </a>
              </div>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                What we look for
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>A working product with a live official website</li>
                <li>Genuine AI capabilities (not just a passing AI mention)</li>
                <li>A clear use case that fits one of our categories</li>
              </ul>

              <p>
                Listings are editorial. We do not accept payment for inclusion or
                for &ldquo;featured&rdquo; placement.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
