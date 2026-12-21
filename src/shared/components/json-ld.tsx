import { SITE_URL } from '@/lib/site-metadata'

const brandId = `${SITE_URL}/#organization`

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': brandId,
      name: 'LifeCareLog',
      alternateName: '라이프케어로그',
      url: SITE_URL,
      logo: `${SITE_URL}/logo-icon.png`,
      description: '다이어리, 결혼 준비, 한국 여행에 쓰는 앱과 웹을 만들어요.',
      email: 'support@lifecarelog.co.kr',
      sameAs: [
        'https://www.instagram.com/lifecarelog_official/',
        'https://x.com/lifecarelog',
        'https://www.threads.com/@lifecarelog_official',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'LifeCareLog',
      alternateName: '라이프케어로그',
      url: SITE_URL,
      inLanguage: ['ko', 'en', 'ja'],
      publisher: { '@id': brandId },
    },
  ],
}

function JsonLdScript({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}

export function JsonLd() {
  return <JsonLdScript data={schema} />
}

export function CatalogJsonLd({ entries, locale, url }: { entries: readonly { name: string; description: string; url: string }[]; locale: string; url: string }) {
  const items = entries.map(({ name, description, url }) => ({ '@type': 'Thing', name, description, url }))
  return <JsonLdScript data={{
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': url,
    url,
    inLanguage: locale,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': brandId },
    mainEntity: items.length > 1 ? { '@type': 'ItemList', itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, item })) } : items[0],
  }} />
}
