import type { Metadata } from 'next'
import type { SiteLocale } from '@/lib/site-metadata'
import { originalDocumentMetadata } from '@/shared/components/states/original-document-notice'
import { LibraryIndexPage } from '@/features/library'

const metadata: Metadata = {
  alternates: { canonical: '/library' },
  title: '자료실 — LifeCareLog',
  description: '라이프케어로그가 직접 써보고 효과가 있었던 프롬프트와 노하우를 무료로 정리한 자료실이에요.',
}

export async function generateMetadata({ params }: { params: Promise<{ locale: SiteLocale }> }) {
  return originalDocumentMetadata((await params).locale, 'library', metadata)
}

export default function LibraryPage() {
  return <LibraryIndexPage />
}
