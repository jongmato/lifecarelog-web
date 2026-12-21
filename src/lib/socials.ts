export type SocialKey = 'instagram' | 'threads' | 'x' | 'youtube'
type Social = { key: SocialKey; name: string; href: string }

const instagram = (id: string): Social => ({ key: 'instagram', name: 'Instagram', href: `https://www.instagram.com/${id}/` })
const threads = (id: string): Social => ({ key: 'threads', name: 'Threads', href: `https://www.threads.com/@${id}` })
const x = (id: string): Social => ({ key: 'x', name: 'X', href: `https://x.com/${id}` })
const youtube: Social = { key: 'youtube', name: 'YouTube', href: 'https://www.youtube.com/@LifeCareLog' }

const byLocale: Record<string, Social[]> = {
  ko: [instagram('lifecarelog_official'), threads('lifecarelog_official'), x('lifecarelog'), youtube],
  en: [instagram('lifecarelog_global'), threads('lifecarelog_global'), x('lifecarelog'), youtube],
  ja: [instagram('lifecarelog_jp'), threads('lifecarelog_jp'), x('lifecarelog_jpl'), youtube],
}

/** Our own accounts for the language the visitor reads. */
export const socialsFor = (locale: string): Social[] => byLocale[locale] ?? byLocale.ko

/** Every account once, for search engines (Organization.sameAs). */
export const allSocialUrls = [...new Set(Object.values(byLocale).flat().map(s => s.href))]
