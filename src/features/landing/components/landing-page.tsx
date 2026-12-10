import { getLocale, getTranslations } from 'next-intl/server'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { HeroSection } from './hero-section'
import { BeforeAfter } from './before-after'
import { ProductList } from './product-list'
import { LetterSection } from './sections/letter-section'
import { ContactSectionV2 } from './sections/contact-section-v2'

const channels = [
  { name: 'Tistory', href: 'https://jongmato.tistory.com/', key: 'tistory' },
  { name: 'Instagram', href: 'https://www.instagram.com/lifecarelog_official/', key: 'instagram' },
  { name: 'Threads', href: 'https://www.threads.com/@lifecarelog_official', key: 'threads' },
  { name: 'X', href: 'https://x.com/lifecarelog', key: 'x' },
  { name: 'GitHub', href: 'https://github.com/jongmato', key: 'github' },
] as const

export async function LandingPage() {
  const [t, hire, locale] = await Promise.all([getTranslations('home'), getTranslations('hire'), getLocale()])

  return (
    <main id="main-content" lang={locale} className="mx-auto w-full max-w-[1168px] flex-1 px-[16px] py-8 sm:px-[24px] lg:py-12">
      <HeroSection />
      <section id="projects" aria-labelledby="projects-title" className="scroll-mt-24 py-16 lg:py-24">
        <div className="mb-8">
          <h2 id="projects-title" className="text-2xl font-semibold tracking-tight lg:text-[32px]">{t('projects')}</h2>
          <p className="mt-2 text-fg-muted">{t('projectsIntro')}</p>
        </div>
        <ProductList />
      </section>

      <section aria-labelledby="hire-title" className="grid items-center gap-8 border-t py-16 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:py-24">
        <div>
          <p className="text-sm text-fg-muted">{hire('label')}</p>
          <h2 id="hire-title" className="mt-4 text-2xl font-semibold leading-tight tracking-tight lg:text-[32px]">{hire('homeTitle')}</h2>
          <p className="mt-4 max-w-lg leading-7 text-fg-muted">{hire('homeBody')}</p>
          <Link href="/work" data-cta="home_work" className="mt-4 inline-flex min-h-11 items-center gap-2 text-accent underline underline-offset-4">
            {hire('homeLink')} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div>
          <BeforeAfter />
          <p className="mt-4 text-sm leading-relaxed text-fg-muted">{hire('shotNote')}</p>
        </div>
      </section>

      <LetterSection />
      <section id="about" aria-labelledby="story-title" className="scroll-mt-24 border-t py-16 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-sm text-fg-muted">{t('founderLabel')}</p>
            <h2 id="story-title" className="mt-4 whitespace-pre-line text-2xl font-semibold leading-tight tracking-tight lg:text-[32px]">{t('storyTitle')}</h2>
            <p className="mt-6 text-sm font-semibold">{t('makerRole')}</p>
          </div>
          <div className="space-y-6 text-base leading-7 text-fg-muted lg:text-lg">
            <p>{t('story')}</p>
            <p>{t('turningPoint')}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="vision-title" className="rounded-2xl border bg-surface-2 p-6 sm:p-8 lg:p-12">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="text-sm text-fg-muted">{t('visionLabel')}</p>
            <h2 id="vision-title" className="mt-4 text-2xl font-semibold leading-tight tracking-tight lg:text-[32px]">{t('visionTitle')}</h2>
            <p className="mt-4 leading-7 text-fg-muted">{t('vision')}</p>
          </div>
          <ul className="divide-y divide-border">
            {(['useful', 'kind', 'responsible'] as const).map(key => (
              <li key={key} className="py-4 first:pt-0 last:pb-0">
                <h3 className="font-semibold">{t(key + 'Title')}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{t(key + 'Body')}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="channels-title" className="py-16 lg:py-24">
        <h2 id="channels-title" className="text-2xl font-semibold tracking-tight lg:text-[32px]">{t('channelsTitle')}</h2>
        <p className="mt-2 text-fg-muted">{t('channelsIntro')}</p>
        <ul className="mt-6 grid grid-cols-2 gap-x-4 sm:gap-x-8">
          {channels.map(channel => (
            <li key={channel.key} className="border-b">
              <a href={channel.href} className="group flex h-full min-h-11 items-center justify-between gap-2 py-4">
                <span>
                  <span className="block font-semibold group-hover:underline">{channel.name}</span>
                  <span className="mt-2 block text-sm text-fg-muted">{t(channel.key)}</span>
                </span>
                <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-fg-muted" />
              </a>
            </li>
          ))}
        </ul>
      </section>
      <ContactSectionV2 />
    </main>
  )
}
