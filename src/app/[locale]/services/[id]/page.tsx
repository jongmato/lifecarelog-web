import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { ArrowUpRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { productGuide, faqHeading, productSchema } from '@/lib/product-guides'
import { products, productUrl, selectPortfolio, trackedProductUrl } from '@/lib/products'
import { productAlternates, shareCard, SITE_URL, type SiteLocale } from '@/lib/site-metadata'
import { JsonLdScript } from '@/shared/components/json-ld'

type Props = { params: Promise<{ id: string; locale: SiteLocale }> }

export const dynamicParams = false

export function generateStaticParams({ params }: { params: { locale: string } }) {
  return selectPortfolio(products, params.locale).all.map(product => ({ id: product.id }))
}

async function getProductCopy({ params }: Props) {
  const { id, locale } = await params
  const product = selectPortfolio(products, locale).all.find(item => item.id === id)
  if (!product) notFound()
  setRequestLocale(locale)
  const guide = productGuide(id, locale)
  if (!guide) notFound()
  const t = await getTranslations({ locale, namespace: 'work' })
  return { product, locale, guide, copy: (key: string) => t(`${id}.${key}`), t }
}

export async function generateMetadata(props: Props) {
  const { product, locale, guide, copy } = await getProductCopy(props)
  const title = `${copy('name')} · ${copy('category')} | LifeCareLog`
  const alternates = productAlternates(product, locale)
  return {
    title, description: guide.intro, alternates,
    ...shareCard(locale, alternates.canonical, title, guide.intro),
    ...(product.status === 'sample_live' ? { robots: { index: false, follow: true } } : {}),
  }
}

export default async function ProductPage(props: Props) {
  const { product, locale, guide, copy, t } = await getProductCopy(props)
  const canonical = new URL(productAlternates(product, locale).canonical, SITE_URL).href
  const screenshots = product.shots?.(locale) ?? []
  const url = product.storeHref ?? productUrl(product, locale)
  const schema = productSchema({
    id: product.id, name: copy('name'), intro: guide.intro, canonical, locale, url: productUrl(product, locale),
    image: screenshots[0] ? new URL(screenshots[0], SITE_URL).href : undefined,
    faq: guide.faq,
  })

  return (
    <main id="main-content" className="mx-auto w-full max-w-[1168px] px-4 py-10 sm:px-6 lg:py-16">
      <JsonLdScript data={schema} />
      <Link href="/services" className="inline-flex min-h-11 items-center text-sm text-accent underline underline-offset-4">{t('headline')}</Link>
      <div className="mt-5 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <Image src={product.icon} alt="" width={56} height={56} className="mb-4 rounded-md" />
          <p className="text-sm text-fg-muted">{copy('category')} · {t(product.status)}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight lg:text-6xl">{copy('name')}</h1>
          <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-fg-muted">{guide.intro}</p>
          {url && <a href={trackedProductUrl(url)} className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-5 font-semibold text-on-primary">
            {product.storeHref ? t('storeLink') : copy('link')} <ArrowUpRight size={16} aria-hidden />
          </a>}
        </div>
        {screenshots[0] && product.shotSize && (
          <div className="grid min-h-56 place-items-center rounded-2xl bg-surface p-4 sm:p-8">
            <Image src={screenshots[0]} width={product.shotSize[0]} height={product.shotSize[1]} unoptimized fetchPriority="high" loading="eager"
              className="h-auto max-h-112 w-auto max-w-full rounded-md object-contain" alt={copy('shotAlt')} />
          </div>
        )}
      </div>
      <section id="faq" className="mt-16 max-w-3xl pb-8" aria-labelledby="product-faq-heading">
        <h2 id="product-faq-heading" className="mb-4 text-2xl font-semibold">{faqHeading[locale]}</h2>
        <div className="divide-y border-y">
          {guide.faq.map(([question, answer]) => (
            <details key={question} className="py-3">
              <summary className="min-h-11 cursor-pointer py-2 font-semibold">{question}</summary>
              <p className="pb-3 leading-7 text-fg-muted">{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  )
}
