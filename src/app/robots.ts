import type { MetadataRoute } from 'next'

import { SITE_URL } from '@/lib/site-metadata'

// Every search and AI bot may read the public pages (owner, 12-21: people ask AI, so none are turned away).
// One rule on purpose: a bot that is named in its own group ignores the "*" group.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
