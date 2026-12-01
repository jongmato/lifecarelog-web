import assert from 'node:assert/strict'
import { test } from 'node:test'
import { localizedAlternates, sitemapPaths } from './site-metadata.ts'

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
