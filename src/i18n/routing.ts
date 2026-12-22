import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['ko', 'en', 'ja'],
  defaultLocale: 'ko',
  localePrefix: 'as-needed',
  // Pages declare alternates from the locales in which the content exists.
  alternateLinks: false,
})

export type Locale = (typeof routing.locales)[number]
