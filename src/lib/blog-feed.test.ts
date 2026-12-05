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
