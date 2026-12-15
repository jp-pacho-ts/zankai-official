import type { MetadataRoute } from 'next';
import { SITE_URL } from './site-url';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/work', '/services', '/about', '/contact'].map((p) => ({ url: SITE_URL + p }));
}
