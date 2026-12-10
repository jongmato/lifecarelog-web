import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { buttonVariants } from '@/shared/ui/button'
import { cn } from '@/lib/utils'
import { Link } from '@/i18n/navigation'
import styles from './workshop.module.css'

export function HeroSection() {
  const t = useTranslations('home')
  const workshop = useTranslations('workshop')
  const hire = useTranslations('hire')

  return (
    <section aria-labelledby="home-title" className="grid items-center gap-8 overflow-hidden rounded-3xl bg-surface p-[24px] sm:p-[32px] lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:p-[48px]">
      <div className="min-w-0">
        <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-fg-muted">
          <Image src="/workshop/sun.png" width={24} height={24} alt="" className="shrink-0" /><span className="min-w-0 break-words">{t('byline')}</span>
        </p>
        <h1 id="home-title" className="whitespace-pre-line text-[40px] leading-[1.12] font-semibold tracking-[-0.04em] lg:text-[56px]">
          {t('headline')}
        </h1>
        <p className="mt-6 max-w-md text-base leading-7 text-fg-muted">{t('intro')}</p>
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <a href="#projects" data-cta="hero_products" className={cn(buttonVariants(), 'h-auto min-h-[48px] max-w-full rounded-full px-[24px] py-2 text-center font-semibold')}>
            {workshop('productQuickLink')} <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
          </a>
          <Link href="/work" data-cta="hero_work" className="inline-flex min-h-11 items-center rounded-md px-2 text-sm text-accent underline underline-offset-4 focus-visible:outline-accent">
            {hire('heroLink')}
          </Link>
        </div>
      </div>
      <figure className={styles.heroPicture}>
        <Image src="/workshop/hero.png" width={380} height={360} alt={t('heroAlt')} unoptimized
          loading="eager" className="h-auto w-full rounded-2xl" />
        <figcaption className="mt-4">
          <details className={styles.sunNote}>
            <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-md px-[16px] text-sm font-semibold text-fg-muted focus-visible:outline-accent">
              <span className="flex min-w-0 items-center gap-2">
                <svg className={`${styles.sunSpark} shrink-0`} width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="3.5" fill="var(--primary)" />
                  <path d="M12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3M19 5l-3 3m-8 8-3 3" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <span className="min-w-0 break-words">{workshop('secretLabel')}</span>
              </span>
              <ChevronDown size={16} className={`${styles.noteChevron} shrink-0`} aria-hidden="true" />
            </summary>
            <div className="space-y-2 border-t px-[16px] py-4 text-sm leading-relaxed text-fg-muted">
              <p>{workshop('secretMessage')}</p>
              <p>{workshop('secretTip')}</p>
            </div>
          </details>
        </figcaption>
      </figure>
    </section>
  )
}
