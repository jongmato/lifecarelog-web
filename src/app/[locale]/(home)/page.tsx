import { getTranslations } from 'next-intl/server'
import { LandingPage } from '@/features/landing/components/landing-page'
import { landingMetadata, type SiteLocale } from '@/lib/site-metadata'

export async function generateMetadata({ params }: { params: Promise<{ locale: SiteLocale }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta' })
  return landingMetadata(locale, '', t('title'), t('description'))
}

export default function LocalePage() {
  return <LandingPage />
}
