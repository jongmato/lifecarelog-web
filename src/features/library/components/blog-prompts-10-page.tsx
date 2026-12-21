import { Link } from '@/i18n/navigation'
import { OriginalDocumentNotice } from '@/shared/components/states/original-document-notice'
import { ArrowLeft } from 'lucide-react'
import { BLOG_PROMPTS_10 } from '@/content/library/blog-prompts-10'
import { BLOG_URL } from '@/lib/site-metadata'
import { CopyPromptBlock } from './copy-prompt-block'

export function BlogPrompts10Page() {
  return (
    <main id="main-content" lang="ko" className="flex flex-1 flex-col px-4 sm:px-6 py-12 sm:py-16">
      <div className="mx-auto w-full max-w-[880px]"><OriginalDocumentNotice document="article" /></div>
      <div className="w-full max-w-[720px] mx-auto">
        <Link
          href="/library"
          className="mb-6 inline-flex items-center gap-1.5 font-sans text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          자료실로 돌아가기
        </Link>

        <h1 className="font-sans text-3xl sm:text-4xl font-bold text-foreground mb-3">
          Claude 블로그 초안 프롬프트 10개
        </h1>
        <p className="font-sans text-base sm:text-lg text-muted-foreground leading-relaxed mb-10">
          목적별 전문 10개예요. 그대로 복사해서 Claude에게 붙여넣으면 돼요.
        </p>

        <div className="mb-12 flex flex-col gap-4">
          {BLOG_PROMPTS_10.map((item) => (
            <CopyPromptBlock key={item.title} {...item} />
          ))}
        </div>

        <div
          className="rounded-2xl p-6 shadow-card sm:p-8"
          style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
        >
          <h2 className="font-sans text-lg font-semibold text-foreground mb-2">
            새 글과 자료 소식
          </h2>
          <p className="font-sans text-sm text-muted-foreground">
            새 소식은 <a href={`${BLOG_URL}/newsletter/`} className="text-accent underline underline-offset-4">라이프케어로그 뉴스레터</a>에 모아 두고 있어요.
          </p>
        </div>
      </div>
    </main>
  )
}
