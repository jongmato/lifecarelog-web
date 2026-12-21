'use client'

import { useEffect, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { BLOG_URL } from '@/lib/site-metadata'
import { ThemeToggle } from '@/features/landing/components/theme-toggle'
import { LocaleSwitcher } from '@/shared/ui/locale-switcher'

const navLink = 'inline-flex min-h-[44px] min-w-[44px] items-center text-fg-muted hover:text-fg hover:underline underline-offset-4 focus-visible:outline-accent'

export function NavigationHeader() {
  const t = useTranslations('nav')
  const [open, setOpen] = useState(false)
  const header = useRef<HTMLElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    function closeOutside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  return (
    <header ref={header} className="sticky top-0 z-50 border-b bg-bg">
      <nav aria-label={t('ariaLabel')} className="mx-auto flex min-h-[64px] max-w-[1168px] flex-wrap items-center justify-between gap-x-[16px] px-[16px] sm:px-[24px] lg:flex-nowrap">
        <Link href="/" onClick={() => setOpen(false)} className="inline-flex min-h-[44px] items-center gap-2 font-display text-xl font-semibold tracking-tight focus-visible:outline-accent">
          <Image src="/workshop/sun.png" width={30} height={30} alt="" /><span>LifeCareLog<span className="block text-xs font-normal text-fg-muted">라이프케어로그</span></span>
        </Link>
        <div className="ml-auto flex items-center gap-2 lg:hidden">
          <a className={navLink + ' justify-center text-sm'} href={BLOG_URL}>{t('devLog')}</a>
          <button ref={trigger} type="button" aria-expanded={open} aria-controls="site-menu"
            aria-label={open ? t('closeMenu') : t('openMenu')} onClick={() => setOpen(!open)}
            className="inline-flex size-[48px] items-center justify-center rounded-md focus-visible:outline-accent">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        <div id="site-menu" className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col items-start gap-2 border-b bg-bg px-4 py-4 text-sm lg:static lg:ml-auto lg:flex lg:flex-row lg:items-center lg:gap-6 lg:border-0 lg:p-0`}>
          <a className={navLink + ' max-lg:hidden'} href={BLOG_URL}>{t('devLog')}</a>
          <Link className={navLink} href="/#projects" onClick={() => setOpen(false)}>{t('projects')}</Link>
          <Link className={navLink} href="/work" onClick={() => setOpen(false)}>{t('work')}</Link>
          <Link className={navLink} href="/#about" onClick={() => setOpen(false)}>{t('about')}</Link>
          <Link className={navLink} href="/#contact" onClick={() => setOpen(false)}>{t('contact')}</Link>
          <div className="flex items-center gap-2">
            <ThemeToggle /><LocaleSwitcher />
          </div>
        </div>
      </nav>
    </header>
  )
}
