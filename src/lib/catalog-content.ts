import type { Product } from './products.ts'
import { SITE_URL, BLOG_URL } from './site-metadata.ts'

type ProductCopy = (id: string, key: 'name' | 'description') => string

export function productLinks(items: readonly Product[], copy: ProductCopy) {
  return items.map(product => ({ name: copy(product.id, 'name'), description: copy(product.id, 'description'), url: product.href, supportUrl: product.supportHref }))
}

export function llmsText(items: ReturnType<typeof productLinks>) {
  return [
    '# LifeCareLog (라이프케어로그)',
    '',
    '> 원종현이 운영하는 1인 개발자 브랜드. 일상을 돌보는 소프트웨어를 만들고 개발 과정을 기록해요.',
    '',
    '## 공식 사이트',
    `- [브랜드 소개](${SITE_URL}/): 브랜드의 목표와 만드는 사람`,
    `- [전체 제품](${SITE_URL}/services): 현재 공개 소개 사이트 목록`,
    `- [개발 블로그](${BLOG_URL}/): 기술과 제품 개발 기록`,
    '',
    '## 공개 제품 소개',
    ...items.flatMap(item => [`- [${item.name}](${item.url}): ${item.description}`, ...(item.supportUrl ? [`- [${item.name} 지원](${item.supportUrl})`] : [])]),
    '',
    '## 연락하기',
    '- 이메일: support@lifecarelog.co.kr',
    '- [커피챗](https://cal.com/lifecarelog/coffee-chat): 30분 대화 예약',
    '',
  ].join('\n')
}
