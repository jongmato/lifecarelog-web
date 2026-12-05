import { useTranslations } from 'next-intl'
import { ArrowRight } from 'lucide-react'
import styles from './workshop.module.css'

const steps = ['notice', 'prototype', 'try', 'improve'] as const

export function WorkshopProcess() {
  const t = useTranslations('workshop')

  return (
    <section id="workshop" aria-labelledby="workshop-title" className="grid scroll-mt-24 items-center gap-8 border-t py-16 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:py-24">
      <div>
        <p className="text-sm text-fg-muted">{t('label')}</p>
        <h2 id="workshop-title" className="mt-4 text-2xl font-semibold leading-tight tracking-tight lg:text-[32px]">{t('title')}</h2>
        <p className="mt-4 max-w-lg leading-7 text-fg-muted">{t('intro')}</p>
        <figure className="mt-8 rounded-2xl border bg-surface p-4 sm:p-6">
          <svg className={styles.journeyArt} viewBox="0 0 600 224" fill="none" aria-hidden="true" focusable="false">
            <path d="M68 176H532" stroke="var(--border-input)" strokeDasharray="5 8" strokeWidth="2" strokeLinecap="round" />
            {[68, 222, 378, 532].map(x => <circle key={x} cx={x} cy="176" r="5" fill="var(--surface-2)" stroke="var(--fg-muted)" strokeWidth="1.5" />)}
            <g className={styles.journeyIcon} stroke="var(--fg)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <g transform="translate(18 36) rotate(-6 50 55)">
                <rect x="10" y="14" width="82" height="108" rx="10" fill="var(--surface-2)" />
                <rect x="3" y="6" width="82" height="108" rx="10" fill="var(--bg)" />
                <path d="M22 29H66M22 45H57M22 61H48M22 77H61" stroke="var(--fg-muted)" />
                <path d="m62 92 5 5 12-13" stroke="var(--accent)" />
              </g>
            </g>
            <g className={styles.journeyIcon} stroke="var(--fg)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <g transform="translate(170 30) rotate(5 50 55)">
                <path d="M13 12h76v108H13z" fill="var(--bg)" />
                <path d="M26 31h26v24H26zM59 31h17m-17 9h17m-17 9h12M26 68h50v35H26z" stroke="var(--fg-muted)" />
                <path d="m83 87 l39 -48 l-11 -9 l-39 48 l-4 14 z" fill="var(--primary)" />
                <path d="m109 32 11 9M72 78l11 9" />
              </g>
            </g>
            <g className={styles.journeyIcon} stroke="var(--fg)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <g transform="translate(334 26) rotate(-4 44 61)">
                <rect x="5" y="3" width="79" height="130" rx="14" fill="var(--bg)" />
                <path d="M30 16h29" stroke="var(--fg-muted)" />
                <rect x="15" y="30" width="59" height="34" rx="7" fill="var(--surface-2)" />
                <path d="m31 47 9 8 19-18" stroke="var(--accent)" />
                <path d="M20 79h49M20 92h37M20 105h45" stroke="var(--fg-muted)" />
              </g>
            </g>
            <g className={styles.journeyIcon} stroke="var(--fg)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <g transform="translate(481 34)">
                <path d="M51 80V45M51 59C30 59 20 44 23 30 40 30 52 38 51 59ZM51 46C49 27 61 18 80 16 83 33 72 47 51 46Z" fill="var(--surface-2)" />
                <path d="M19 77h64l-9 42H28z" fill="var(--primary)" />
                <path d="M27 89h48" stroke="var(--fg-muted)" />
                <path d="M90 8v12m-6-6h12M8 45v10m-5-5h10" stroke="var(--primary)" strokeWidth="3" />
              </g>
            </g>
            <g className={styles.journeySun}>
              <circle cx="68" cy="176" r="11" fill="var(--primary)" />
              <path d="M68 158v5m0 26v5m-18-18h5m26 0h5" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" />
            </g>
          </svg>
          <figcaption className="mt-2 text-sm text-fg-muted">{t('diagramCaption')}</figcaption>
        </figure>
      </div>
      <div>
        <ol className="divide-y divide-border border-y">
          {steps.map((step, index) => (
            <li key={step} className="grid grid-cols-[32px_1fr] gap-4 py-6 sm:gap-6">
              <span aria-hidden="true" className="text-sm tabular-nums text-fg-muted">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-semibold">{t(`${step}Title`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{t(`${step}Body`)}</p>
              </div>
            </li>
          ))}
        </ol>
        <a href="#contact" className="mt-4 inline-flex min-h-11 items-center gap-2 text-accent underline underline-offset-4">
          {t('feedbackLink')} <ArrowRight size={16} aria-hidden="true" className="shrink-0" />
        </a>
      </div>
    </section>
  )
}
