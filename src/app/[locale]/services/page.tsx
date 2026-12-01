import { getTranslations } from 'next-intl/server'
import { WorkSection } from '@/features/landing/components/sections/work-section'
import { landingMetadata, type SiteLocale } from '@/lib/site-metadata'

export async function generateMetadata({ params }: { params: Promise<{ locale: SiteLocale }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'services.meta' })
  return landingMetadata(locale, '/services', t('title'), t('description'))
}

export default async function ServicesLocalePage() {
  const t = await getTranslations('services')

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <h1 className="mx-auto w-full max-w-[1120px] px-4 pt-16 text-4xl font-semibold sm:px-6">{t('headline')}</h1>
      <WorkSection />
    </main>
  )
}
