import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { diagnosisPrice } from './work-offer.ts'

const load = (locale: string) => JSON.parse(readFileSync(new URL(`../../messages/${locale}.json`, import.meta.url), 'utf8'))
const keysOf = (value: unknown, path = ''): string[] => value && typeof value === 'object'
  ? Object.entries(value).flatMap(([key, child]) => keysOf(child, `${path}.${key}`)) : [path]

test('the /work page has the same copy blocks in every language and never invents a customer or a price', () => {
  const ko = keysOf(load('ko').hire)
  assert.ok(ko.length > 20)
  for (const locale of ['en', 'ja']) assert.deepEqual(keysOf(load(locale).hire), ko, locale)
  assert.match(load('ko').hire.sampleBody, /고객 사례는 아직 없어요/)
  for (const locale of ['ko', 'en', 'ja'] as const) {
    if (!diagnosisPrice[locale]) assert.doesNotMatch(JSON.stringify(load(locale).hire), /[₩$¥]\s?\d|\d+만원/, locale)
  }
})

test('retired products and the maker’s private story are not shipped to visitors', () => {
  for (const locale of ['ko', 'en', 'ja']) {
    assert.doesNotMatch(JSON.stringify(load(locale)), /권고사직|laid off|플랜티|プランティ|Plan-?[BCLT]\b|n8n/i, locale)
  }
  const library = readFileSync(new URL('../features/library/components/blog-prompts-10-page.tsx', import.meta.url), 'utf8')
  assert.doesNotMatch(library, /SubscribeForm/, 'the old signup posts to a server that no longer exists')
})
