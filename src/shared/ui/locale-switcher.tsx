'use client'

import { useLocale, useTranslations } from 'next-intl'
import { usePathname, useRouter } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'
import { products } from '@/lib/products'
import { cn } from '@/lib/utils'

const LOCALE_LABELS: Record<string, { short: string; aria: string }> = {
  ko: { short: '한', aria: '한국어' },
  en: { short: 'EN', aria: 'English' },
  ja: { short: '日', aria: '日本語' },
}

export function LocaleSwitcher() {
  const t = useTranslations('nav')
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()

  function handleSwitch(nextLocale: string) {
    const product = products.find(item => pathname === `/services/${item.id}`)
    const nextPath = product?.locales && !product.locales.includes(nextLocale) ? '/services' : pathname
    router.replace(nextPath, { locale: nextLocale })
  }

  return (
    <div
      className="flex items-center rounded-lg border border-border"
      role="group"
      aria-label={t('language')}
    >
      {routing.locales.map((loc) => (
        <button
          key={loc}
          onClick={() => handleSwitch(loc)}
          className={cn(
            'min-h-11 min-w-11 px-2 py-1 rounded-md',
            'font-sans text-sm transition-colors duration-150',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            locale === loc
              ? 'bg-surface-2 text-fg font-semibold'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted'
          )}
          aria-pressed={locale === loc}
          aria-label={LOCALE_LABELS[loc]?.aria ?? loc}
          type="button"
        >
          {LOCALE_LABELS[loc]?.short ?? loc.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
