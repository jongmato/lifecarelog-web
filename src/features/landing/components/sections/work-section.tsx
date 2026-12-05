import { useTranslations } from 'next-intl'
import { selectPortfolio } from '@/lib/products'
import { ProductCard } from '../product-card'

export function WorkSection() {
  const t = useTranslations('work')
  const { featured, all } = selectPortfolio()
  const rest = all.filter(product => product !== featured)

  return (
    <section aria-labelledby="work-section-heading" className="mx-auto w-full max-w-[1120px] px-4 py-8 sm:px-6 lg:py-12">
      <h2 id="work-section-heading" className="mb-6 text-2xl font-semibold lg:text-[32px]">{t('headline')}</h2>
      {featured ? (
        <>
          <ProductCard product={featured} featured />
          {rest.length > 0 && (
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {rest.map(product => <ProductCard key={product.id} product={product} />)}
            </div>
          )}
        </>
      ) : <p className="text-fg-muted">{t('empty')}</p>}
    </section>
  )
}
