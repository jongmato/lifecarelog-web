import type { Metadata } from 'next'
import type { SiteLocale } from '@/lib/site-metadata'
import { originalDocumentMetadata } from '@/shared/components/states/original-document-notice'
import { BlogPrompts10Page } from '@/features/library'

const metadata: Metadata = {
  alternates: { canonical: '/library/blog-prompts-10' },
  title: 'Claude 블로그 초안 프롬프트 10개 — LifeCareLog 자료실',
  description: 'Claude로 블로그 초안을 빠르게 뽑는 프롬프트 10개를 목적별로 정리했어요. 그대로 복사해서 쓸 수 있어요.',
}

export async function generateMetadata({ params }: { params: Promise<{ locale: SiteLocale }> }) {
  return originalDocumentMetadata((await params).locale, 'article', metadata)
}

export default function BlogPrompts10Route() {
  return <BlogPrompts10Page />
}
