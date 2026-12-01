import type { MetadataRoute } from 'next'
import { SITE_URL, sitemapPaths } from '@/lib/site-metadata'

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapPaths().map((path) => ({ url: new URL(path, SITE_URL).href }))
}
