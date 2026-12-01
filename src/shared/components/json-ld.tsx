import { SITE_URL } from '@/lib/site-metadata'

const brandId = `${SITE_URL}/#organization`
const profileLinks = [
  'https://github.com/jongmato',
  'https://x.com/lifecarelog',
  'https://www.threads.com/@lifecarelog_official',
]

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': brandId,
      name: 'LifeCareLog',
      alternateName: '라이프케어로그',
      url: SITE_URL,
      logo: `${SITE_URL}/logo.svg`,
      description: '일상을 기록하고 정리하는 도구를 만드는 1인 개발자 브랜드',
      sameAs: profileLinks,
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

export function JsonLd() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}
