import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'

test('the hero button and secret note have complete localized copy', () => {
  const keys = ['secretLabel', 'secretMessage', 'productQuickLink', 'secretTip']
  for (const locale of ['ko', 'en', 'ja']) {
    const messages = JSON.parse(readFileSync(new URL(`../../messages/${locale}.json`, import.meta.url), 'utf8'))
    for (const key of keys) assert.ok(typeof messages.workshop[key] === 'string' && messages.workshop[key].trim().length > 0, `${locale}:${key}`)
  }
})
