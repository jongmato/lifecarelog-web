import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { cn } from '@/lib/utils'
import styles from './loading-skeleton.module.css'

function Block({ className }: { className: string }) {
  return <div className={cn(styles.block, 'rounded-md', className)} />
}

export function LoadingSkeleton({ variant }: { variant: 'hero' | 'list' | 'article' }) {
  const t = useTranslations('states')
  return (
    <main id="main-content" data-page-state={`loading-${variant}`} className="mx-auto w-full max-w-[1168px] flex-1 px-[16px] py-8 sm:px-[24px] lg:py-12">
      <div role="status" className="mb-4 flex items-center gap-4 text-sm text-fg-muted">
        <div className="aspect-[384/416] w-12 shrink-0 overflow-hidden rounded-md">
          <Image src="/workshop/little-step.png" alt="" width={384} height={485} unoptimized className="h-full w-full object-cover object-bottom" />
        </div>
        <span>{t('loading')}</span>
      </div>
      {variant === 'hero' ? (
        <div aria-hidden="true" className="grid items-center gap-8 rounded-3xl bg-surface p-[24px] sm:p-[32px] lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:p-[48px]">
          <div className="space-y-4">
            <Block className="h-4 w-1/3" />
            <Block className="h-12 w-5/6" />
            <Block className="h-12 w-2/3" />
            <Block className="h-4 w-full" />
            <Block className="h-4 w-3/4" />
            <Block className="h-12 w-1/2" />
          </div>
          <Block className={cn(styles.heroArt, "mx-auto w-full rounded-2xl")} />
        </div>
      ) : (
        <div aria-hidden="true" className="mx-auto max-w-[880px] space-y-8">
          <Block className="h-10 w-3/4" />
          <Block className="h-4 w-1/2" />
          {variant === 'list' ? [0, 1, 2].map(i => <Block key={i} className="h-32 w-full rounded-2xl" />) : (
            <div className="space-y-4">
              <Block className="h-64 w-full rounded-2xl" />
              {[0, 1, 2, 3].map(i => <Block key={i} className="h-5 w-full" />)}
              <Block className="h-5 w-2/3" />
            </div>
          )}
        </div>
      )}
    </main>
  )
}
