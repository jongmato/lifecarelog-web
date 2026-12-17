import type { Metadata } from 'next'

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://lifecarelog.co.kr'
export const BLOG_URL = 'https://blog.lifecarelog.co.kr'
export const MADILOG_URL = 'https://madilog.lifecarelog.co.kr/'
export const localePrefixes = { ko: '', en: '/en', ja: '/ja' } as const
export type SiteLocale = keyof typeof localePrefixes

const translatedPaths = ['', '/services'] as const
type TranslatedPath = (typeof translatedPaths)[number]

export function localizedAlternates(locale: SiteLocale, path: TranslatedPath) {
  const languages = {
    ko: path || '/',
    en: `/en${path}`,
    ja: `/ja${path}`,
    'x-default': path || '/',
  }
  return { canonical: languages[locale], languages }
}

export function sitemapPaths() {
  return [
    ...translatedPaths.flatMap((path) => Object.values(localePrefixes).map((prefix) => `${prefix}${path}` || '/')),
    '/pricing', '/library', '/library/blog-prompts-10', '/privacy', '/terms', '/plan-t/privacy', '/plan-t/terms',
  ]
}

export function shareCard(locale: SiteLocale, url: string, title: string, description: string): Pick<Metadata, 'openGraph' | 'twitter'> {
  return {
    openGraph: {
      title,
      description,
      url,
      siteName: 'LifeCareLog',
      type: 'website',
      locale: { ko: 'ko_KR', en: 'en_US', ja: 'ja_JP' }[locale],
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'LifeCareLog — Small things, better days.' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png'] },
  }
}

export function landingMetadata(locale: SiteLocale, path: TranslatedPath, title: string, description: string): Metadata {
  const alternates = localizedAlternates(locale, path)
  return { title, description, alternates, ...shareCard(locale, alternates.canonical, title, description) }
}
