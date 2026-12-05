import { getLocale, getTranslations } from 'next-intl/server'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { BLOG_URL } from '@/lib/site-metadata'
import { selectPortfolio } from '@/lib/products'
import { Link } from '@/i18n/navigation'
import { parseBlogFeed } from '@/lib/blog-feed'
import blogSnapshot from '@/lib/blog-feed-snapshot.json'
import { HeroSection } from './hero-section'
import { ContactSectionV2 } from './sections/contact-section-v2'
import { ProductCard } from './product-card'
import { WorkshopProcess } from './workshop-process'

const channels = [
  { name: 'Tistory', href: 'https://jongmato.tistory.com/', key: 'tistory' },
  { name: 'Instagram', href: 'https://www.instagram.com/lifecarelog_official/', key: 'instagram' },
  { name: 'Threads', href: 'https://www.threads.com/@lifecarelog_official', key: 'threads' },
  { name: 'X', href: 'https://x.com/lifecarelog', key: 'x' },
  { name: 'GitHub', href: 'https://github.com/jongmato', key: 'github' },
] as const

async function recentPosts() {
  try {
    const response = await fetch(BLOG_URL + '/feed.xml', {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4000),
    })
    if (response.ok) {
      const posts = parseBlogFeed(await response.text())
      if (posts.length) return posts
    }
  } catch {
    // Render the last verified feed snapshot when the blog is unavailable.
  }
  return blogSnapshot
}

export async function LandingPage() {
  const [t, locale, posts] = await Promise.all([getTranslations('home'), getLocale(), recentPosts()])

  const { featured, more, all } = selectPortfolio()

  return (
    <main id="main-content" lang={locale} className="mx-auto w-full max-w-[1168px] flex-1 px-[16px] py-8 sm:px-[24px] lg:py-12 [&:lang(ja)]:break-normal">
      <HeroSection />
      <section id="about" aria-labelledby="story-title" className="scroll-mt-24 py-16 lg:py-24">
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

      <section id="projects" aria-labelledby="projects-title" className="scroll-mt-24 py-16 lg:py-24">
        <div className="mb-8">
          <h2 id="projects-title" className="text-2xl font-semibold tracking-tight lg:text-[32px]">{t('projects')}</h2>
          <p className="mt-2 text-fg-muted">{t('projectsIntro')}</p>
        </div>
        {featured && <ProductCard product={featured} featured />}
        {more.length > 0 && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {more.map(product => <ProductCard key={product.id} product={product} />)}
          </div>
        )}
        {all.length > 0 && (
          <Link href="/services" className="mt-4 inline-flex min-h-11 items-center gap-2 text-accent underline underline-offset-4">
            {t('allProducts')} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        )}
        <div className="mt-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">{t('futureTitle')}</h3>
            <p className="mt-4 text-fg-muted">{t('futureIntro')}</p>
          </div>
          <ul className="divide-y divide-border border-y">
            {(['sharedLife', 'growth', 'smallBusiness'] as const).map(key => (
              <li key={key} className="py-4">
                <p className="font-semibold">{t(key + 'Title')}</p>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{t(key + 'Body')}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <WorkshopProcess />
      <section id="dev-log" aria-labelledby="journal-title" className="grid gap-8 border-t py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-24">
        <div>
          <h2 id="journal-title" className="text-2xl font-semibold tracking-tight lg:text-[32px]">{t('journal')}</h2>
          <p className="mt-4 max-w-sm text-fg-muted">{t('journalIntro')}</p>
          <a href={BLOG_URL} className="mt-4 inline-flex min-h-11 items-center gap-2 text-accent hover:underline">{t('allPosts')} <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
        <ul className="divide-y divide-border border-y">
          {posts.map((post, index) => (
            <li key={post.url}>
              <a href={post.url} hrefLang="ko" className="group flex items-center justify-between gap-4 py-6">
                <span>
                  <time dateTime={post.date} className="mb-2 block text-sm text-fg-muted">{post.date}{locale !== 'ko' && ` · ${t('articleLanguage')}`}</time>
                  <span lang="ko" className={`font-semibold group-hover:underline ${index === 0 ? 'text-lg' : ''}`}>{post.title}</span>
                </span>
                <ArrowUpRight size={18} className="shrink-0 text-fg-muted" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="channels-title" className="border-t pb-16 pt-12 lg:pb-24">
        <h2 id="channels-title" className="text-2xl font-semibold tracking-tight lg:text-[32px]">{t('channelsTitle')}</h2>
        <p className="mt-2 text-fg-muted">{t('channelsIntro')}</p>
        <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
          {channels.map(channel => (
            <li key={channel.key} className="border-b">
              <a href={channel.href} className="group flex min-h-11 items-center justify-between gap-4 py-4">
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
