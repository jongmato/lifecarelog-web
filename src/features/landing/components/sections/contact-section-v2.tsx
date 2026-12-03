'use client'

import { useTranslations } from 'next-intl'
import { Mail } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import { useContact } from '@/widgets/contact-context'

export function ContactSectionV2() {
  const t = useTranslations('contact')
  const openContact = useContact()

  return (
    <section id="contact" aria-labelledby="contact-title" className="mb-16 grid scroll-mt-20 items-center gap-6 rounded-2xl border bg-surface p-6 sm:p-8 lg:mb-24 lg:grid-cols-[1fr_auto] lg:px-12 lg:py-12">
      <div>
        <h2 id="contact-title" className="text-2xl font-semibold tracking-tight lg:text-[32px]">{t('headline')}</h2>
        <p className="mt-2 max-w-lg text-fg-muted">{t('subheadline')}</p>
        <a href="mailto:support@lifecarelog.co.kr" className="inline-flex min-h-11 items-center text-accent underline underline-offset-4">
          support@lifecarelog.co.kr
        </a>
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <Button variant="outline" className="h-12 rounded-md border-border-input" onClick={openContact}>
          <Mail size={16} aria-hidden="true" />{t('ctaMessage')}
        </Button>
        <a href="https://cal.com/lifecarelog/coffee-chat" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">{t('ctaCoffee')}<span className="sr-only"> {t('newTab')}</span></a>
      </div>
    </section>
  )
}
