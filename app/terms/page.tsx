import type { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer } from '@/components';
import { absUrl, CONTACT_EMAIL, SITE_URL } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Terms of Use',
  description:
    'Terms of Use for AI Tools Directory: how you may use the site, information accuracy, third-party links, advertising, intellectual property and liability.',
  path: '/terms/',
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      name: 'Terms of Use',
      url: absUrl('/terms/'),
      description: 'Terms of Use for AI Tools Directory.',
      isPartOf: { '@type': 'WebSite', name: 'AI Tools Directory', url: `${SITE_URL}/` },
      dateModified: '2026-12-26',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Terms of Use', item: absUrl('/terms/') },
      ],
    },
  ],
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-sm p-6 md:p-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Terms of Use
            </h1>
            <p className="text-sm text-gray-500 mb-8">
              Last updated: December 26, 2026
            </p>

            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p>
                These Terms of Use (&ldquo;Terms&rdquo;) govern your use of AI
                Tools Directory at <span className="break-all">{SITE_URL}/</span>{' '}
                (&ldquo;the site&rdquo;). By accessing or using the site, you
                agree to these Terms. If you do not agree, please do not use
                the site.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                What this site is
              </h2>
              <p>
                AI Tools Directory is a free, editorially curated directory of
                AI-powered software, including tool listings, alternatives
                pages, comparisons and buying guides. The site is provided for
                general information only. Nothing on the site is professional,
                legal, financial or technical advice, and no listing or guide is
                a recommendation to purchase any product.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Accuracy and no warranties
              </h2>
              <p>
                We work to keep listings accurate and up to date, but AI
                products change frequently: names, pricing, free-tier limits,
                features and availability can change at any time without notice
                to us. The site and all content are provided on an
                &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis,
                without warranties of any kind, express or implied, including
                accuracy, completeness, merchantability, fitness for a
                particular purpose or non-infringement. Always confirm current
                details on the official website of a tool before signing up,
                paying or relying on it.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Third-party links and trademarks
              </h2>
              <p>
                The site links to external websites operated by third parties
                that we do not own or control. We are not responsible for the
                content, products, services, terms or privacy practices of
                those websites, and a link does not imply endorsement or
                affiliation. Product names, logos and brands shown on the site
                are the property of their respective owners and are used for
                identification purposes only. If you are a rights holder and
                believe a listing is inaccurate or should be removed, please
                contact us — see our{' '}
                <Link href="/contact" className="text-primary-600 hover:text-primary-700">
                  Contact
                </Link>{' '}
                page.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Advertising
              </h2>
              <p>
                The site is supported by display advertising and affiliate
                links, as explained in our{' '}
                <Link href="/privacy" className="text-primary-600 hover:text-primary-700">
                  Privacy Policy
                </Link>
                . Advertisements are served by third parties and do not
                constitute an endorsement by us. Some outbound links to tools
                are affiliate links: if you sign up or purchase through them,
                we may earn a commission at no extra cost to you, and those
                links are disclosed on the pages where they appear. Your
                dealings with any advertiser or tool vendor are solely between
                you and that party.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Acceptable use
              </h2>
              <p>You agree not to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  use the site for any unlawful purpose or in breach of these
                  Terms;
                </li>
                <li>
                  interfere with, disrupt or overload the site or its hosting
                  infrastructure, or attempt to gain unauthorized access;
                </li>
                <li>
                  use automated means to scrape or bulk-download content at a
                  scale that burdens the site, or to generate spam or
                  misleading content;
                </li>
                <li>
                  misrepresent your affiliation with the site or the tools
                  listed on it.
                </li>
              </ul>
              <p>
                You are welcome to link to any page of this site.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Intellectual property
              </h2>
              <p>
                The site&apos;s design, original text, guides, editorial notes
                and compilation are protected by copyright and other laws. You
                may view and share pages for personal, non-commercial use,
                quote short excerpts with clear attribution and a link back to
                the source page, and link to the site. You may not republish
                substantial portions of the site&apos;s original content as
                your own without written permission.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Suggestions and messages
              </h2>
              <p>
                If you send us a suggestion, correction or other message — by
                email or through our public GitHub issue tracker — you grant us
                permission to use it to improve the site without obligation or
                compensation to you. Messages posted in public issues are
                publicly visible. Please do not send us confidential
                information.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Limitation of liability
              </h2>
              <p>
                To the maximum extent permitted by applicable law, AI Tools
                Directory and its operators will not be liable for any
                indirect, incidental, special, consequential or punitive
                damages, or for any loss of profits, revenue, data or goodwill,
                arising from or related to your use of, or inability to use,
                the site or any content on it, or your reliance on any
                information on the site or on any third-party website linked
                from it. Nothing in these Terms limits liability that cannot be
                limited under applicable law.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Changes
              </h2>
              <p>
                We may modify the site or these Terms at any time. Updated
                Terms take effect when posted on this page with a new
                &ldquo;last updated&rdquo; date. Your continued use of the site
                after changes are posted means you accept the updated Terms.
                If any provision of these Terms is found unenforceable, the
                remaining provisions remain in full effect.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Contact
              </h2>
              <p>
                Questions about these Terms can be sent to{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-primary-600 hover:text-primary-700 break-all"
                >
                  {CONTACT_EMAIL}
                </a>{' '}
                or raised on our{' '}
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
