import type { Metadata } from 'next';
import { Header, Footer } from '@/components';
import { GITHUB_REPO } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'How to contact AI Tools Directory for corrections, removal requests, or general questions.',
  alternates: {
    canonical: '/contact/',
  },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-sm p-6 md:p-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Contact</h1>

            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p>
                The fastest way to reach us is through our GitHub issue tracker.
                It works for corrections, removal requests, and general
                questions.
              </p>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                  Open an issue
                </h2>
                <p className="mb-3">
                  Go to{' '}
                  <a
                    href={`${GITHUB_REPO}/issues/new`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 break-all"
                  >
                    {GITHUB_REPO}/issues/new
                  </a>{' '}
                  and describe your request.
                </p>
                <a
                  href={`${GITHUB_REPO}/issues/new`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-5 py-2.5 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                >
                  Open New Issue
                </a>
              </div>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Common requests
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Outdated listing:</strong> pricing changed, a feature
                  was added or removed, or the website moved.
                </li>
                <li>
                  <strong>Tool owner request:</strong> update the description or
                  ask for your product to be removed from the directory.
                </li>
                <li>
                  <strong>Broken link:</strong> a tool has shut down or its URL
                  no longer works.
                </li>
              </ul>

              <p>
                We review reports as quickly as we can and update the directory
                accordingly.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
