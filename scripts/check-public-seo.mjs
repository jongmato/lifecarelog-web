import assert from 'node:assert/strict'

const origin = new URL(process.argv[2] ?? 'http://localhost:4612')
const publicOrigin = 'https://lifecarelog.co.kr'
const request = path => fetch(new URL(path, origin), { redirect: 'manual', signal: AbortSignal.timeout(15000) })

const sitemap = await request('/sitemap.xml')
assert.equal(sitemap.status, 200)
const paths = Array.from((await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g), match => new URL(match[1]))
assert.ok(paths.length && new Set(paths.map(url => url.href)).size === paths.length)
const reports = await Promise.all(paths.map(async url => {
  const page = await request(url.pathname)
  assert.equal(page.status, 200, url.pathname)
  const html = await page.text()
  assert.match(html, /<title>[^<]+<\/title>/, url.pathname)
  assert.match(html, /<meta name="description" content="[^"]+"/, url.pathname)
  assert.equal(new URL(/rel="canonical" href="([^"]+)"/.exec(html)?.[1]).href, url.href, url.pathname)
  assert.equal(new URL(/property="og:url" content="([^"]+)"/.exec(html)?.[1]).href, url.href, url.pathname)
  assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/, url.pathname)
  const schemas = Array.from(html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g), match => JSON.parse(match[1]))
  if (/\/services\/[^/]+$/.test(url.pathname)) {
    const graph = schemas.flatMap(schema => schema['@graph'] ?? [schema])
    assert.ok(graph.some(schema => ['SoftwareApplication', 'WebApplication'].includes(schema['@type'])), url.pathname)
    const faq = graph.find(schema => schema['@type'] === 'FAQPage')
    assert.ok(faq?.mainEntity.length >= 3, url.pathname)
    assert.equal((html.match(/<summary\b/g) ?? []).length, faq.mainEntity.length, url.pathname)
    if (!/(?:madilog|kpeek)$/.test(url.pathname)) assert.doesNotMatch(html, /hrefLang="(?:en|ja)"/i, url.pathname)
  }
  return url.pathname
}))
for (const filename of ['llms.txt', 'llms-full.txt']) {
  const response = await request('/' + filename)
  assert.equal(response.status, 200)
  const copy = await response.text()
  for (const id of ['madilog', 'wedday', 'kpeek', 'planq', 'endshot', 'boknyang']) {
    assert.ok(copy.includes(`${publicOrigin}/services/${id}`), `${filename}: ${id}`)
  }
}
const preview = await request('/services/endshot')
assert.equal(preview.status, 200)
const previewHtml = await preview.text()
assert.match(previewHtml, /<meta name="robots" content="noindex, follow"/)
assert.ok(previewHtml.includes(`rel="canonical" href="${publicOrigin}/services/endshot"`))
assert.doesNotMatch(previewHtml, /href="https:\/\/endshot\.lifecarelog\.co\.kr/)
const robots = await request('/robots.txt')
assert.match(await robots.text(), /User-Agent: \*\s+Allow: \/\s+Disallow: \/api\//)
console.log(`${reports.length} indexable pages, JSON-LD, robots and llms files passed`)
