import { selectPortfolio } from '@/lib/products'
import { llmsText, productLinks } from '@/lib/catalog-content'
import ko from '../../../messages/ko.json'

export const dynamic = 'force-static'

export function GET() {
  const { all } = selectPortfolio()
  const copy = ko.work as Record<string, { name: string; description: string } | string>
  const items = productLinks(all, (id, key) => {
    const product = copy[id]
    if (!product || typeof product === 'string') throw new Error(`Missing product copy: ${id}`)
    return product[key]
  })
  return new Response(llmsText(items), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
