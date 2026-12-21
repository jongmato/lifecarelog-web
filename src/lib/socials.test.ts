import test from 'node:test'
import assert from 'node:assert/strict'
import { allSocialUrls, socialsFor } from './socials.ts'

test('each language gets its own accounts and an unknown one falls back to Korean', () => {
  assert.equal(socialsFor('ja').find(s => s.key === 'threads')?.href, 'https://www.threads.com/@lifecarelog_jp')
  assert.equal(socialsFor('en').find(s => s.key === 'instagram')?.href, 'https://www.instagram.com/lifecarelog_global/')
  assert.deepEqual(socialsFor('fr'), socialsFor('ko'))
})

test('search engines get every account once', () => {
  assert.equal(allSocialUrls.length, 9)
})
