'use client';

import Link from 'next/link';
import { useState } from 'react';
import SearchBar from './SearchBar';
import AdSlot from './AdSlot';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl">🤖</span>
            <span className="text-xl font-bold text-gray-900">
              AI Tools Directory
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            <Link
              href="/categories"
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              Categories
            </Link>
            <Link
              href="/guides"
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              Guides
            </Link>
            <Link
              href="/compare"
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              Compare
            </Link>
            <Link
              href="/trending"
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              Featured
            </Link>
            <Link
              href="/new"
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              New Tools
            </Link>
          </nav>

          {/* Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-xs xl:max-w-md mx-4 xl:mx-6">
            <SearchBar />
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
            aria-label="Toggle menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Search */}
        <div className="lg:hidden pb-3">
          <SearchBar />
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-gray-200">
            <Link
              href="/categories"
              className="block py-2 text-gray-600 hover:text-gray-900"
            >
              Categories
            </Link>
            <Link
              href="/guides"
              className="block py-2 text-gray-600 hover:text-gray-900"
            >
              Guides
            </Link>
            <Link
              href="/compare"
              className="block py-2 text-gray-600 hover:text-gray-900"
            >
              Compare
            </Link>
            <Link
              href="/free-ai-tools"
              className="block py-2 text-gray-600 hover:text-gray-900"
            >
              Free AI Tools
            </Link>
            <Link
              href="/trending"
              className="block py-2 text-gray-600 hover:text-gray-900"
            >
              Featured
            </Link>
            <Link
              href="/new"
              className="block py-2 text-gray-600 hover:text-gray-900"
            >
              New Tools
            </Link>
            <Link
              href="/about"
              className="block py-2 text-gray-600 hover:text-gray-900"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="block py-2 text-gray-600 hover:text-gray-900"
            >
              Contact
            </Link>
          </nav>
        )}
      </div>

      {/* AdSense banner (renders only when NEXT_PUBLIC_ADSENSE_CLIENT is configured) */}
      <AdSlot format="horizontal" wrapperClassName="bg-gray-50 py-2 border-t border-gray-100" />
    </header>
  );
}
