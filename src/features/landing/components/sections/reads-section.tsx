import Image from 'next/image'
import { getLocale, getTranslations } from 'next-intl/server'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { buttonVariants } from '@/shared/ui/button'
import { parseBlogFeed } from '@/lib/blog-feed'
import { homeLetter, homeReads, latestLetter } from '@/lib/home-reads'
import { BLOG_URL, type SiteLocale } from '@/lib/site-metadata'

async function blog(path: string) {
  const response = await fetch(BLOG_URL + path, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(4000) }).catch(() => null)
  return response?.ok ? response.text().catch(() => '') : ''
}

/** The latest letter (where it suits visitors), then hand-picked reads. Without a letter the first read leads. */
export async function ReadsSection() {
  const [t, locale] = await Promise.all([getTranslations('home'), getLocale() as Promise<SiteLocale>])
  const [issues, status] = homeLetter[locale]
    ? await Promise.all([blog(`/newsletter/${locale}/feed.xml`).then(xml => parseBlogFeed(xml, '/newsletter/')), blog('/api/newsletter/subscribe')])
    : [[], '']
  const letter = latestLetter(issues)
  const lead = letter ?? homeReads[locale][0]
  const reads = letter ? homeReads[locale] : homeReads[locale].slice(1)
  // No answer = say nothing about email.
  const signup = status.match(/"open"\s*:\s*(true|false)/)?.[1]

  return (
    <section aria-labelledby="reads-title" className="border-t py-16 lg:py-24">
      <h2 id="reads-title" className="text-2xl font-semibold tracking-tight lg:text-[32px]">{t('readsTitle')}</h2>
      <p className="mt-2 max-w-2xl text-fg-muted">{t('readsIntro')}</p>
      <div className="mt-8 grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <article className="grid content-start gap-6 overflow-hidden rounded-2xl border bg-surface p-4 sm:p-6">
          <Image src={letter ? '/workshop/letterbox.webp' : '/workshop/calendar.webp'} width={960} height={640} unoptimized alt="" className="w-full rounded-md" />
          <div>
            {letter && <p className="mb-2 text-sm text-fg-muted">{t('letterKicker')}</p>}
            <h3 className="text-2xl font-semibold leading-tight tracking-tight">{lead.title}</h3>
            {letter && signup && <p className="mt-4 text-sm leading-relaxed text-fg-muted">{t(signup === 'true' ? 'letterOpen' : 'letterClosed')}</p>}
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
              <a href={lead.url} data-cta="read_lead" className={buttonVariants({ variant: 'outline', className: 'min-h-12 px-6' })}>
                {t('readLead')} <ArrowRight size={16} aria-hidden="true" />
              </a>
              {signup === 'true' && (
                <a href={`${BLOG_URL}/newsletter/${locale === 'ko' ? '' : `${locale}/`}`} data-cta="letter_signup" className="inline-flex min-h-11 items-center text-accent underline underline-offset-4">
                  {t('letterSubscribe')}
                </a>
              )}
            </div>
          </div>
        </article>
        <ul className="divide-y divide-border border-y">
          {reads.map(read => (
            <li key={read.url}>
              <a href={read.url} data-cta="read_more" className="group flex items-center justify-between gap-4 py-6">
                <span className="font-semibold group-hover:underline">{read.title}</span>
                <ArrowUpRight size={18} className="shrink-0 text-fg-muted" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
