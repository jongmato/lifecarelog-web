import type { MetadataRoute } from 'next'
import { products } from '@/lib/products'
import { SITE_URL, productAlternates, sitemapPaths, localizedAlternates, type SiteLocale } from '@/lib/site-metadata'

// Reviewed content date for the catalog and its introduction on the homepage.
const CATALOG_UPDATED = '2026-12-22'
const documentUpdates: Record<string, string> = {
  '/pricing': '2026-12-17',
  '/library': '2026-12-05',
  '/library/blog-prompts-10': '2026-12-05',
  '/privacy': '2026-12-21',
  '/terms': '2026-12-05',
}

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapPaths().map(path => {
    const match = /^(?:\/(en|ja))?(?:\/services(?:\/([^/]+))?|\/?)$/.exec(path)
    const locale = (match?.[1] ?? 'ko') as SiteLocale
    const product = products.find(item => item.id === match?.[2])
    const languages = product
      ? productAlternates(product, locale).languages
      : match ? localizedAlternates(locale, path.includes('/services') ? '/services' : '').languages : undefined
    return {
      url: new URL(path, SITE_URL).href,
      lastModified: match ? CATALOG_UPDATED : documentUpdates[path],
      ...(languages ? {
        alternates: { languages: Object.fromEntries(Object.entries(languages).map(([lang, href]) => [lang, new URL(href, SITE_URL).href])) },
      } : {}),
    }
  })
}
