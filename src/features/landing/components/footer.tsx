'use client'

import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { BLOG_URL } from '@/lib/site-metadata'
import type { Product } from '@/lib/products'
import { socialsFor } from '@/lib/socials'
import { InstagramIcon, ThreadsIcon, XIcon, YoutubeIcon } from './social-icons'

const icons = { instagram: InstagramIcon, threads: ThreadsIcon, x: XIcon, youtube: YoutubeIcon }

export function Footer({ onContact, featured }: { onContact: () => void; featured?: Pick<Product, 'id' | 'href'> }) {
  const t = useTranslations('footer')
  const locale = useLocale()
  const koreanOnly = locale === 'ko' ? '' : t('koreanOnly')
  const nav = useTranslations('nav')
  const product = useTranslations('work')

  return (
    <footer className="border-t text-sm text-fg-muted">
      <div className="mx-auto max-w-[1168px] px-[16px] py-8 sm:px-[24px]">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <Link href="/" className="inline-flex min-h-11 items-center font-display text-lg font-semibold text-fg">LifeCareLog</Link>
          <p className="min-w-0 max-w-full break-words sm:max-w-xs">{t('brand')}</p>
          <nav aria-label={t('navigation')} className="flex flex-wrap gap-x-4 [&>*]:inline-flex [&>*]:min-h-11 [&>*]:items-center [&>*:hover]:underline">
            {featured && <a href={featured.href}>{product(`${featured.id}.name`)}</a>}
            <a href={BLOG_URL}>{nav('blog')}</a>
            <Link href="/services">{nav('services')}</Link>
            <Link href="/library">{nav('library')}{koreanOnly}</Link>
            <button type="button" onClick={onContact}>{nav('contact')}</button>
          </nav>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 border-t pt-4">
          <div className="flex flex-wrap items-center gap-x-4">
            <span>{t('copyright', { year: new Date().getFullYear() })}</span>
            <Link href="/terms" className="inline-flex min-h-11 items-center hover:underline">{t('terms')}{koreanOnly}</Link>
            <Link href="/privacy" className="inline-flex min-h-11 items-center hover:underline">{t('privacy')}{koreanOnly}</Link>
          </div>
          <div className="flex">
            {socialsFor(locale).map(({ key, href, name }) => {
              const Icon = icons[key]
              return (
                <a key={key} href={href} aria-label={name} className="inline-flex size-11 items-center justify-center rounded-md hover:bg-surface">
                  <Icon size={18} aria-hidden={true} />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}
