import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import type { SiteLocale } from '@/lib/site-metadata'

const paths = {
  library: '/library',
  article: '/library/blog-prompts-10',
  pricing: '/pricing',
  terms: '/terms',
  privacy: '/privacy',
} as const

type Document = keyof typeof paths

export async function originalDocumentMetadata(locale: SiteLocale, document: Document, original: Metadata): Promise<Metadata> {
  if (locale === 'ko') return original
  const t = await getTranslations({ locale, namespace: 'documentLocale' })
  return { ...original, title: `${t(`${document}Title`)} — LifeCareLog`, description: t('description') }
}

export function OriginalDocumentNotice({ document }: { document: Document }) {
  const locale = useLocale()
  const t = useTranslations('documentLocale')
  if (locale === 'ko') return null
  return (
    <aside lang={locale} aria-label={t('label')} className="mb-8 rounded-2xl border bg-surface p-6">
      <p className="font-semibold">{t(`${document}Title`)}</p>
      <p className="mt-2 text-sm leading-relaxed text-fg-muted">{t(document === 'terms' || document === 'privacy' ? 'legalNotice' : 'description')}</p>
      <div className="mt-2 flex flex-wrap gap-x-4 text-sm">
        <Link locale="ko" href={paths[document]} hrefLang="ko" className="inline-flex min-h-11 items-center text-accent underline underline-offset-4">{t('originalLink')}</Link>
        <a href="mailto:support@lifecarelog.co.kr" className="inline-flex min-h-11 items-center text-accent underline underline-offset-4">{t('contact')}</a>
      </div>
    </aside>
  )
}
