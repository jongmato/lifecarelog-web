import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'

test('the workshop story, secret note and feedback link have complete localized copy', () => {
  const keys = ['label', 'title', 'intro', 'diagramCaption', 'noticeTitle', 'noticeBody', 'prototypeTitle', 'prototypeBody', 'tryTitle', 'tryBody', 'improveTitle', 'improveBody', 'secretLabel', 'secretMessage', 'feedbackLink', 'productQuickLink', 'secretTip']
  for (const locale of ['ko', 'en', 'ja']) {
    const messages = JSON.parse(readFileSync(new URL(`../../messages/${locale}.json`, import.meta.url), 'utf8'))
    for (const key of keys) assert.ok(typeof messages.workshop[key] === 'string' && messages.workshop[key].trim().length > 0, `${locale}:${key}`)
  }
})
