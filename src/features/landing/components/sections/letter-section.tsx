import Image from 'next/image'
import { getLocale, getTranslations } from 'next-intl/server'
import { ArrowRight, ArrowUpRight, Rss } from 'lucide-react'
import { buttonVariants } from '@/shared/ui/button'
import { parseBlogFeed } from '@/lib/blog-feed'
import blogSnapshot from '@/lib/blog-feed-snapshot.json'
import { BLOG_URL } from '@/lib/site-metadata'

async function blog(path: string) {
  const response = await fetch(BLOG_URL + path, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(4000) }).catch(() => null)
  return response?.ok ? response.text().catch(() => '') : ''
}

/** Latest issue in the visitor's language, plus recent posts for Korean readers (the blog is Korean only). */
export async function LetterSection() {
  const [t, locale] = await Promise.all([getTranslations('home'), getLocale()])
  const korean = locale === 'ko'
  const feed = `/newsletter/${locale}/feed.xml`
  const [issues, status, posts] = await Promise.all([
    blog(feed).then(xml => parseBlogFeed(xml, '/newsletter/')),
    blog('/api/newsletter/subscribe'),
    korean ? blog('/feed.xml').then(xml => parseBlogFeed(xml)) : [],
  ])
  // The answer also carries the Turnstile site key when open. No answer = say nothing about email.
  const signup = status.match(/"open"\s*:\s*(true|false)/)?.[1]
  const open = signup === 'true'
  const front = BLOG_URL + (korean ? '/newsletter/' : `/newsletter/${locale}/`)
  const issue = issues.at(0)
  const recent = korean && !posts.length ? blogSnapshot : posts

  return (
    <section id="dev-log" aria-labelledby="journal-title" className="scroll-mt-24 border-t py-16 lg:py-24">
      <h2 id="journal-title" className="text-2xl font-semibold tracking-tight lg:text-[32px]">{t('journal')}</h2>
      <p className="mt-2 max-w-2xl text-fg-muted">{t('journalIntro')}</p>
      <div className={`mt-8 grid gap-8 lg:gap-16 ${korean ? 'lg:grid-cols-2' : ''}`}>
        <article className={`grid content-start gap-6 overflow-hidden rounded-2xl border bg-surface p-4 sm:p-6 ${korean ? '' : 'lg:grid-cols-2 lg:items-center lg:gap-8 lg:p-8'}`}>
          <Image src="/workshop/letterbox.webp" width={960} height={640} unoptimized alt="" className="w-full rounded-md" />
          <div>
            <p className="text-sm text-fg-muted">{t(issue ? 'letterKicker' : 'letterPlain')}{issue && <> · <time dateTime={issue.date}>{issue.date}</time></>}</p>
            <h3 className="mt-2 text-2xl font-semibold leading-tight tracking-tight">{issue?.title ?? t('letterFallback')}</h3>
            {signup && <p className="mt-4 text-sm leading-relaxed text-fg-muted">{t(open ? 'letterOpen' : 'letterClosed')}</p>}
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
              <a href={open ? front : issue?.url ?? front} data-cta={open ? 'letter_signup' : 'letter_read'} className={buttonVariants({ variant: 'outline', className: 'min-h-12 px-6' })}>
                {t(open ? 'letterSubscribe' : issue ? 'letterRead' : 'letterBrowse')} <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href={BLOG_URL + feed} data-cta="letter_rss" className="inline-flex min-h-11 items-center gap-2 text-sm text-accent underline underline-offset-4"><Rss size={16} aria-hidden="true" />{t('letterRss')}</a>
            </div>
          </div>
        </article>
        <div>
          {recent.length > 0 && (
            <ul className="divide-y divide-border border-y">
              {recent.map(post => (
                <li key={post.url}>
                  <a href={post.url} className="group flex items-center justify-between gap-4 py-6">
                    <span>
                      <time dateTime={post.date} className="mb-2 block text-sm text-fg-muted">{post.date}</time>
                      <span className="font-semibold group-hover:underline">{post.title}</span>
                    </span>
                    <ArrowUpRight size={18} className="shrink-0 text-fg-muted" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}
          <a href={BLOG_URL} hrefLang="ko" className="mt-4 inline-flex min-h-11 items-center gap-2 text-accent underline underline-offset-4">
            {t('allPosts')}{!korean && ` (${t('articleLanguage')})`} <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
