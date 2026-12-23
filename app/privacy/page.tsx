import type { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer } from '@/components';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy policy for AI Tools Directory: what data is collected, how cookies and third-party advertising (Google AdSense) are used, and your choices.',
  alternates: {
    canonical: '/privacy/',
  },
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-sm p-6 md:p-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Privacy Policy
            </h1>
            <p className="text-sm text-gray-500 mb-8">
              Last updated: December 2026
            </p>

            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p>
                AI Tools Directory (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or
                &ldquo;this site&rdquo;) is a static directory of AI tools. This
                policy explains what information is processed when you visit the
                site and how cookies and advertising work here.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Information we collect
              </h2>
              <p>
                We do not require accounts, and we do not run registration or
                contact forms. The site is hosted on GitHub Pages; the hosting
                provider may record standard server logs (such as IP address,
                browser type, and pages requested) as described in the{' '}
                <a
                  href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700"
                >
                  GitHub Privacy Statement
                </a>
                .
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Cookies and advertising
              </h2>
              <p>
                We display advertisements through third-party advertising
                partners such as Google AdSense. Third-party vendors, including
                Google, use cookies to serve ads based on your prior visits to
                this website or other websites. Google&apos;s use of advertising
                cookies enables it and its partners to serve ads based on your
                visits to this site and/or other sites on the Internet.
              </p>
              <p>
                You may opt out of personalized advertising by visiting{' '}
                <a
                  href="https://www.google.com/settings/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700"
                >
                  Google Ads Settings
                </a>
                , or opt out of third-party vendors&apos; use of cookies for
                personalized advertising at{' '}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700"
                >
                  www.aboutads.info/choices
                </a>
                . Third-party advertising partners may also use web beacons or
                similar technologies to measure ad performance.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Analytics
              </h2>
              <p>
                We do not currently use any analytics service on this site. If we
                add one in the future, this policy will be updated to describe
                it.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                External links
              </h2>
              <p>
                Listings link to external websites that we do not control. Once
                you leave this site, the privacy policies and terms of the
                destination website apply. We encourage you to review them.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Changes to this policy
              </h2>
              <p>
                We may update this policy from time to time. Changes will be
                posted on this page with an updated &ldquo;last updated&rdquo;
                date.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Contact
              </h2>
              <p>
                Questions about this policy can be raised on our{' '}
                <Link href="/contact" className="text-primary-600 hover:text-primary-700">
                  Contact
                </Link>{' '}
                page.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
