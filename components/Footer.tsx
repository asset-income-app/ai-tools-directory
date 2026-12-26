import Link from 'next/link';
import AdSlot from './AdSlot';
import { GITHUB_REPO } from '@/lib/site';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <span className="text-2xl">🤖</span>
              <span className="text-xl font-bold text-white">
                AI Tools Directory
              </span>
            </Link>
            <p className="text-sm text-gray-400">
              Discover the best AI tools for your needs. A hand-curated
              directory of AI-powered applications and services.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/category/chatbots" className="hover:text-white">
                  Chatbots
                </Link>
              </li>
              <li>
                <Link href="/category/image-generation" className="hover:text-white">
                  Image Generation
                </Link>
              </li>
              <li>
                <Link href="/category/video-generation" className="hover:text-white">
                  Video Generation
                </Link>
              </li>
              <li>
                <Link href="/category/code-assistant" className="hover:text-white">
                  Code Assistant
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-blue-400 hover:text-blue-300">
                  View All →
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Tools */}
          <div>
            <h3 className="text-white font-semibold mb-4">Popular Tools</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/tool/chatgpt" className="hover:text-white">
                  ChatGPT
                </Link>
              </li>
              <li>
                <Link href="/tool/midjourney" className="hover:text-white">
                  Midjourney
                </Link>
              </li>
              <li>
                <Link href="/tool/dalle-3" className="hover:text-white">
                  DALL-E 3
                </Link>
              </li>
              <li>
                <Link href="/tool/github-copilot" className="hover:text-white">
                  GitHub Copilot
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-white">
                  AI Tool Guides
                </Link>
              </li>
              <li>
                <Link href="/free-ai-tools" className="hover:text-white">
                  Free AI Tools
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-white">
                  AI Tool Comparisons
                </Link>
              </li>
              <li>
                <Link href="/submit" className="hover:text-white">
                  Submit Tool
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div>
              <p className="text-sm text-gray-400">
                © {currentYear} AI Tools Directory. All rights reserved.
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Some outbound links are affiliate links — we may earn a
                commission at no extra cost to you.
              </p>
            </div>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a
                href={GITHUB_REPO}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* AdSense footer banner (renders only when configured) */}
      <AdSlot format="horizontal" wrapperClassName="bg-gray-800 py-4" />
    </footer>
  );
}
