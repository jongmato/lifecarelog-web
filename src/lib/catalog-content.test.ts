import { test } from 'node:test'
import assert from 'node:assert/strict'
import { selectPortfolio, type Product } from './products.ts'
import { llmsText, productLinks } from './catalog-content.ts'

test('only public portfolio products appear in crawler-readable links', () => {
  const entries: Product[] = [
    { id: 'visible', href: 'https://visible.example.com/', icon: '/icon.png', status: 'site_live' },
    { id: 'secret', href: 'https://secret.example.com/', icon: '/icon.png', status: 'draft' },
  ]
  const items = productLinks(selectPortfolio(entries).all, (id, key) => `${id} ${key}`)
  assert.equal(items.length, 1)
  assert.match(llmsText(items), /\[visible name\]\(https:\/\/visible\.example\.com\/\)/)
  assert.doesNotMatch(llmsText(items), /secret\.example/)
})
