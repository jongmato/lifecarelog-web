import { renderCatalogText } from '@/lib/catalog-text-response'

export const dynamic = 'force-static'
export const GET = () => renderCatalogText(true)
