import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AI Tools Directory - Find the Best AI Tools for Your Needs',
  description: 'Discover and explore the best AI tools for content creation, image generation, video production, coding assistance, and more. Comprehensive directory of AI-powered applications.',
  keywords: 'AI tools, artificial intelligence, machine learning, AI directory, AI applications, ChatGPT alternatives, AI image generators, AI writing tools',
  authors: [{ name: 'AI Tools Directory' }],
  creator: 'AI Tools Directory',
  publisher: 'AI Tools Directory',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://ai-tools-directory.com',
    siteName: 'AI Tools Directory',
    title: 'AI Tools Directory - Find the Best AI Tools',
    description: 'Discover and explore the best AI tools for content creation, image generation, video production, and more.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'AI Tools Directory',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Tools Directory',
    description: 'Discover the best AI tools for your needs',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
          crossOrigin="anonymous"
        />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}