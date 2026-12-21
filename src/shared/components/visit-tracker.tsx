'use client'

import { useEffect } from 'react'
import { OLD_CHOICE_KEY, visitsAllowed } from '@/lib/visit-record'

/** Loads lcl-observe (no cookies; privacy page, article 17) and reports clicks on anything marked `data-cta`. */
export function VisitTracker() {
  useEffect(() => {
    if (!visitsAllowed(() => window.localStorage.getItem(OLD_CHOICE_KEY))) return

    const src = 'https://obs.lifecarelog.co.kr/t.js'
    if (!document.querySelector(`script[src="${src}"]`)) {
      const script = document.createElement('script')
      script.src = src
      script.dataset.product = 'lifecarelog-web'
      script.dataset.key = 'fObA6_x6xNuRWN0axAEsCVWz50ghEeBB'
      script.dataset.release = process.env.NEXT_PUBLIC_OBS_RELEASE
      document.head.append(script)
    }

    function track(event: MouseEvent) {
      const cta = event.target instanceof Element && event.target.closest<HTMLElement>('[data-cta]')?.dataset.cta
      if (cta) window.obs?.track('cta_click', { cta, path: window.location.pathname })
    }
    document.addEventListener('click', track)
    return () => document.removeEventListener('click', track)
  }, [])
  return null
}
