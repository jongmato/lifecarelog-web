import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { ArrowRight } from 'lucide-react'
import { buttonVariants } from '@/shared/ui/button'
import styles from './workshop.module.css'

export function HeroSection() {
  const t = useTranslations('home')

  return (
    <section aria-labelledby="home-title" className="grid items-center gap-8 overflow-hidden rounded-3xl bg-surface p-6 sm:p-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:p-12">
      <div className="min-w-0">
        <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-fg-muted">
          <Image src="/workshop/sun.png" width={24} height={24} alt="" />{t('byline')}
        </p>
        <h1 id="home-title" className="whitespace-pre-line text-[40px] leading-[1.12] font-semibold tracking-[-0.04em] lg:text-[56px]">
          {t('headline')}
        </h1>
        <p className="mt-6 max-w-md text-base leading-7 text-fg-muted">{t('intro')}</p>
        <a href="#about" className={buttonVariants({ className: 'mt-8 h-12 rounded-full px-6 font-semibold' })}>
          {t('aboutLink')} <ArrowRight size={18} aria-hidden="true" />
        </a>
      </div>
      <figure className={styles.heroPicture}>
        <Image src="/workshop/hero.png" width={380} height={360} alt={t('heroAlt')} unoptimized
          loading="eager" className="h-auto w-full rounded-2xl" />
      </figure>
    </section>
  )
}
