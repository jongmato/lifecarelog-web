import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { llmsText } from './catalog-content.ts'

const source = (path: string) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8')

test('the public brand never introduces the maker by name or career', () => {
  for (const locale of ['ko', 'en', 'ja']) {
    const messages = JSON.parse(source(`messages/${locale}.json`))
    assert.ok(!Object.hasOwn(messages.home, 'founderName'))
    // The home speaks to people who use the apps, so it no longer tells the maker's career.
    for (const key of ['story', 'turningPoint', 'makerRole']) assert.ok(!Object.hasOwn(messages.home, key), `${locale}: home.${key}`)
  }
  const schema = source('src/shared/components/json-ld.tsx')
  assert.doesNotMatch(schema, /'@type': 'Person'|founderId|\bbirthDate\b|\bhomeAddress\b/)
  assert.match(schema, /'@type': 'Organization'/)
  assert.match(llmsText([]), /> 다이어리, 결혼 준비, 한국 여행에 쓰는 앱과 웹/)
  assert.match(llmsText([]), /support@lifecarelog\.co\.kr/)
})
