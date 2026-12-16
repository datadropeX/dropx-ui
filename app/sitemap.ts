import type { MetadataRoute } from 'next';
import { docs } from '@/lib/navigation';
import { getBlocks, getItems, SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '/',
    '/components/',
    '/blocks/',
    ...docs.map(({ href }) => href),
    ...getItems().map(({ name }) => `/components/${name}/`),
    ...getBlocks().map(({ name }) => `/blocks/${name}/`),
    '/privacy/',
  ].map((path) => ({ url: `${SITE_URL}${path}` }));
}
