import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'

const source = (path: string) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8')

test('each locale has complete state and Korean-original notice copy', () => {
  const required = ['notFoundTitle', 'notFoundDescription', 'notFoundRecovery', 'errorLabel', 'errorTitle', 'errorDescription', 'errorRecovery', 'home', 'retry', 'loading']
  const notices = ['label', 'libraryTitle', 'articleTitle', 'pricingTitle', 'termsTitle', 'privacyTitle', 'description', 'legalNotice', 'originalLink', 'contact']
  for (const locale of ['ko', 'en', 'ja']) {
    const m = JSON.parse(source(`messages/${locale}.json`))
    for (const key of required) assert.ok(m.states[key], `${locale}:states.${key}`)
    for (const key of notices) assert.ok(m.documentLocale[key], `${locale}:documentLocale.${key}`)
  }
})

test('footer preserves the active locale; original language switching is explicit', () => {
  assert.doesNotMatch(source('src/features/landing/components/footer.tsx'), /locale="ko"/)
  const notice = source('src/shared/components/states/original-document-notice.tsx')
  assert.match(notice, /locale="ko"/)
  assert.match(notice, /hrefLang="ko"/)
  assert.match(notice, /lang=\{locale\}/)
})

test('error boundaries offer retry without exposing error details; loading status remains outside busy content', () => {
  for (const path of ['src/app/global-error.tsx', 'src/app/[locale]/error.tsx']) {
    const boundary = source(path)
    assert.match(boundary, /retry=\{retry\}/)
    assert.doesNotMatch(boundary, /error\.(message|stack)/)
  }
  const loading = source('src/shared/components/states/loading-skeleton.tsx')
  assert.doesNotMatch(loading, /<main[^>]*aria-busy/)
  assert.match(loading, /role="status"/)
})
