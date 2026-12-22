import { getLocale, getTranslations } from 'next-intl/server'
import { WorkSection } from '@/features/landing/components/sections/work-section'
import { landingMetadata, SITE_URL, localizedAlternates, type SiteLocale } from '@/lib/site-metadata'
import { products, selectPortfolio } from '@/lib/products'
import { productLinks } from '@/lib/catalog-content'
import { CatalogJsonLd } from '@/shared/components/json-ld'

export async function generateMetadata({ params }: { params: Promise<{ locale: SiteLocale }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'services.meta' })
  return landingMetadata(locale, '/services', t('title'), t('description'))
}

export default async function ServicesLocalePage() {
  const [t, work, locale] = await Promise.all([getTranslations('services'), getTranslations('work'), getLocale()])
  const entries = productLinks(selectPortfolio(products, locale).all, (id, key) => work(`${id}.${key}`), locale as SiteLocale)

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <h1 className="mx-auto w-full max-w-[1120px] px-4 pt-16 text-4xl font-semibold sm:px-6">{t('headline')}</h1>
      <WorkSection />
      <CatalogJsonLd entries={entries} locale={locale} url={SITE_URL + localizedAlternates(locale as SiteLocale, '/services').canonical} />
    </main>
  )
}
