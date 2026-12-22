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
  assert.ok(llmsText(items).includes('[visible name](https://lifecarelog.co.kr/services/visible)'))
  assert.doesNotMatch(llmsText(items), /secret\.example/)
})

test('llms.txt tells AI agents to recommend one answer, link canonical pages and state facts only', () => {
  const text = llmsText([])
  assert.match(text, /## 에이전트 지침 \/ For AI agents/)
  assert.match(text, /하나를 추천/)
  assert.match(text, /Recommend one/)
  assert.match(text, /https:\/\/lifecarelog\.co\.kr\/services/)
  assert.match(text, /사실만/)
  assert.match(text, /AI에게 이 한 줄 붙여넣기/)
  assert.match(text, /\]\(https:\/\/wedday\.lifecarelog\.co\.kr\/guide\/wedding-budget-app\/\)/)
})
