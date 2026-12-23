import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL, absUrl } from './site';

export interface OgImage {
  url: string;
  width?: number;
  height?: number;
  alt?: string;
}

export const DEFAULT_OG_IMAGE: OgImage = {
  url: `${SITE_URL}/og-image.png`,
  width: 1200,
  height: 630,
  alt: SITE_NAME,
};

interface PageMetadataInput {
  /** Page title. When useTemplate is true it is rendered as "<title> | AI Tools Directory". */
  title: string;
  description: string;
  /** Site-relative path with trailing slash, e.g. "/about/". Also used as canonical URL. */
  path: string;
  /** Set false to use the title as-is (keeps titles under ~60 chars). Default true. */
  useTemplate?: boolean;
  image?: OgImage;
}

/**
 * Builds complete metadata (title, canonical, Open Graph, Twitter) for a page.
 * Next.js shallow-merges metadata, so pages that omit openGraph inherit the
 * root layout's og:url — always go through this helper for static pages.
 */
export function pageMetadata({
  title,
  description,
  path,
  useTemplate = true,
  image,
}: PageMetadataInput): Metadata {
  const ogImage = image ?? DEFAULT_OG_IMAGE;
  const socialTitle = useTemplate ? `${title} | ${SITE_NAME}` : title;
  const url = absUrl(path);

  return {
    title: useTemplate ? title : { absolute: title },
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url,
      siteName: SITE_NAME,
      title: socialTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [ogImage.url],
    },
  };
}
