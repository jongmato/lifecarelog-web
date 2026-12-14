import { MADILOG_URL } from './site-metadata.ts'

export type Product = {
  id: string
  href: string
  icon: string
  status: 'site_live' | 'app_live' | 'draft'
  featured?: boolean
  supportHref?: string
}

// A public entry means its introduction site is public, not that its app is released.
export const products: readonly Product[] = [
  { id: 'madilog', href: MADILOG_URL, icon: '/madilog-mark.svg', status: 'site_live', featured: true, supportHref: `${MADILOG_URL}support/` },
  { id: 'wedday', href: 'https://wedday.lifecarelog.co.kr/', icon: '/wedday-mark.svg', status: 'app_live' },
  { id: 'kpeek', href: 'https://kpeek.lifecarelog.co.kr/', icon: '/kpeek-mark.svg', status: 'site_live' },
]

export function selectPortfolio(entries: readonly Product[] = products) {
  const all = entries.filter(product => product.status === 'site_live' || product.status === 'app_live')
  const featured = all.find(product => product.featured) ?? all[0]
  const more = all.filter(product => product !== featured).slice(0, 3)
  return { featured, more, all }
}
