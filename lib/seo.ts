import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';

/** Title, description, canonical address and share picture of a page. picture is a name from lib/share.ts. */
export function pageMeta({ title, description, path, picture = 'home' }: { title?: string; description: string; path: string; picture?: string }): Metadata {
  const name = title ? `${title} | DropX UI` : 'DropX UI: free React components with soft 3D depth';
  const image = { url: `${SITE_URL}/og/${picture}.png`, width: 1200, height: 630, alt: name };
  return {
    ...(title && { title }),
    description,
    alternates: { canonical: `${SITE_URL}${path}` },
    openGraph: { type: 'website', siteName: 'DropX UI', locale: 'en_US', url: `${SITE_URL}${path}`, title: name, description, images: [image] },
    twitter: { card: 'summary_large_image', title: name, description, images: [image] },
  };
}
