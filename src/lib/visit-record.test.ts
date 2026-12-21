import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { visitsAllowed } from './visit-record.ts'

const root = (path: string) => new URL(`../../${path}`, import.meta.url)

test('a browser that once chose "essential only" is never recorded', () => {
  const saved = (value: string | null) => () => value
  assert.equal(visitsAllowed(saved('rejected')), false)
  assert.equal(visitsAllowed(saved(null)), true)
  assert.equal(visitsAllowed(saved('accepted')), true)
  assert.equal(visitsAllowed(() => { throw new Error('storage blocked') }), false, 'an earlier refusal cannot be read, so stay off')
  const layout = readFileSync(root('src/app/[locale]/layout.tsx'), 'utf8')
  assert.doesNotMatch(layout, /obs\.lifecarelog\.co\.kr/, 'a tag in the page would load before the choice is read')
  assert.match(readFileSync(root('src/shared/components/visit-tracker.tsx'), 'utf8'), /if \(!visitsAllowed\(/)
})

test('no banner asks about analytics that no longer exist, and every language explains the visit record', () => {
  assert.ok(!existsSync(root('src/shared/components/analytics-consent.tsx')))
  const privacy = readFileSync(root('src/app/[locale]/privacy/page.tsx'), 'utf8')
  assert.doesNotMatch(privacy, /Google Analytics|동의 배너|2026년 5월 14일/)
  assert.match(privacy, /\?obs=off/)
  assert.match(readFileSync(root('src/shared/components/states/original-document-notice.tsx'), 'utf8'), /\?obs=off/)
  for (const locale of ['en', 'ja']) {
    const { visitRecord, visitOff } = JSON.parse(readFileSync(root(`messages/${locale}.json`), 'utf8')).documentLocale
    assert.ok(visitRecord && visitOff, locale)
  }
})
