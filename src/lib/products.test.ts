import assert from 'node:assert/strict'
import { test } from 'node:test'
import { products, selectPortfolio, type Product } from './products.ts'

const fixture = (id: string, featured = false, status: Product['status'] = 'site_live'): Product => ({ id, href: `https://${id}.example.com/`, icon: '/icon.png', status, featured })

test('the real catalog contains only verified product introduction links', () => {
  const portfolio = selectPortfolio(products)
  assert.equal(portfolio.featured?.id, 'madilog')
  assert.deepEqual(portfolio.all.map(p => p.id), ['madilog', 'wedday', 'kpeek'])
  assert.equal(portfolio.featured?.href, 'https://madilog.lifecarelog.co.kr/')
  assert.deepEqual(portfolio.more.map(p => p.href), ['https://wedday.lifecarelog.co.kr/', 'https://kpeek.lifecarelog.co.kr/'])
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
  const { all } = selectPortfolio()
  assert.equal(new Set(all.map(product => product.id)).size, all.length)
  for (const locale of ['ko', 'en', 'ja']) {
    const messages = JSON.parse(readFileSync(new URL(`../../messages/${locale}.json`, import.meta.url), 'utf8'))
    for (const product of all) {
      assert.equal(new URL(product.href).protocol, 'https:')
      for (const key of ['name', 'category', 'tagline', 'description', 'link']) {
        assert.ok(messages.work[product.id]?.[key], `${locale}:${product.id}.${key}`)
      }
      assert.ok(messages.work[product.status])
    }
  }
})
