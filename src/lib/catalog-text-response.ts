import { selectPortfolio } from './products'
import { llmsText, productLinks } from './catalog-content'
import ko from '../../messages/ko.json'

export function renderCatalogText(full = false) {
  const { all } = selectPortfolio()
  const copy = ko.work as Record<string, { name: string; description: string } | string>
  const items = productLinks(all, (id, key) => {
    const product = copy[id]
    if (!product || typeof product === 'string') throw new Error(`Missing product copy: ${id}`)
    return product[key]
  })
  return new Response(llmsText(items, full), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
