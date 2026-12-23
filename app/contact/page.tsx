import type { Metadata } from 'next';
import { Header, Footer } from '@/components';
import { absUrl, GITHUB_REPO, SITE_URL, CONTACT_EMAIL } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Contact',
  description:
    'Contact AI Tools Directory by email or GitHub for corrections, removal requests, tool suggestions, or general questions.',
  path: '/contact/',
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ContactPage',
      name: 'Contact AI Tools Directory',
      url: absUrl('/contact/'),
      description: 'How to contact the AI Tools Directory editorial team.',
      isPartOf: { '@type': 'WebSite', name: 'AI Tools Directory', url: `${SITE_URL}/` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Contact', item: absUrl('/contact/') },
      ],
    },
  ],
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
                We welcome corrections, removal requests, tool suggestions and
                general questions about AI Tools Directory. You can reach the
                editorial team by email or through our public GitHub issue
                tracker.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
                  <h2 className="text-lg font-semibold text-gray-900 mb-2">
                    Email us
                  </h2>
                  <p className="text-sm text-gray-600 mb-3">
                    Best for private or sensitive requests, including removal
                    and legal inquiries.
                  </p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-primary-600 hover:text-primary-700 font-semibold break-all"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
                  <h2 className="text-lg font-semibold text-gray-900 mb-2">
                    Open an issue
                  </h2>
                  <p className="text-sm text-gray-600 mb-3">
                    Public and traceable — good for corrections and tool
                    suggestions.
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
                <li>
                  <strong>Corrections to guides or comparisons:</strong> tell us
                  which page and what should change.
                </li>
              </ul>

              <p>
                We review reports as quickly as we can and update the directory
                accordingly. We aim to reply to emails within a few business
                days; genuine removal requests from tool owners are handled as
                a priority. Please include the page URL and, where possible, a
                link to the official source that shows the correct information.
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
