import { execSync } from 'node:child_process'
import { withSentryConfig } from '@sentry/nextjs'
import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

// lcl-observe tracker release tag: the build's commit (Workers build sets WORKERS_CI_COMMIT_SHA), else local git.
const obsRelease = (() => {
  try {
    return (process.env.WORKERS_CI_COMMIT_SHA ?? execSync('git rev-parse HEAD', { encoding: 'utf8' })).trim().slice(0, 7)
  } catch {
    return 'dev'
  }
})()

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_OBS_RELEASE: obsRelease },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ]
  },
}

export default withSentryConfig(withNextIntl(nextConfig), {
  org: 'lifecarelog',
  project: 'lifecarelog-web',
  silent: !process.env.CI,
  widenClientFileUpload: true,
})
