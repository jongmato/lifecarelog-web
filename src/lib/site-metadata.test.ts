import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { landingMetadata, localizedAlternates, shareCard, sitemapPaths } from './site-metadata.ts'

test('each translated page uses its own canonical and links to reciprocal languages', () => {
  assert.deepEqual(localizedAlternates('ja', '/services'), {
    canonical: '/ja/services',
    languages: { ko: '/services', en: '/en/services', ja: '/ja/services', 'x-default': '/services' },
  })
  assert.equal(localizedAlternates('ko', '').canonical, '/')
})

test('sitemap lists translated pages and canonical paths for Korean-only content', () => {
  const paths = sitemapPaths()
  assert.equal(new Set(paths).size, paths.length)
  for (const path of ['/ja', '/ja/services', '/pricing', '/library/blog-prompts-10']) {
    assert.ok(paths.includes(path), path)
  }
  assert.ok(!paths.some((path) => /\/work$|^\/ko(?:\/|$)|^\/en\/privacy$|^\/plan-[bclt](?:\/|$)/.test(path)))
})


test('social sharing metadata matches the real 1200 by 630 PNG', () => {
  const png = readFileSync(new URL('../../public/og-image.png', import.meta.url))
  assert.equal(png.subarray(1, 4).toString(), 'PNG')
  const width = png.readUInt32BE(16)
  const height = png.readUInt32BE(20)
  assert.deepEqual([width, height], [1200, 630])
  const metadata = landingMetadata('ko', '', 'LifeCareLog', 'Brand description')
  assert.deepEqual(metadata.openGraph?.images, [{ url: '/og-image.png', width, height, alt: 'LifeCareLog — Small things, better days.' }])
  assert.deepEqual(metadata.twitter?.images, ['/og-image.png'])
})

test('Korean-only documents (pricing, library, policies) get the same share card as landing pages', () => {
  const card = shareCard('ko', '/pricing', '웹 서비스 제작 요금 — LifeCareLog', '요금 안내')
  assert.equal(card.openGraph?.url, '/pricing')
  assert.equal(card.openGraph?.title, '웹 서비스 제작 요금 — LifeCareLog')
  assert.deepEqual(card.openGraph?.images, landingMetadata('ko', '', 't', 'd').openGraph?.images)
  assert.equal((card.twitter as { card?: string }).card, 'summary_large_image')
  for (const page of ['pricing', 'library', 'privacy', 'terms']) {
    const src = readFileSync(new URL(`../app/[locale]/${page}/page.tsx`, import.meta.url), 'utf8')
    assert.doesNotMatch(src, /— LifeCareLog — LifeCareLog/, `${page}: brand twice in title`)
  }
  assert.match(readFileSync(new URL('../shared/components/states/original-document-notice.tsx', import.meta.url), 'utf8'), /shareCard\(/)
})

test('robots: one rule opens the public pages to every bot and keeps /api/ closed', () => {
  const src = readFileSync(new URL('../app/robots.ts', import.meta.url), 'utf8')
  assert.match(src, /rules: \{ userAgent: '\*', allow: '\/', disallow: '\/api\/' \}/)
})

test('KPEEK blurb names only what works without an account (no stamps or travel log)', () => {
  for (const locale of ['ko', 'en', 'ja']) {
    const m = JSON.parse(readFileSync(new URL(`../../messages/${locale}.json`, import.meta.url), 'utf8'))
    const blocks: unknown[] = []
    const walk = (o: unknown) => { if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) { if (k === 'kpeek') blocks.push(v); walk(v) } }
    walk(m)
    assert.ok(blocks.length > 0, `${locale}: kpeek block`)
    const kpeek = JSON.stringify(blocks)
    assert.doesNotMatch(kpeek, /도장|여행 기록|スタンプ|旅の記録|[Ss]tamp|travel log/, locale)
  }
})

test('product canonicals and alternates include only editions of that product', async () => {
  const { productAlternates } = await import('./site-metadata.ts')
  const { products } = await import('./products.ts')
  const wedday = products.find(product => product.id === 'wedday')!
  const madilog = products[0]
  assert.deepEqual(productAlternates(wedday, 'ko'), { canonical: '/services/wedday' })
  assert.equal(productAlternates(madilog, 'ja').languages?.ja, '/ja/services/madilog')
  assert.ok(sitemapPaths().includes('/services/boknyang'))
  assert.ok(!sitemapPaths().includes('/services/endshot'))
  assert.ok(!sitemapPaths().includes('/en/services/wedday'))
})
