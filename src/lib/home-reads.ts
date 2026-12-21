import type { BlogPost } from './blog-feed.ts'
import type { SiteLocale } from './site-metadata.ts'

export type Read = { title: string; url: string }

/** Picked by hand: the blog is mostly for app makers, so its newest posts are not what a visitor here needs. First one leads. */
export const homeReads: Record<SiteLocale, readonly Read[]> = {
  ko: [
    { title: '2027년 공휴일과 연휴, 새해 달력에 먼저 옮겨 두세요', url: 'https://blog.lifecarelog.co.kr/post/devlog/korea-holidays-new-diary-schedule-input/' },
    { title: '마디로그 써보기: 오늘 한 장, 시간 나누기, 기분 달력', url: 'https://blog.lifecarelog.co.kr/post/product/madilog-diary-calendar-demo/' },
    { title: '2027년에 나와 맞는 기록 친구 찾기', url: 'https://madilog.lifecarelog.co.kr/2027/' },
  ],
  en: [
    { title: 'Korea in February 2027: Lunar New Year dates, weather and what’s open', url: 'https://kpeek.lifecarelog.co.kr/en/when/february/' },
    { title: 'Find your 2027 diary buddy', url: 'https://madilog.lifecarelog.co.kr/en/2027/' },
  ],
  ja: [
    { title: '2027年2月の韓国旅行：旧正月の日程・気温・服装', url: 'https://kpeek.lifecarelog.co.kr/ja/when/february/' },
    { title: '2027年、手帳の相棒さがし', url: 'https://madilog.lifecarelog.co.kr/ja/2027/' },
  ],
}

/** Show the latest newsletter issue first. Korean stays off while that edition is written for app makers. */
export const homeLetter: Record<SiteLocale, boolean> = { ko: false, en: true, ja: true }

/** The newest issue, unless it is more than three weeks old: a letter about "this week" goes stale. */
export function latestLetter(issues: readonly BlogPost[], now = new Date()): BlogPost | undefined {
  const letter = issues.at(0)
  return letter && now.getTime() - Date.parse(letter.date) < 21 * 86_400_000 ? letter : undefined
}
