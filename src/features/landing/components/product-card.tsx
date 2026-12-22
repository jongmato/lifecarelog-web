import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { ArrowUpRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { productPath, type Product } from '@/lib/products'
import styles from './workshop.module.css'

const link = 'inline-flex min-h-11 items-center gap-2 text-accent underline underline-offset-4'

/** Wide cards place their screens beside the copy on desktop. */
export function ProductCard({ product, wide = false }: { product: Product; wide?: boolean }) {
  const t = useTranslations('work')
  const locale = useLocale()
  const shots = product.shots?.(locale) ?? []
  const copy = (key: string) => t(`${product.id}.${key}`)

  return (
    <article className={`grid items-center gap-6 overflow-hidden rounded-2xl border bg-surface p-4 sm:p-6 ${wide && shots.length ? 'lg:grid-cols-[0.85fr_1.15fr] lg:gap-8 lg:p-8' : 'content-start'}`}>
      <div className={wide ? '' : 'order-2'}>
        <div className="flex items-center gap-2">
          <Image src={product.icon} alt="" width={40} height={40} className="rounded-md" />
          <span className="text-sm text-fg-muted">{copy('category')} · {t(product.status)}</span>
        </div>
        <h3 className="mt-4 text-2xl font-semibold tracking-tight">{copy('name')}</h3>
        {shots.length > 0 && <p className="mt-2 font-semibold">{copy('tagline')}</p>}
        <p className={`${shots.length ? 'mt-4' : 'mt-2'} leading-7 text-fg-muted`}>{copy('description')}</p>
        <div className="mt-4 flex flex-wrap gap-x-6">
          <Link href={productPath(product)} className={link} aria-label={`${t('productDetails')}: ${copy('name')}`}>
            {t('productDetails')} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
      {shots.length === 2 ? (
        <div className={styles.productScene}>
          <Image src={shots[0]} width={520} height={1130} unoptimized alt={copy('shotAlt')} className={styles.diary} />
          <Image src={shots[1]} width={520} height={1130} unoptimized alt={copy('shotAlt2')} className={styles.calendar} />
        </div>
      ) : shots.map(shot => (
        <Image key={shot} src={shot} width={product.shotSize?.[0] ?? 776} height={product.shotSize?.[1] ?? 582} unoptimized alt={copy('shotAlt')} className="order-1 aspect-[4/3] w-full rounded-md bg-surface-2 object-contain" />
      ))}
    </article>
  )
}
