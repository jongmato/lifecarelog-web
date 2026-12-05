import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { ArrowUpRight } from 'lucide-react'
import type { Product } from '@/lib/products'
import styles from './workshop.module.css'

export function ProductCard({ product, featured = false }: { product: Product; featured?: boolean }) {
  const t = useTranslations('work')
  const copy = (key: string) => t(`${product.id}.${key}`)
  const showScene = featured && product.id === 'madilog'

  return (
    <article className={`grid items-center gap-8 overflow-hidden rounded-2xl border bg-surface p-6 ${showScene ? 'lg:grid-cols-[0.85fr_1.15fr] lg:p-8' : ''}`}>
      <div>
        <div className="flex items-center gap-2">
          <Image src={product.icon} alt="" width={40} height={40} />
          <span className="text-sm text-fg-muted">{copy('category')} · {t(product.status)}</span>
        </div>
        <h3 className="mt-4 text-2xl font-semibold tracking-tight">{copy('name')}</h3>
        <p className="mt-2 font-semibold">{copy('tagline')}</p>
        <p className="mt-4 leading-7 text-fg-muted">{copy('description')}</p>
        <a href={product.href} className="mt-4 inline-flex min-h-11 items-center gap-2 text-accent underline underline-offset-4">{copy('link')} <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
      {showScene && (
        <div className={styles.productScene}>
          <Image src="/madilog/diary.webp" width={514} height={690} unoptimized alt={copy('diaryAlt')} className={styles.diary} />
          <Image src="/madilog/calendar.webp" width={402} height={874} unoptimized alt={copy('calendarAlt')} className={styles.calendar} />
        </div>
      )}
    </article>
  )
}
