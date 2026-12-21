import { getTranslations } from 'next-intl/server'
import { WorkPage } from '@/features/landing/components/work-page'
import { landingMetadata, type SiteLocale } from '@/lib/site-metadata'

type Props = { params: Promise<{ locale: SiteLocale }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'hire.meta' })
  return landingMetadata(locale, '/work', t('title'), t('description'))
}

export default async function WorkLocalePage({ params }: Props) {
  return <WorkPage locale={(await params).locale} />
}
