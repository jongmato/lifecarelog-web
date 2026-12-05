import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { llmsText } from './catalog-content.ts'

const source = (path: string) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8')

test('the public brand introduces the maker by role rather than personal identity', () => {
  const roles = { ko: '1인 개발자', en: 'Independent developer', ja: '個人開発者' }
  for (const [locale, role] of Object.entries(roles)) {
    const messages = JSON.parse(source(`messages/${locale}.json`))
    assert.equal(messages.home.makerRole, role)
    assert.ok(!Object.hasOwn(messages.home, 'founderName'))
  }
  const schema = source('src/shared/components/json-ld.tsx')
  assert.doesNotMatch(schema, /'@type': 'Person'|founderId|\bbirthDate\b|\bhomeAddress\b/)
  assert.match(schema, /'@type': 'Organization'/)
  assert.match(llmsText([]), /> 일상을 돌보는 소프트웨어를 만드는 1인 개발자 브랜드/)
  assert.match(llmsText([]), /support@lifecarelog\.co\.kr/)
})
