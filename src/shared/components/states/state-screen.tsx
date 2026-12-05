import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'
import { buttonVariants } from '@/shared/ui/button'

export function StateScreen({ state, retry }: { state: 'notFound' | 'error'; retry?: () => void }) {
  const t = useTranslations('states')
  const image = state === 'notFound' ? '/workshop/day-pocket.png' : '/workshop/care-lantern.png'
  const actionClass = cn(buttonVariants(), 'h-auto min-h-[48px] max-w-full rounded-full px-[24px] py-2 text-center font-semibold')

  return (
    <main id="main-content" data-page-state={state} className="mx-auto grid w-full max-w-[960px] flex-1 items-center gap-8 px-[16px] py-12 sm:px-[24px] lg:grid-cols-[1fr_0.8fr] lg:gap-16 lg:py-24">
      <div className="min-w-0">
        <p className="text-sm tabular-nums text-fg-muted">{state === 'notFound' ? '404' : t('errorLabel')}</p>
        <h1 className="mt-4 text-[32px] text-balance font-semibold leading-tight tracking-tight sm:text-[40px]">{t(`${state}Title`)}</h1>
        <p className="mt-4 max-w-md leading-7 text-fg-muted">{t(`${state}Description`)}</p>
        <p className="mt-2 max-w-md leading-7 text-fg-muted">{t(`${state}Recovery`)}</p>
        <div className="mt-8">
          {state === 'error' && retry ? (
            <button type="button" className={actionClass} onClick={retry}>{t('retry')}</button>
          ) : <Link href="/" className={actionClass}>{t('home')}</Link>}
        </div>
      </div>
      <div className="mx-auto aspect-[384/416] w-full max-w-[280px] overflow-hidden rounded-2xl bg-surface">
        <Image src={image} alt="" width={384} height={485} unoptimized className="h-full w-full object-cover object-bottom" />
      </div>
    </main>
  )
}
