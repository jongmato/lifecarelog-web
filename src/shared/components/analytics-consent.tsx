'use client'

import { useEffect, useState } from 'react'
import { GoogleAnalytics } from '@next/third-parties/google'
import { enableAnalytics, disableAnalytics } from '@/shared/lib/analytics'
import { ClarityScript } from '@/shared/components/clarity-script'

const CONSENT_KEY = 'lifecarelog-analytics-consent'

type ConsentState = 'accepted' | 'rejected' | null

interface AnalyticsConsentProps {
  gaId?: string
  clarityId?: string
  locale: string
}

// GA4·PostHog·Clarity — 동의 'accepted' 시에만 로드 (PIPA)
const COPY = {
  ko: ['필수 쿠키는 서비스 제공에 사용하고, 이용 통계 분석은 동의한 경우에만 사용합니다.', '필수만', '분석 허용'],
  en: ['Essential cookies support the service. Analytics runs only after you allow it.', 'Essential only', 'Allow analytics'],
  ja: ['必須Cookieはサービスの提供に使います。利用状況の分析は、同意した場合だけ行います。', '必須のみ', '分析を許可'],
} as const

export function AnalyticsConsent({ gaId, clarityId, locale }: AnalyticsConsentProps) {
  const [consent, setConsent] = useState<ConsentState>(null)
  const [isReady, setIsReady] = useState(false)
  const [notice, essential, allow] = COPY[locale as keyof typeof COPY] ?? COPY.en

  useEffect(() => {
    queueMicrotask(() => {
      const saved = window.localStorage.getItem(CONSENT_KEY)
      const next = saved === 'accepted' || saved === 'rejected' ? saved : null
      setConsent(next)
      // 이전에 동의한 재방문자: PostHog 수집 활성화 (GA/Clarity는 아래 렌더에서 로드)
      if (next === 'accepted') enableAnalytics()
      setIsReady(true)
    })
  }, [])

  if (!isReady) return null

  if (consent === 'accepted') {
    return (
      <>
        {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
        {clarityId ? <ClarityScript projectId={clarityId} /> : null}
      </>
    )
  }

  if (consent === 'rejected') return null

  // gaId도 clarityId도 없으면 배너 표시할 필요 없음
  if (!gaId && !clarityId) return null

  const saveConsent = (nextConsent: Exclude<ConsentState, null>) => {
    window.localStorage.setItem(CONSENT_KEY, nextConsent)
    setConsent(nextConsent)
    // PostHog 동의 연동: 수락 시 수집 활성화, 거부 시 수집 중단
    if (nextConsent === 'accepted') enableAnalytics()
    else disableAnalytics()
  }

  return (
    <div className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-3xl rounded-lg border border-border bg-background/95 p-4 shadow-lg backdrop-blur">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-6 text-muted-foreground">
          {notice}
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            className="rounded-md border border-border px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            onClick={() => saveConsent('rejected')}
          >
            {essential}
          </button>
          <button
            type="button"
            className="rounded-md bg-foreground px-3 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
            onClick={() => saveConsent('accepted')}
          >
            {allow}
          </button>
        </div>
      </div>
    </div>
  )
}
