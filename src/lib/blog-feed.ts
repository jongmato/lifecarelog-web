export type BlogPost = { title: string; url: string; date: string }

const origin = 'https://blog.lifecarelog.co.kr'

function decodeXml(value: string) {
  return value.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&(?:amp|lt|gt|quot|apos|#\d+|#x[\da-f]+);/gi, entity => {
      const names: Record<string, string> = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&apos;': "'" }
      if (names[entity]) return names[entity]
      const code = entity.startsWith('&#x') ? parseInt(entity.slice(3, -1), 16) : parseInt(entity.slice(2, -1), 10)
      return code >= 0 && code <= 0x10ffff ? String.fromCodePoint(code) : entity
    }).trim()
}

export function parseBlogFeed(xml: string, prefix = '/post/'): BlogPost[] {
  const posts: BlogPost[] = []
  for (const [, item] of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const read = (tag: string) => decodeXml(item.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))?.[1] ?? '')
    const title = read('title')
    const date = new Date(read('pubDate'))
    const url = URL.parse(read('link'))
    if (!title || !url || url.origin !== origin || !url.pathname.startsWith(prefix) || !Number.isFinite(date.getTime())) continue
    posts.push({ title, url: url.href, date: date.toISOString().slice(0, 10) })
  }
  return posts.sort((a, b) => b.date.localeCompare(a.date))
    .filter((post, index, all) => all.findIndex(candidate => candidate.url === post.url) === index)
    .slice(0, 3)
}
