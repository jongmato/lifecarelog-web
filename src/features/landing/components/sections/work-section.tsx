import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { MADILOG_URL } from '@/lib/site-metadata'

export function WorkSection() {
  const t = useTranslations('work')

  return (
    <section aria-labelledby="work-section-heading" className="mx-auto w-full max-w-[1120px] px-4 py-16 sm:px-6 lg:py-24">
      <h2 id="work-section-heading" className="mb-6 text-2xl font-semibold lg:text-[32px]">
        {t('headline')}
      </h2>
      <div className="max-w-2xl rounded-2xl border border-border bg-surface p-6">
        <div className="mb-4 flex items-center gap-3">
          <Image src="/madilog-mark.svg" alt="" width={40} height={40} />
          <h3 className="text-base font-semibold">{t('madilog.name')}</h3>
        </div>
        <p className="max-w-prose break-keep leading-relaxed text-muted-foreground">{t('madilog.description')}</p>
        <a className="mt-3 inline-flex min-h-11 items-center gap-2 text-accent underline underline-offset-4" href={MADILOG_URL}>
          {t('madilog.link')}
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
