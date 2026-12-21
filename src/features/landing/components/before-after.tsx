import Image from 'next/image'
import { useTranslations } from 'next-intl'

/** Our own Madilog site, measured and patched locally (2026-12-21 diagnosis sample). Not a customer case. */
export function BeforeAfter() {
  const t = useTranslations('hire')
  return (
    <div className="grid gap-4">
      {(['before', 'after'] as const).map(key => (
        <figure key={key}>
          <figcaption className="mb-2 text-sm font-semibold">{t(key)}</figcaption>
          <Image src={`/work/${key}.webp`} width={780} height={328} unoptimized alt={t(`${key}Alt`)} className="w-full rounded-md border" />
        </figure>
      ))}
    </div>
  )
}
