'use client'

import { useTranslations } from 'next-intl'
import { ArrowUpRight, CalendarDays, Mail, MessageCircle } from 'lucide-react'
import Image from 'next/image'
import { Button } from '@/shared/ui/button'
import { useContact } from '@/widgets/contact-context'

export function ContactSectionV2() {
  const t = useTranslations('contact')
  const openContact = useContact()

  return (
    <section id="contact" aria-labelledby="contact-title" className="mb-16 scroll-mt-24 overflow-hidden rounded-2xl border bg-surface-2 p-6 sm:p-8 lg:mb-24 lg:p-12">
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
        <div>
          <Image src="/workshop/sun.png" alt="" width={30} height={30} />
          <h2 id="contact-title" className="mt-4 text-2xl font-semibold leading-tight tracking-tight lg:text-[32px]">{t('headline')}</h2>
          <p className="mt-4 max-w-lg leading-7 text-fg-muted">{t('subheadline')}</p>
          <a href="mailto:support@lifecarelog.co.kr" data-cta="contact_mail" className="mt-6 inline-flex min-h-11 max-w-full items-center gap-2 break-all text-accent underline underline-offset-4">
            <Mail size={18} className="shrink-0" aria-hidden="true" />support@lifecarelog.co.kr
          </a>
        </div>
        <div className="grid gap-4">
          <Button variant="outline" data-cta="contact_message" className="min-h-12 justify-start rounded-md border-border-input bg-bg px-4" onClick={openContact}>
            <MessageCircle size={18} aria-hidden="true" />{t('ctaMessage')}
          </Button>
          <a href="https://cal.com/lifecarelog/coffee-chat" data-cta="coffee_contact" target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center gap-2 rounded-md border border-border-input bg-bg px-4 text-base hover:bg-surface focus-visible:outline-accent">
            <CalendarDays size={18} aria-hidden="true" />{t('ctaCoffee')}
            <ArrowUpRight className="ml-auto" size={16} aria-hidden="true" />
            <span className="sr-only"> {t('newTab')}</span>
          </a>
          <p className="text-sm text-fg-muted">{t('coffeeNote')}</p>
        </div>
      </div>
    </section>
  )
}
