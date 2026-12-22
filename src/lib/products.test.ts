import assert from 'node:assert/strict'
import { test } from 'node:test'
import { productUrl, products, selectPortfolio, type Product } from './products.ts'

const fixture = (id: string, featured = false, status: Product['status'] = 'site_live'): Product => ({ id, href: `https://${id}.example.com/`, icon: '/icon.png', status, featured })

test('Korean visitors see the published catalog and announced app, other languages only what they can use', () => {
  const ko = selectPortfolio(products, 'ko')
  assert.equal(ko.featured?.id, 'madilog')
  assert.deepEqual(ko.all.map(p => p.id), ['madilog', 'wedday', 'kpeek', 'planq', 'endshot', 'boknyang'])
  assert.equal(ko.all.find(p => p.id === 'planq')?.status, 'site_live')
  assert.equal(ko.all.find(p => p.id === 'boknyang')?.status, 'coming_soon')
  for (const locale of ['en', 'ja']) assert.deepEqual(selectPortfolio(products, locale).all.map(p => p.id), ['madilog', 'kpeek'], locale)
})

test('every picture a product card asks for exists', async () => {
  const { existsSync } = await import('node:fs')
  for (const locale of ['ko', 'en', 'ja']) {
    for (const product of selectPortfolio(products, locale).all) {
      assert.ok(existsSync(new URL(`../../public${product.icon}`, import.meta.url)), product.icon)
      for (const shot of product.shots?.(locale) ?? []) assert.ok(existsSync(new URL(`../../public${shot}`, import.meta.url)), shot)
    }
  }
})

test('portfolio grows without exposing drafts or duplicating the featured product', () => {
  const many = Array.from({ length: 12 }, (_, i) => fixture(`product-${i}`, i === 5))
  const portfolio = selectPortfolio([fixture('draft', true, 'draft'), ...many])
  assert.equal(portfolio.featured?.id, 'product-5')
  assert.equal(portfolio.all.length, 12)
  assert.equal(portfolio.more.length, 3)
  assert.deepEqual(portfolio.more.map(p => p.id), ['product-0', 'product-1', 'product-2'])
  assert.ok(!portfolio.all.some(p => p.id === 'draft'))
})

test('zero public products and unfeatured additions remain valid', () => {
  assert.deepEqual(selectPortfolio([fixture('draft', true, 'draft')]), { featured: undefined, more: [], all: [] })
  assert.equal(selectPortfolio([fixture('first'), fixture('second')]).featured?.id, 'first')
  assert.deepEqual(selectPortfolio([fixture('first'), fixture('second')]).more.map(p => p.id), ['second'])
})

test('every public product has complete copy in all locales', async () => {
  const { readFileSync } = await import('node:fs')
  assert.equal(new Set(products.map(product => product.id)).size, products.length)
  for (const locale of ['ko', 'en', 'ja']) {
    const messages = JSON.parse(readFileSync(new URL(`../../messages/${locale}.json`, import.meta.url), 'utf8'))
    for (const product of selectPortfolio(products, locale).all) {
      if (product.href) assert.equal(new URL(product.href).protocol, 'https:')
      for (const key of ['name', 'category', 'description', 'link', ...(product.shots ? ['tagline', 'shotAlt'] : [])]) {
        assert.ok(messages.work[product.id]?.[key], `${locale}:${product.id}.${key}`)
      }
      assert.ok(messages.work[product.status])
    }
  }
})

test('product links keep the language the visitor chose', () => {
  const url = (id: string, locale: string) => productUrl(products.find(p => p.id === id)!, locale)
  for (const locale of ['ko', 'en', 'ja']) assert.equal(url('kpeek', locale), `https://kpeek.lifecarelog.co.kr/${locale}/`)
  assert.equal(url('madilog', 'ko'), 'https://madilog.lifecarelog.co.kr/')
  // The Madilog site has no English or Japanese front page; the App Store page has both.
  for (const locale of ['en', 'ja']) assert.match(url('madilog', locale) ?? '', /^https:\/\/apps\.apple\.com\//)
})

test('product guide structured data matches the readable FAQ in each supported locale', async () => {
  const { productGuide, productSchema } = await import('./product-guides.ts')
  for (const locale of ['ko', 'en', 'ja'] as const) {
    for (const product of selectPortfolio(products, locale).all) {
      const guide = productGuide(product.id, locale)
      assert.ok(guide, `${locale}/${product.id}`)
      assert.ok(guide.faq.length >= 3 && guide.faq.length <= 5)
      const graph = JSON.parse(JSON.stringify(productSchema({
        ...guide, id: product.id, name: product.id, canonical: 'https://lifecarelog.co.kr/services/test', locale,
      })))['@graph']
      const expected = ['madilog', 'wedday', 'boknyang'].includes(product.id) ? 'SoftwareApplication' : 'WebApplication'
      assert.equal(graph[0]['@type'], expected)
      assert.equal(graph[0].inLanguage, locale)
      assert.deepEqual(graph[1].mainEntity.map((item: { name: string; acceptedAnswer: { text: string } }) =>
        [item.name, item.acceptedAnswer.text]), guide.faq)
    }
  }
})
