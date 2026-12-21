import assert from 'node:assert/strict'
import { test } from 'node:test'
import { parseBlogFeed } from './blog-feed.ts'

test('returns only the latest three valid first-party posts', () => {
  const item = (title: string, url: string, date: string) =>
    `<item><title>${title}</title><link>${url}</link><pubDate>${date}</pubDate></item>`
  const base = 'https://blog.lifecarelog.co.kr/post/devlog/'
  const input = [
    item('Old', base + 'old/', '2026-01-01'),
    item('External', 'https://example.com/post/devlog/external/', '2026-12-05'),
    item('New &amp; useful', base + 'new/', '2026-12-04'),
    item('Second', base + 'second/', '2026-12-03'),
    item('Third', base + 'third/', '2026-12-02'),
    item('Duplicate', base + 'new/', '2026-12-01'),
    item('Invalid', base + 'invalid/', 'bad date'),
  ].join('')
  assert.deepEqual(parseBlogFeed(input).map(post => post.title), ['New & useful', 'Second', 'Third'])
})

test('newsletter issues are read from their own feed and never mixed with posts', () => {
  const xml = `<item><title>Issue 1</title><link>https://blog.lifecarelog.co.kr/newsletter/en/1/</link><pubDate>Sun, 20 Dec 2026 00:00:00 GMT</pubDate></item>
    <item><title>Post</title><link>https://blog.lifecarelog.co.kr/post/devlog/a/</link><pubDate>Mon, 21 Dec 2026 00:00:00 GMT</pubDate></item>`
  assert.deepEqual(parseBlogFeed(xml, '/newsletter/').map(p => p.title), ['Issue 1'])
  assert.deepEqual(parseBlogFeed(xml).map(p => p.title), ['Post'])
})
