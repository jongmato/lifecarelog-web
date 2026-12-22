import { useLocale } from 'next-intl'
import { products, selectPortfolio } from '@/lib/products'
import { ProductCard } from './product-card'

/** The featured product, a pair, then the rest on their own rows, so one or two products never leave a hole in the grid. */
export function ProductList() {
  const { featured, all } = selectPortfolio(products, useLocale())
  const more = all.filter(product => product !== featured)
  const pair = more.length > 1 ? more.slice(0, 2) : []

  return (
    <div className="grid gap-4 lg:gap-6">
      {featured && <ProductCard product={featured} wide />}
      {pair.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
          {pair.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
      <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
        {more.slice(pair.length).map(product => <ProductCard key={product.id} product={product} />)}
      </div>
    </div>
  )
}
