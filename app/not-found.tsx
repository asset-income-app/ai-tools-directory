import Link from 'next/link';
import { Header, Footer } from '@/components';

export const metadata = {
  title: 'Page Not Found',
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-6xl mb-4" aria-hidden="true">
            🔍
          </div>
          <p className="text-sm font-semibold text-primary-600 uppercase tracking-wide mb-2">
            404
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Page Not Found
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            The page you are looking for does not exist or may have moved. Try
            one of these instead:
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <Link
              href="/"
              className="px-5 py-2.5 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/categories"
              className="px-5 py-2.5 bg-white text-primary-600 border-2 border-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
            >
              All categories
            </Link>
            <Link
              href="/guides"
              className="px-5 py-2.5 bg-white text-primary-600 border-2 border-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
            >
              AI tool guides
            </Link>
            <Link
              href="/free-ai-tools"
              className="px-5 py-2.5 bg-white text-primary-600 border-2 border-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
            >
              Free AI tools
            </Link>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 text-left">
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              Popular destinations
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              <li>
                <Link href="/compare" className="text-primary-600 hover:text-primary-700 font-medium">
                  Head-to-head comparisons →
                </Link>
              </li>
              <li>
                <Link href="/trending" className="text-primary-600 hover:text-primary-700 font-medium">
                  Featured AI tools →
                </Link>
              </li>
              <li>
                <Link href="/new" className="text-primary-600 hover:text-primary-700 font-medium">
                  New AI tools →
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-primary-600 hover:text-primary-700 font-medium">
                  About this directory →
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-primary-600 hover:text-primary-700 font-medium">
                  Contact us →
                </Link>
              </li>
              <li>
                <Link href="/submit" className="text-primary-600 hover:text-primary-700 font-medium">
                  Submit a tool →
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
