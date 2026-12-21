import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { homeReads, latestLetter } from './home-reads.ts'

const load = (locale: string) => JSON.parse(readFileSync(new URL(`../../messages/${locale}.json`, import.meta.url), 'utf8'))

test('retired products, the maker’s private story and the withdrawn review offer are not shipped to visitors', () => {
  for (const locale of ['ko', 'en', 'ja']) {
    assert.ok(!Object.hasOwn(load(locale), 'hire'), locale)
    assert.doesNotMatch(JSON.stringify(load(locale)), /권고사직|laid off|플랜티|プランティ|Plan-?[BCLT]\b|n8n/i, locale)
  }
  const library = readFileSync(new URL('../features/library/components/blog-prompts-10-page.tsx', import.meta.url), 'utf8')
  assert.doesNotMatch(library, /SubscribeForm/, 'the old signup posts to a server that no longer exists')
})

test('every language has hand-picked reads on our own sites', () => {
  for (const locale of ['ko', 'en', 'ja'] as const) {
    assert.ok(homeReads[locale].length >= 2, locale)
    for (const read of homeReads[locale]) assert.match(read.url, /^https:\/\/(blog|madilog|kpeek)\.lifecarelog\.co\.kr\//)
  }
})

test('an old letter is not passed off as the latest one', () => {
  const letter = { title: 'Seoul', url: 'https://blog.lifecarelog.co.kr/newsletter/en/1/', date: '2026-12-20' }
  assert.equal(latestLetter([letter], new Date('2026-12-28')), letter)
  assert.equal(latestLetter([letter], new Date('2027-02-01')), undefined)
  assert.equal(latestLetter([], new Date('2026-12-28')), undefined)
})
