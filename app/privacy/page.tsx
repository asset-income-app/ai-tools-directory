import type { Metadata } from 'next';
import Link from 'next/link';
import { Header, Footer } from '@/components';
import { absUrl, CONTACT_EMAIL, SITE_URL } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

const LAST_UPDATED = 'December 26, 2026';

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy',
  description:
    'Privacy policy for AI Tools Directory: what data is processed, how cookies, third-party advertising and affiliate links work, and your privacy choices.',
  path: '/privacy/',
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      name: 'Privacy Policy',
      url: absUrl('/privacy/'),
      description: 'Privacy Policy for AI Tools Directory.',
      isPartOf: { '@type': 'WebSite', name: 'AI Tools Directory', url: `${SITE_URL}/` },
      dateModified: '2026-12-26',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: absUrl('/privacy/') },
      ],
    },
  ],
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
              Last updated: {LAST_UPDATED}
            </p>

            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p>
                AI Tools Directory (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or
                &ldquo;this site&rdquo;) is an independent, static directory of
                AI tools available at{' '}
                <span className="break-all">{SITE_URL}/</span>. This policy
                explains what information is processed when you visit the site,
                how cookies, third-party advertising and affiliate links work
                here, and the
                choices and rights you have.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Who is responsible for your data
              </h2>
              <p>
                AI Tools Directory is operated by the AI Tools Directory
                editorial team, which is the controller responsible for the
                limited processing described in this policy. You can reach us
                by email at{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-primary-600 hover:text-primary-700 break-all"
                >
                  {CONTACT_EMAIL}
                </a>{' '}
                or through our{' '}
                <Link href="/contact" className="text-primary-600 hover:text-primary-700">
                  Contact
                </Link>{' '}
                page.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Information we collect
              </h2>
              <p>
                We do not require accounts, and we do not run registration,
                login or comment features. We collect very little information
                directly:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Hosting logs.</strong> The site is hosted on GitHub
                  Pages. The hosting provider may record standard server logs
                  (such as IP address, browser type, referring page and pages
                  requested) for security and delivery purposes, as described
                  in the{' '}
                  <a
                    href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700"
                  >
                    GitHub Privacy Statement
                  </a>
                  . We do not access or analyze these logs ourselves.
                </li>
                <li>
                  <strong>Messages you send us.</strong> If you email us or
                  open a public issue on our GitHub repository, we receive your
                  email address (or GitHub username) and whatever information
                  you choose to include.
                </li>
                <li>
                  <strong>Advertising and affiliate-related data.</strong> Our
                  advertising and affiliate partners may process data such as
                  cookie identifiers, IP address, approximate location, device
                  and browser information to serve and measure ads and to
                  attribute referrals, as described below.
                </li>
              </ul>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Cookies and similar technologies
              </h2>
              <p>
                This site does not set first-party tracking cookies of its own.
                However, third-party advertising and affiliate partners — such
                as Monetag (ads) and PartnerStack (affiliate links) — may set
                and read cookies, local storage, web beacons and similar
                technologies in your browser when ads are displayed or when
                you click certain outbound links. These technologies help
                deliver ads, limit repetition, measure ad performance, prevent
                fraud and attribute referrals.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Third-party advertising (Monetag)
              </h2>
              <p>
                We display advertisements through third-party advertising
                partners, currently Monetag, which serves in-page push ads
                loaded from its script domains (such as nap5k.com). When ads
                are displayed, Monetag and its partners may set and read
                cookies and similar identifiers in your browser, and process
                information such as your IP address, approximate location,
                device and browser details and the pages you visit, in order to
                deliver and measure ads, limit how often you see them and
                prevent fraud. We do not control these technologies. For
                details, see Monetag&apos;s privacy policy at{' '}
                <a
                  href="https://monetag.com/privacy-policy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700 break-all"
                >
                  monetag.com/privacy-policy
                </a>
                .
              </p>
              <p>
                You can control, block or delete cookies and similar data
                through your browser settings, and you can block third-party
                advertising scripts with an ad blocker or tracking-protection
                settings. Blocking ads or cookies does not prevent you from
                using the directory. Opting out of personalized advertising
                does not necessarily stop ads from being shown — it means they
                may be less relevant to you.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Affiliate links
              </h2>
              <p>
                Some outbound links to tools on this site are affiliate links.
                If you click one and sign up or purchase, the tool vendor may
                pay us a commission. This never costs you extra and never
                affects how we list, describe or rank tools. Affiliate links
                are disclosed on the pages where they appear, and the visible
                link text still points to the tool you are reading about.
              </p>
              <p>
                To attribute referrals, our affiliate network partner (currently
                PartnerStack, which manages the ElevenLabs affiliate program)
                and the tool vendor may set cookies or similar identifiers in
                your browser and process limited technical data such as your IP
                address, device and browser information, the referring page and
                the time of the click. We do not receive the contents of your
                account with the vendor; we only receive referral and
                commission reports. Their handling of your data is governed by
                their own privacy policies:{' '}
                <a
                  href="https://partnerstack.com/policies#privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700 break-all"
                >
                  PartnerStack Privacy Policy
                </a>{' '}
                and the relevant vendor&apos;s privacy policy (for example,{' '}
                <a
                  href="https://elevenlabs.io/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700 break-all"
                >
                  ElevenLabs Privacy Policy
                </a>
                ).
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Analytics
              </h2>
              <p>
                We do not currently use any analytics service on this site. If
                we add one in the future, this policy will be updated to
                describe it before it is enabled.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Legal bases (EEA, UK and Swiss visitors)
              </h2>
              <p>
                Where the GDPR or UK GDPR applies, we rely on: (a) your consent
                where required for advertising and affiliate cookies set by our
                third-party partners, which you can withdraw through your
                browser settings or the partners&apos; own controls; (b) our
                legitimate interests in operating and securing the site,
                measuring aggregate advertising and affiliate performance, and
                responding to messages you send us; and (c) compliance with
                legal obligations where applicable.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Your rights
              </h2>
              <p>
                Depending on where you live, you may have the right to request
                access to, correction of, or deletion of personal information
                we hold, to object to or restrict certain processing, to data
                portability, and to lodge a complaint with your local data
                protection authority. California residents have the right to
                know, delete, correct and opt out of the sale or sharing of
                personal information; we do not sell personal information, and
                you can limit the sharing of cookie data for personalized
                advertising through your browser settings and the partner
                links above.
              </p>
              <p>
                Because we hold almost no personal data ourselves, many
                requests about advertising or affiliate data are best directed
                to the partners named above. For anything else, email us at{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-primary-600 hover:text-primary-700 break-all"
                >
                  {CONTACT_EMAIL}
                </a>{' '}
                and we will respond within a reasonable time, normally within
                30 days.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Data retention
              </h2>
              <p>
                Correspondence you send us is kept only as long as needed to
                handle your request and for a reasonable period afterwards for
                record-keeping. Hosting logs are retained by GitHub according
                to its own policies. Advertising and affiliate data is
                retained by our partners (such as Monetag and PartnerStack)
                according to their policies.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                International transfers
              </h2>
              <p>
                Our hosting provider (GitHub) and advertising and affiliate
                partners (such as Monetag and PartnerStack) operate globally,
                so information they process may be
                transferred to and stored in countries other than yours,
                including the United States. Those providers maintain
                safeguards such as standard contractual clauses as described in
                their privacy statements.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Children&apos;s privacy
              </h2>
              <p>
                This site is not directed to children under 13 (or under 16 in
                the EEA and UK), and we do not knowingly collect personal
                information from children. If you believe a child has sent us
                personal information, please contact us so we can delete it.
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
                date. Significant changes will be highlighted on the page.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 pt-2">
                Contact
              </h2>
              <p>
                Questions about this policy can be sent to{' '}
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
