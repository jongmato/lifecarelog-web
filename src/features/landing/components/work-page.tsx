import { useTranslations } from 'next-intl'
import { ArrowRight, Check, X } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'
import type { SiteLocale } from '@/lib/site-metadata'
import { diagnosisPrice } from '@/lib/work-offer'
import { buttonVariants } from '@/shared/ui/button'
import { BeforeAfter } from './before-after'
import { ContactSectionV2 } from './sections/contact-section-v2'
import { WorkshopProcess } from './workshop-process'

const heading = 'text-2xl font-semibold leading-tight tracking-tight lg:text-[32px]'

export function WorkPage({ locale }: { locale: SiteLocale }) {
  const t = useTranslations('hire')
  const list = (key: string) => t.raw(key) as string[]
  const price = diagnosisPrice[locale]

  return (
    <main id="main-content" className="mx-auto w-full max-w-[1168px] flex-1 px-[16px] py-8 sm:px-[24px] lg:py-12">
      <section aria-labelledby="work-title" className="rounded-3xl bg-surface p-[24px] sm:p-[32px] lg:p-[48px]">
        <p className="text-sm font-semibold text-fg-muted">{t('label')}</p>
        <h1 id="work-title" className="mt-4 text-[32px] font-semibold leading-tight tracking-tight whitespace-pre-line lg:text-[48px]">{t('title')}</h1>
        <p className="mt-6 max-w-2xl leading-7 text-fg-muted">{t('intro')}</p>
        <p className="mt-4 max-w-2xl font-semibold leading-7">{price ? t('price', { price }) : t('priceLater')}</p>
        <a href="#contact" data-cta="work_ask" className={cn(buttonVariants(), 'mt-6 h-auto min-h-[48px] rounded-full px-[24px] py-2 font-semibold')}>
          {t('cta')} <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
        </a>
      </section>

      <section aria-labelledby="sample-title" className="grid items-center gap-8 py-16 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:py-24">
        <div>
          <h2 id="sample-title" className={heading}>{t('sampleTitle')}</h2>
          <p className="mt-4 leading-7 text-fg-muted">{t('sampleBody')}</p>
          <p className="mt-4 font-semibold leading-7">{t('sampleMeasured')}</p>
        </div>
        <div>
          <BeforeAfter />
          <p className="mt-4 text-sm leading-relaxed text-fg-muted">{t('samplePatched')}</p>
        </div>
      </section>

      <section className="grid gap-12 border-t py-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-24">
        <div>
          <h2 className={heading}>{t('getsTitle')}</h2>
          <ul className="mt-6 divide-y divide-border border-y">
            {list('gets').map(item => <li key={item} className="flex gap-4 py-4 leading-7"><Check size={20} aria-hidden="true" className="mt-1 shrink-0 text-accent" />{item}</li>)}
          </ul>
        </div>
        <div>
          <h2 className={heading}>{t('notsTitle')}</h2>
          <ul className="mt-6 divide-y divide-border border-y">
            {list('nots').map(item => <li key={item} className="flex gap-4 py-4 leading-7 text-fg-muted"><X size={20} aria-hidden="true" className="mt-1 shrink-0" />{item}</li>)}
          </ul>
        </div>
      </section>

      <section aria-labelledby="days-title" className="rounded-2xl border bg-surface-2 p-6 sm:p-8 lg:p-12">
        <h2 id="days-title" className={heading}>{t('daysTitle')}</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
          {list('days').map((item, index) => (
            <li key={item}>
              <p className="border-b border-border-input pb-2 font-semibold tabular-nums">{t('day', { n: index + 1 })}</p>
              <p className="mt-4 leading-7 text-fg-muted">{item}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="next-title" className="py-16 lg:py-24">
        <h2 id="next-title" className={heading}>{t('nextTitle')}</h2>
        <div className="mt-6 grid gap-8 md:grid-cols-2 lg:gap-16">
          <div className="border-t pt-6">
            <h3 className="font-semibold">{t('fixTitle')}</h3>
            <p className="mt-2 leading-7 text-fg-muted">{t('fixBody')}</p>
          </div>
          <div className="border-t pt-6">
            <h3 className="font-semibold">{t('buildTitle')}</h3>
            <p className="mt-2 leading-7 text-fg-muted">{t('buildBody')}</p>
            <Link href="/pricing" data-cta="work_pricing" className="mt-2 inline-flex min-h-11 items-center gap-2 text-accent underline underline-offset-4">{t('buildLink')} <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <WorkshopProcess />
      <ContactSectionV2 />
    </main>
  )
}
