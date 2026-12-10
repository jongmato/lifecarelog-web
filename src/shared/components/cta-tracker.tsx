'use client'

import { useEffect } from 'react'

/** One listener for every element marked `data-cta`, so server-rendered links need no client code of their own. */
export function CtaTracker() {
  useEffect(() => {
    function track(event: MouseEvent) {
      const cta = event.target instanceof Element && event.target.closest<HTMLElement>('[data-cta]')?.dataset.cta
      if (cta) window.obs?.track('cta_click', { cta, path: window.location.pathname })
    }
    document.addEventListener('click', track)
    return () => document.removeEventListener('click', track)
  }, [])
  return null
}
