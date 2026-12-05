'use client'

import { useSyncExternalStore } from 'react'
import { NextIntlClientProvider } from 'next-intl'
import { StateScreen } from '@/shared/components/states/state-screen'
import ko from '../../messages/ko.json'
import en from '../../messages/en.json'
import ja from '../../messages/ja.json'
import './globals.css'

const states = { ko: ko.states, en: en.states, ja: ja.states }
const subscribe = () => () => {}
const serverLocale = () => 'ko' as const

function activeLocale() {
  const segment = window.location.pathname.split('/')[1]
  return segment === 'en' || segment === 'ja' ? segment : 'ko'
}

export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  const locale = useSyncExternalStore(subscribe, activeLocale, serverLocale)
  return (
    <html lang={locale}>
      <body className="flex min-h-screen flex-col bg-bg text-fg antialiased">
        <title>{states[locale].errorLabel} — LifeCareLog</title>
        <NextIntlClientProvider locale={locale} messages={{ states: states[locale] }}>
          <StateScreen state="error" retry={retry} />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
