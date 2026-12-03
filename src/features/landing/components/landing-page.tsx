import { useLocale, useTranslations } from 'next-intl'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { BLOG_URL } from '@/lib/site-metadata'
import { HeroSection } from './hero-section'
import { ContactSectionV2 } from './sections/contact-section-v2'

const posts = [
  { key: 'type', path: '/post/frontend/mobile-legal-text-typography-css/' },
  { key: 'copy', path: '/post/brand/nudge-vs-dark-pattern-paywall-copy-checklist/' },
] as const

export function LandingPage() {
  const t = useTranslations('home')
  const locale = useLocale()

  return (
    <main id="main-content" lang={locale} className="mx-auto w-full max-w-[1168px] flex-1 px-4 sm:px-6 [&:lang(ja)]:break-normal">
      <HeroSection />
      <section aria-labelledby="journal-title" className="grid gap-8 border-t py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-24">
        <div>
          <h2 id="journal-title" className="text-2xl font-semibold tracking-tight lg:text-[32px]">{t('journal')}</h2>
          <p className="mt-4 max-w-sm text-fg-muted">{t('journalIntro')}</p>
          <a href={BLOG_URL + '/posts/'} className="mt-4 inline-flex min-h-11 items-center gap-2 text-accent hover:underline">
            {t('allPosts')} <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
        <ul>
          {posts.map(({ key, path }) => (
            <li key={key} className="border-b first:border-t">
              <a href={BLOG_URL + path} hrefLang="ko" className="group flex items-center justify-between gap-6 py-6">
                <span>
                  <span className="mb-2 block text-sm text-fg-muted">{t(key + 'Category')}{locale !== 'ko' && ` · ${t('articleLanguage')}`}</span>
                  <span className="font-semibold group-hover:underline">{t(key + 'Title')}</span>
                </span>
                <ArrowUpRight size={18} className="shrink-0 text-fg-muted" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>
      <ContactSectionV2 />
    </main>
  )
}
