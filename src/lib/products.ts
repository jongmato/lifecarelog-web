import { MADILOG_URL } from './site-metadata.ts'

export type Product = {
  id: string
  href: string
  /** Address per language when it differs from `href`. */
  hrefs?: Partial<Record<string, string>>
  icon: string
  /** sample_live = the site is public but its content is a preview edition. */
  status: 'site_live' | 'app_live' | 'sample_live' | 'draft'
  featured?: boolean
  supportHref?: string
  storeHref?: string
  /** Languages the product can actually be used in. Missing = all. */
  locales?: readonly string[]
  /** Real screens from the product, in the visitor's language where there is one. */
  shots?: (locale: string) => string[]
}

// `ct` lets App Store Connect count visits that came from this site.
const appStore = (path: string) => `https://apps.apple.com/${path}?pt=129393946&ct=lcl-home&mt=8`

const KPEEK_URL = 'https://kpeek.lifecarelog.co.kr/'

export const products: readonly Product[] = [
  { id: 'madilog', href: MADILOG_URL, icon: '/madilog-mark.svg', status: 'app_live', featured: true, supportHref: `${MADILOG_URL}support/`, storeHref: appStore('app/id6840080213'), hrefs: { en: appStore('app/id6840080213'), ja: appStore('app/id6840080213') }, shots: locale => [1, 2].map(n => `/products/madilog-${locale}-${n}.webp`) },
  { id: 'wedday', href: 'https://wedday.lifecarelog.co.kr/', icon: '/wedday-mark.svg', status: 'app_live', storeHref: appStore('kr/app/id6843613536'), locales: ['ko'], shots: () => ['/products/wedday.webp'] },
  { id: 'kpeek', href: KPEEK_URL, hrefs: { ko: `${KPEEK_URL}ko/`, en: `${KPEEK_URL}en/`, ja: `${KPEEK_URL}ja/` }, icon: '/kpeek-mark.svg', status: 'site_live', shots: locale => [`/products/kpeek-${locale}.webp`] },
  { id: 'planq', href: 'https://planq.lifecarelog.co.kr/', icon: '/planq-mark.png', status: 'sample_live', locales: ['ko'] },
]

/** The product page in the visitor's language. Madilog's own site is Korean only, so other languages go to the App Store. */
export const productUrl = (product: Product, locale: string) => product.hrefs?.[locale] ?? product.href

export function selectPortfolio(entries: readonly Product[] = products, locale = 'ko') {
  const all = entries.filter(product => product.status !== 'draft' && (!product.locales || product.locales.includes(locale)))
  const featured = all.find(product => product.featured) ?? all[0]
  const more = all.filter(product => product !== featured).slice(0, 3)
  return { featured, more, all }
}
