import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { ArrowUpRight } from 'lucide-react'
import { MADILOG_URL } from '@/lib/site-metadata'
import { buttonVariants } from '@/shared/ui/button'

export function HeroSection() {
  const t = useTranslations('home')

  return (
    <section id="about" aria-labelledby="home-title" className="grid scroll-mt-20 items-center gap-8 py-16 lg:grid-cols-[0.93fr_1.07fr] lg:gap-16 lg:py-24">
      <div>
        <p className="mb-4 text-sm font-semibold text-fg-muted">{t('byline')}</p>
        <h1 id="home-title" className="whitespace-pre-line text-[40px] leading-[1.15] font-semibold tracking-[-0.04em] lg:text-[56px]">
          {t('headline')}
        </h1>
        <p className="mt-6 max-w-md text-base leading-7 text-fg-muted">{t('intro')}</p>
        <a href={MADILOG_URL} className={buttonVariants({ className: 'mt-8 h-12 rounded-md font-semibold' })}>
          {t('productLink')} <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>

      <figure id="product" className="scroll-mt-20">
        <div className="relative isolate aspect-[4/3] overflow-hidden rounded-2xl bg-surface-2">
          <Image src="/madilog/calendar.webp" alt={t('calendarAlt')} width={402} height={874} unoptimized
            className="absolute top-[18%] left-[9%] w-[38%] -rotate-[11deg] rounded-lg border border-border" />
          <div className="absolute top-[10%] right-[12%] w-[44%] rotate-[8deg]">
            <Image src="/madilog/diary.webp" alt={t('diaryAlt')} width={514} height={690} unoptimized
              loading="eager" className="w-full rounded-md border border-border-input/40" />
          </div>
        </div>
        <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 text-sm text-fg-muted">
          <span className="font-semibold text-fg">{t('caption')}</span>
          <span lang="en">iPhone · iPad</span>
        </figcaption>
      </figure>
    </section>
  )
}
