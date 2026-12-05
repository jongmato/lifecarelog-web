import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { landingMetadata, localizedAlternates, sitemapPaths } from './site-metadata.ts'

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
  for (const path of ['/ja', '/ja/services', '/pricing', '/library/blog-prompts-10', '/plan-t/privacy']) {
    assert.ok(paths.includes(path), path)
  }
  assert.ok(!paths.some((path) => /^\/ko(?:\/|$)|^\/en\/privacy$|^\/plan-[bcl](?:\/|$)/.test(path)))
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
